/** Assinaturas do Admin: visão financeira das cobranças recorrentes (extrato). Uma linha por cobrança, da mais recente para a mais antiga, com busca por cliente, competência e situação do pagamento; a cobrança abre num painel com os dados do pagamento e da assinatura vinculada. A situação da ASSINATURA não é coluna da lista: é um dado do painel. O cadastro do cliente fica na página Clientes (o nome leva até lá). */
import { useMemo, useState } from 'react';
import { Eye, MagnifyingGlass, CreditCard, HandCoins, Hourglass, CalendarCheck, ArrowUUpLeft, UsersThree } from '@phosphor-icons/react';
import { Badge, Button, Card, Drawer, Dropdown, Feedback, Input, Skeleton, SkeletonGroup, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { ASSINATURAS, MES_REF_NOME, MES_SEGUINTE_NOME, STATUS_ASSINATURA, assinaturaDe, assinaturasAtivas, brl, clienteDe, data, norm, planoDe, resumoFinanceiro } from './mock';
import { Kpi } from './Kpi';
import { AdminCtx, fluxo } from './tipos';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

export type EstadoAssinaturas = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'sem-resultados' | 'pendente' | 'falhou' | 'estornado' | 'detalhe' | 'detalhe-estorno';
const POR_PAGINA = 8;
/** Uma linha do histórico = uma cobrança (realizada ou prevista). `mes` (AAAA-MM) é a competência e alimenta o filtro. */
type Linha = { id: string; assinaturaId: string; clienteId: string; cliente: string; data: string; mes: string; valor: string; situacao: string; prevista: boolean };
const NOMES_MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const mesTexto = (m: string) => `${NOMES_MES[Number(m.slice(5, 7)) - 1][0].toUpperCase()}${NOMES_MES[Number(m.slice(5, 7)) - 1].slice(1)} de ${m.slice(0, 4)}`;
const FILTRO_INICIAL: Record<string, string> = { pendente: 'Pendente', falhou: 'Recusada', estornado: 'Estornada' };
const COBRANCA_ABERTA: Record<string, string> = { detalhe: 'k8', 'detalhe-estorno': 'k7' };

export function Assinaturas({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoAssinaturas }) {
  const [busca, setBusca] = useState(estado === 'sem-resultados' ? 'zzz' : '');
  const [situacao, setSituacao] = useState(FILTRO_INICIAL[estado] ?? '');
  const [mes, setMes] = useState('');
  const [pagina, setPagina] = useState(1);
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [aberta, setAberta] = useState<string | null>(COBRANCA_ABERTA[estado] ?? null);

  // Histórico: cobranças realizadas + a próxima cobrança prevista de cada assinatura vigente (SIMULAÇÃO), da mais recente para a mais antiga.
  const linhas: Linha[] = useMemo(() => {
    if (estado === 'vazio') return [];
    const reais = ASSINATURAS.flatMap((a) => a.cobrancas.map((k) => ({ k, a, prevista: false })));
    const previstas = ASSINATURAS
      .filter((a) => (a.status === 'ativa' || a.status === 'pagamento-pendente') && a.proxima && a.cobrancas.every((k) => k.data < a.proxima!))
      .map((a) => ({ k: { id: `prev-${a.id}`, data: a.proxima!, valor: (planoDe(a.planoId) ? (a.ciclo === 'Mensal' ? planoDe(a.planoId)!.mensal : planoDe(a.planoId)!.anual) : 0), status: 'Pendente' as const, gateway: '' }, a, prevista: true }));
    return [...reais, ...previstas]
      .sort((x, y) => (x.k.data < y.k.data ? 1 : x.k.data > y.k.data ? -1 : 0))
      .map(({ k, a, prevista }) => ({ id: k.id, assinaturaId: a.id, clienteId: a.clienteId, cliente: clienteDe(a.clienteId)?.nome ?? '', data: data(k.data), mes: k.data.slice(0, 7), valor: brl(k.valor), situacao: k.status, prevista }));
  }, [estado]);
  const meses = [...new Set(linhas.map((l) => l.mes))].sort().reverse();
  const filtradas = linhas.filter((l) => (!busca || norm(l.cliente).includes(norm(busca))) && (!situacao || l.situacao === situacao) && (!mes || l.mes === mes));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const limpar = () => { setBusca(''); setSituacao(''); setMes(''); setPagina(1); };
  const fin = resumoFinanceiro();
  const qtd = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
  const verCliente = (id: string) => { fluxo.clienteId = id; ctx.ir('admin-cliente-detalhe'); };
  const cobrancaAberta = aberta ? linhas.find((l) => l.id === aberta) : undefined;

  return (
    <>
      <PageHeader titulo="Assinaturas" apoio="Cobranças recorrentes dos clientes, da mais recente para a mais antiga" />
      {!falhou && estado !== 'carregando' && estado !== 'vazio' && (
        <>
          <div className={`${styles.indicadores} ${styles.indicadores4} ${styles.antesTabela}`}>
            <Kpi icone={<HandCoins size={24} aria-hidden="true" />} rotulo={`Recebido em ${MES_REF_NOME}`} valor={brl(fin.recebido)} apoio={qtd(fin.qtdRecebidas, 'cobrança paga', 'cobranças pagas')} />
            <Kpi icone={<Hourglass size={24} aria-hidden="true" />} rotulo={`A receber em ${MES_REF_NOME}`} valor={brl(fin.aReceber)} apoio={qtd(fin.qtdAbertas, 'cobrança ainda não paga', 'cobranças ainda não pagas')} />
            <Kpi icone={<CalendarCheck size={24} aria-hidden="true" />} rotulo={`Previsto para ${MES_SEGUINTE_NOME}`} valor={brl(fin.previsto)} apoio={qtd(fin.qtdPrevistas, 'cobrança prevista', 'cobranças previstas')} />
            <Kpi icone={<ArrowUUpLeft size={24} aria-hidden="true" />} rotulo="Total estornado" valor={brl(fin.estornado)} apoio={`${qtd(fin.qtdEstornadas, 'cobrança estornada', 'cobranças estornadas')} em ${MES_REF_NOME}`} />
          </div>
          <p className={styles.baseAtiva}><UsersThree size={20} aria-hidden="true" />Assinaturas ativas<strong>{assinaturasAtivas()}</strong></p>
        </>
      )}
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar as cobranças" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        <TabelaAdmin<Linha>
          caption="Histórico de cobranças" loading={estado === 'carregando'} loadingRows={POR_PAGINA}
          columns={[
            { key: 'cliente', label: 'Cliente', card: 'title' },
            { key: 'data', label: 'Cobrança' },
            { key: 'valor', label: 'Valor' },
            { key: 'situacao', label: 'Situação', type: 'badge', statusMap: COB_STATUS },
            { key: 'id', label: 'Ações', type: 'actions', actionItems: [{ icon: <Eye size={16} />, label: 'Ver detalhes da cobrança', onClick: (l) => setAberta(l.id) }] },
          ]}
          rows={visiveis}
          onRowClick={(l) => setAberta(l.id)}
          emptyVariant={estado === 'vazio' ? 'no-records' : 'no-results'}
          empty={estado === 'vazio' ? { icon: <CreditCard size={40} />, title: 'Nenhuma cobrança ainda', description: 'As cobranças aparecem aqui quando os clientes contratam um plano.' } : undefined}
          onClearFilters={limpar}
          search={<Input type="search" aria-label="Buscar por cliente" placeholder="Buscar por cliente" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} />}
          filters={[
            {
              id: 'mes', label: 'Competência',
              control: (p) => <Dropdown {...p} aria-label="Competência" value={mes} onChange={(v) => { setMes(String(v)); setPagina(1); }}
                options={[{ label: 'Todas', value: '' }, ...meses.map((m) => ({ label: mesTexto(m), value: m }))]} />,
            },
            {
              id: 'situacao', label: 'Situação do pagamento',
              control: (p) => <Dropdown {...p} aria-label="Situação do pagamento" value={situacao} onChange={(v) => { setSituacao(String(v)); setPagina(1); }}
                options={[{ label: 'Todas', value: '' }, ...(Object.keys(COB_STATUS) as Array<keyof typeof COB_STATUS>).map((c) => ({ label: COB_STATUS[c].label, value: c }))]} />,
            },
          ]}
          activeFilters={(situacao ? 1 : 0) + (mes ? 1 : 0)}
          pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
        />
      )}
      <PainelCobranca linha={cobrancaAberta} onClose={() => setAberta(null)} onCliente={verCliente} />
    </>
  );
}

/** Painel de uma cobrança: dados do pagamento e a assinatura vinculada (estado ATUAL, independente da situação desta cobrança). */
function PainelCobranca({ linha, onClose, onCliente }: { linha?: Linha; onClose: () => void; onCliente: (clienteId: string) => void }) {
  const aberto = !!linha && !!assinaturaDe(linha.assinaturaId);
  // Mantém o conteúdo enquanto o painel anima a saída.
  const [ultima, setUltima] = useState<Linha | undefined>(linha);
  if (linha && linha !== ultima) setUltima(linha);
  const l = linha ?? ultima;
  const ass = assinaturaDe(l?.assinaturaId);
  const cob = ass?.cobrancas.find((x) => x.id === l?.id);
  const plano = ass ? planoDe(ass.planoId) : undefined;
  const situacao = l ? COB_STATUS[l.situacao as keyof typeof COB_STATUS] : undefined;
  const valorCobranca = cob ? cob.valor : l ? (plano ? (ass!.ciclo === 'Mensal' ? plano.mensal : plano.anual) : 0) : 0;
  return (
    <Drawer open={aberto} onClose={onClose} title={l ? `Cobrança de ${l.cliente}` : 'Cobrança'} subtitle={l ? mesTexto(l.mes) : undefined} size="md">
      {l && ass && situacao && (
        <div className={styles.painelSecoes}>
          <section className={styles.painelSecao} aria-labelledby="painel-cobranca">
            <h3 id="painel-cobranca" className={styles.painelTitulo}>Informações da cobrança</h3>
            <dl className={styles.dados}>
              <div><dt>Cliente</dt><dd><a href="#admin-cliente-detalhe" className={styles.linkCliente} onClick={(e) => { e.preventDefault(); onCliente(l.clienteId); }}>{l.cliente}</a></dd></div>
              <div><dt>Data da cobrança</dt><dd>{l.data}</dd></div>
              <div><dt>Competência</dt><dd>{mesTexto(l.mes)}</dd></div>
              <div><dt>Valor</dt><dd>{brl(valorCobranca)}</dd></div>
              <div><dt>Situação do pagamento</dt><dd><Badge status={situacao.status} dot>{situacao.label}</Badge></dd></div>
              {cob?.pagaEm && <div><dt>Data de pagamento</dt><dd>{data(cob.pagaEm)}</dd></div>}
              {cob?.estornadaEm && <div><dt>Estornada em</dt><dd>{data(cob.estornadaEm)}</dd></div>}
              {cob?.estornadaEm && <div><dt>Valor estornado</dt><dd>{brl(cob.valor)}</dd></div>}
              {cob?.gateway && <div><dt>Código no gateway</dt><dd>{cob.gateway}</dd></div>}
            </dl>
          </section>
          <section className={styles.painelSecao} aria-labelledby="painel-assinatura">
            <h3 id="painel-assinatura" className={styles.painelTitulo}>Assinatura vinculada</h3>
            <p className={styles.painelApoio}>Estado atual da assinatura, independente da situação desta cobrança</p>
            <dl className={styles.dados}>
              <div><dt>Plano contratado</dt><dd>{plano?.nome} · {ass.ciclo}</dd></div>
              <div><dt>Valor recorrente</dt><dd>{plano ? `${brl(ass.ciclo === 'Mensal' ? plano.mensal : plano.anual)} ${ass.ciclo === 'Mensal' ? 'por mês' : 'por ano'}` : '—'}</dd></div>
              <div><dt>Início da assinatura</dt><dd>{data(ass.inicio)}</dd></div>
              <div><dt>Situação atual</dt><dd><Badge status={STATUS_ASSINATURA[ass.status].status} dot>{STATUS_ASSINATURA[ass.status].label}</Badge></dd></div>
              {ass.cancelamentoEm && <div><dt>Data de cancelamento</dt><dd>{data(ass.cancelamentoEm)}</dd></div>}
            </dl>
          </section>
        </div>
      )}
    </Drawer>
  );
}

export type EstadoAssinaturaDetalhe = 'padrao' | 'cancelada' | 'carregando' | 'erro' | 'gateway-erro';
export type Cob = { id: string; data: string; valor: string; status: string; gateway: string };
export const COB_STATUS = { Paga: { label: 'Pago', status: 'success' as const }, Pendente: { label: 'Pendente', status: 'warning' as const }, Processando: { label: 'Em processamento', status: 'info' as const }, Recusada: { label: 'Falhou', status: 'error' as const }, Estornada: { label: 'Estornado', status: 'error' as const } };

export function AssinaturaDetalhe({ estado = 'padrao' }: { ctx?: AdminCtx; estado?: EstadoAssinaturaDetalhe }) {
  const toast = useToast();
  const [consultando, setConsultando] = useState(false);
  const [gatewayErro, setGatewayErro] = useState(estado === 'gateway-erro');
  const a = (estado === 'cancelada' ? assinaturaDe('a5') : assinaturaDe(fluxo.assinaturaId)) ?? ASSINATURAS[0];
  const c = clienteDe(a.clienteId);
  const p = planoDe(a.planoId);
  const consultar = () => {
    setConsultando(true); setGatewayErro(false);
    window.setTimeout(() => {
      setConsultando(false);
      toast.show({ type: 'success', title: 'Pagamentos atualizados', message: 'A situação das cobranças foi conferida no gateway.' });
    }, 900);
  };

  if (estado === 'carregando') return (<><PageHeader titulo="Assinatura" /><SkeletonGroup label="Carregando assinatura"><div className={`${styles.coluna} ${styles.larga}`}><Skeleton variant="rect" height="9rem" radius="md" /><Skeleton variant="rect" height="12rem" radius="md" /></div></SkeletonGroup></>);
  if (estado === 'erro') return (<><PageHeader titulo="Assinatura" /><div className={styles.coluna}><Feedback type="error" title="Não foi possível carregar a assinatura" message="Verifique sua conexão e tente de novo." /></div></>);

  const cob: Cob[] = a.cobrancas.map((k) => ({ id: k.id, data: data(k.data), valor: brl(k.valor), status: k.status, gateway: k.gateway }));
  return (
    <>
      <PageHeader titulo={`Assinatura de ${c?.nome ?? ''}`} apoio={p?.nome} />
      <div className={`${styles.coluna} ${styles.larga}`}>
        <Card title="Resumo" compactHeader>
          <dl className={`${styles.dados}`}>
            <div><dt>Situação</dt><dd><Badge status={STATUS_ASSINATURA[a.status].status} dot>{STATUS_ASSINATURA[a.status].label}</Badge></dd></div>
            <div><dt>Plano</dt><dd>{p?.nome}</dd></div>
            <div><dt>Ciclo</dt><dd>{a.ciclo}</dd></div>
            <div><dt>Início</dt><dd>{data(a.inicio)}</dd></div>
            <div><dt>{a.cancelamentoEm ? 'Cancelada em' : 'Próxima cobrança'}</dt><dd>{a.cancelamentoEm ? data(a.cancelamentoEm) : a.proxima ? data(a.proxima) : '—'}</dd></div>
            {a.motivoCancelamento && <div><dt>Motivo do cancelamento</dt><dd>{a.motivoCancelamento.motivo}</dd></div>}
            {a.motivoCancelamento?.detalhe && <div><dt>Detalhe informado pelo cliente</dt><dd>{a.motivoCancelamento.detalhe}</dd></div>}
          </dl>
        </Card>
        {gatewayErro && <Feedback type="error" title="Não foi possível consultar o gateway" message="Tente de novo em instantes." />}
        <section className={styles.tabelaSecao} aria-labelledby="titulo-cobrancas">
          <div className={styles.tabelaTopo}>
            <h2 id="titulo-cobrancas" className={styles.tabelaTitulo}>Histórico de cobranças</h2>
            <Button variant="outline" size="sm" loading={consultando} loadingLabel="Consultando" onClick={consultar}>Consultar no gateway</Button>
          </div>
          <TabelaAdmin<Cob>
            caption="Cobranças"
            columns={[
              { key: 'data', label: 'Data', card: 'title' },
              { key: 'valor', label: 'Valor' },
              { key: 'status', label: 'Situação', type: 'badge', statusMap: COB_STATUS },
              { key: 'gateway', label: 'Código no gateway' },
            ]}
            rows={cob}
          />
        </section>
      </div>
    </>
  );
}
