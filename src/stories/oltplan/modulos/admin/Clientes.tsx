/** Gestão de clientes do Admin: listar, pesquisar, detalhe do usuário, assinatura e empresas vinculadas (item em dúvida no backlog). */
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Eye, MagnifyingGlass, UsersThree } from '@phosphor-icons/react';
import { Badge, Button, Card, Dropdown, Feedback, Input, Skeleton, SkeletonGroup, Stack, Tab, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { CLIENTES, ClienteAdmin, STATUS_ASSINATURA, StatusAssinatura, assinaturaDe, brl, clienteDe, data, norm, planoDe } from './mock';
import { DIVISOES_CNAE, divisaoDoCnae, opcoesDivisao } from '../catalogoServicos';
import { CNAES_EXEMPLO } from '../../mock';
import { COB_STATUS, type Cob } from './Assinaturas';
import { AdminCtx, fluxo } from './tipos';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

/** Texto livre do cliente: usa toda a largura, quebra linha e, se passar da altura inicial, ganha Ver mais / Ver menos (sem tooltip nem popover). */
function TextoExpansivel({ texto }: { texto: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const id = useId();
  const [aberto, setAberto] = useState(false);
  const [passa, setPassa] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el && !aberto) setPassa(el.scrollHeight > el.clientHeight + 1);
  }, [texto, aberto]);
  return (
    <div className={styles.textoLongo}>
      <p ref={ref} id={id} className={aberto ? styles.textoLongoAberto : styles.textoLongoFechado}>{texto}</p>
      {(passa || aberto) && (
        <Button variant="ghost" size="sm" aria-expanded={aberto} aria-controls={id} onClick={() => setAberto((v) => !v)}>{aberto ? 'Ver menos' : 'Ver mais'}</Button>
      )}
    </div>
  );
}

export type EstadoClientes = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'sem-resultados';
const POR_PAGINA = 5;

type Linha = { id: string; codigo: number; nome: string; email: string; perfis: string; cadastro: string; situacao: string };

export function Clientes({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoClientes }) {
  const [busca, setBusca] = useState(estado === 'sem-resultados' ? 'zzz' : '');
  const [perfil, setPerfil] = useState('');
  const [situacao, setSituacao] = useState('');
  const [pagina, setPagina] = useState(1);
  const [falhou, setFalhou] = useState(estado === 'erro');

  const linhas: Linha[] = useMemo(() => (estado === 'vazio' ? [] : CLIENTES).map((c: ClienteAdmin) => ({
    id: c.id, codigo: c.codigo, nome: c.nome, email: c.email, perfis: c.perfis.join(' e '), cadastro: data(c.cadastro),
    situacao: assinaturaDe(c.assinaturaId)?.status ?? 'cancelada',
  })), [estado]);
  const filtradas = linhas.filter((l) => {
    const q = norm(busca);
    return (!q || norm(`${l.nome} ${l.email} ${l.codigo}`).includes(q)) && (!perfil || l.perfis.includes(perfil)) && (!situacao || l.situacao === situacao);
  });
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const limpar = () => { setBusca(''); setPerfil(''); setSituacao(''); setPagina(1); };
  const abrir = (id: string) => { fluxo.clienteId = id; ctx.ir('admin-cliente-detalhe'); };
  const mapa = Object.fromEntries(Object.entries(STATUS_ASSINATURA).map(([k, v]) => [k, { label: v.label, status: v.status }]));

  return (
    <>
      <PageHeader titulo="Clientes" apoio="Quem usa o OltPlan e a situação da assinatura" />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar os clientes" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        <TabelaAdmin<Linha>
          caption="Clientes"
          loading={estado === 'carregando'} loadingRows={POR_PAGINA}
          columns={[
            { key: 'nome', label: 'Cliente', card: 'title', render: (_v, l) => <span className={styles.clienteCelula}><span>{l.nome}</span><span className={styles.codigoCliente}>Código {l.codigo}</span></span> },
            { key: 'email', label: 'E-mail' },
            { key: 'perfis', label: 'Perfil' },
            { key: 'situacao', label: 'Assinatura', type: 'badge', statusMap: mapa },
            { key: 'cadastro', label: 'Cadastro' },
            { key: 'id', label: 'Ações', type: 'actions', actionItems: [{ icon: <Eye size={16} />, label: 'Ver cliente', onClick: (l) => abrir(l.id) }] },
          ]}
          rows={visiveis}
          emptyVariant={estado === 'vazio' ? 'no-records' : 'no-results'}
          empty={estado === 'vazio' ? { icon: <UsersThree size={40} />, title: 'Nenhum cliente ainda', description: 'Os clientes aparecem aqui assim que concluírem o cadastro.' } : undefined}
          onClearFilters={limpar}
          search={<Input type="search" aria-label="Buscar por nome, e-mail ou código" placeholder="Buscar por nome, e-mail ou código" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} />}
          filters={[{
            id: 'perfil', label: 'Perfil',
            control: (p) => <Dropdown {...p} aria-label="Perfil" value={perfil} onChange={(v) => { setPerfil(String(v)); setPagina(1); }} options={[{ label: 'Todos', value: '' }, { label: 'MEI', value: 'MEI' }, { label: 'Empregador', value: 'Empregador' }]} />,
          }, {
            id: 'situacao', label: 'Assinatura',
            control: (p) => <Dropdown {...p} aria-label="Assinatura" value={situacao} onChange={(v) => { setSituacao(String(v)); setPagina(1); }}
              options={[{ label: 'Todas', value: '' }, ...(Object.keys(STATUS_ASSINATURA) as StatusAssinatura[]).map((s) => ({ label: STATUS_ASSINATURA[s].label, value: s }))]} />,
          }]}
          activeFilters={(perfil ? 1 : 0) + (situacao ? 1 : 0)}
          pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
        />
      )}
    </>
  );
}

/**
 * Divisão do CNAE de uma empresa (só o Admin vê): vem junto com o CNAE da atividade primária. O Admin pode ajustar só esta empresa, sem mudar o CNAE.
 * A divisão nunca é trocada sozinha depois: se o CNAE da empresa mudar, aparece um aviso com a opção de atualizar.
 */
function DivisaoEmpresa({ empresa }: { empresa: ClienteAdmin['empresas'][number] }) {
  const toast = useToast();
  const [, refazer] = useState(0);
  const doCnae = divisaoDoCnae(empresa.cnae);
  const diverge = doCnae !== empresa.divisao;
  /** A escolha só vale depois de Salvar: até lá fica em rascunho e dá para cancelar. */
  const [escolhida, setEscolhida] = useState(empresa.divisao);
  const [salvando, setSalvando] = useState(false);
  const alterada = escolhida !== empresa.divisao;
  const salvar = () => {
    setSalvando(true);
    window.setTimeout(() => {
      empresa.divisao = escolhida;
      empresa.divisaoAjustada = escolhida !== doCnae;
      setSalvando(false);
      refazer((n) => n + 1);
      toast.show({ type: 'success', message: 'Divisão do CNAE atualizada' });
    }, 600);
  };
  const nome = (d: string) => `${d} · ${DIVISOES_CNAE[d] ?? 'Divisão'}`;
  return (
    <div className={styles.empresaRamo}>
      <p className={styles.apoio}>{empresa.razao} · {empresa.cnpj}</p>
      <dl className={styles.dados}><div><dt>Atividade primária</dt><dd>{CNAES_EXEMPLO.find((x) => x.value === empresa.cnae)?.label ?? empresa.cnae}</dd></div></dl>
      <Dropdown
        label="Divisão do CNAE" searchable options={opcoesDivisao()} value={escolhida} onChange={setEscolhida}
        helperText={empresa.divisaoAjustada ? 'Ajustada por um administrador. Vale só para esta empresa' : 'Vem junto com o CNAE da atividade primária'}
      />
      {diverge && !alterada && (
        <Feedback
          type="info" message={`A divisão do CNAE desta empresa agora é ${nome(doCnae)}. Ela continua com ${nome(empresa.divisao)}.`}
          link={{ label: 'Atualizar para a divisão do CNAE', onClick: () => setEscolhida(doCnae) }}
        />
      )}
      <div className={styles.acoesDireita}>
        {alterada && <Button type="button" variant="secondary" disabled={salvando} onClick={() => setEscolhida(empresa.divisao)}>Cancelar</Button>}
        <Button type="button" disabled={!alterada} loading={salvando} loadingLabel="Salvando" onClick={salvar}>Salvar</Button>
      </div>
    </div>
  );
}

export type EstadoClienteDetalhe = 'padrao' | 'empresa-divisao' | 'assinatura' | 'cancelada' | 'cancelada-texto-longo' | 'sem-assinatura' | 'carregando' | 'erro';

export function ClienteDetalhe({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoClienteDetalhe }) {
  const cancelada = estado === 'cancelada' || estado === 'cancelada-texto-longo';
  const c = (cancelada || estado === 'empresa-divisao' ? clienteDe('c5') : clienteDe(fluxo.clienteId)) ?? CLIENTES[0];
  const base = estado === 'sem-assinatura' ? undefined : assinaturaDe(c.assinaturaId);
  /** Exemplo de texto longo só para mostrar o Ver mais / Ver menos. */
  const a = base && estado === 'cancelada-texto-longo' && base.motivoCancelamento
    ? { ...base, motivoCancelamento: { ...base.motivoCancelamento, detalhe: 'Preciso emitir nota de produto, não só de serviço, porque também vendo peças para clientes de outras cidades. Tentei usar o app por dois meses e sempre precisei voltar ao portal da prefeitura para as vendas de mercadoria. Também gostaria de controlar o estoque e emitir a nota do pedido direto do orçamento aprovado. Se o app passar a atender esses casos eu volto com prazer, porque o restante, como orçamentos, faturamento e limite do MEI, funcionava muito bem para a minha rotina.' } }
    : base;
  const p = a ? planoDe(a.planoId) : undefined;

  if (estado === 'carregando') {
    return (<><PageHeader titulo="Cliente" /><SkeletonGroup label="Carregando cliente"><div className={`${styles.coluna} ${styles.larga}`}><Skeleton variant="rect" height="9rem" radius="md" /><Skeleton variant="rect" height="9rem" radius="md" /></div></SkeletonGroup></>);
  }
  if (estado === 'erro') {
    return (<><PageHeader titulo="Cliente" /><div className={styles.coluna}><Feedback type="error" title="Não foi possível carregar o cliente" message="Verifique sua conexão e tente de novo." /></div></>);
  }
  const cob: Cob[] = (a?.cobrancas ?? []).map((k) => ({ id: k.id, data: data(k.data), valor: brl(k.valor), status: k.status, gateway: k.gateway }));
  const dados = (
    <div className={`${styles.coluna} ${styles.larga}`}>
      <Card title="Dados do usuário" compactHeader>
        <dl className={styles.dados}>
          <div><dt>Código do cliente</dt><dd>{c.codigo}</dd></div>
          <div><dt>Nome</dt><dd>{c.nome}</dd></div>
          <div><dt>E-mail</dt><dd>{c.email}</dd></div>
          <div><dt>Celular</dt><dd>{c.celular}</dd></div>
          <div><dt>Perfil</dt><dd>{c.perfis.join(' e ')}</dd></div>
          <div><dt>Cadastro</dt><dd>{data(c.cadastro)}</dd></div>
        </dl>
      </Card>
      <Card title="Empresas vinculadas" compactHeader>
        {c.empresas.length ? (
          <Stack gap="lg">{c.empresas.map((e) => <DivisaoEmpresa key={e.cnpj} empresa={e} />)}</Stack>
        ) : <p className={styles.apoio}>Nenhuma empresa vinculada</p>}
      </Card>
    </div>
  );
  const assinatura = a && p ? (
    <div className={`${styles.coluna} ${styles.larga}`}>
      <Card
        title="Assinatura" compactHeader
        actions={<Button variant="outline" size="sm" onClick={() => { fluxo.assinaturaId = a.id; ctx.ir('admin-assinatura-detalhe'); }}>Ver assinatura</Button>}
      >
        <div className={styles.secoesAssinatura}>
          <dl className={styles.dadosDuas}>
            <div><dt>Situação</dt><dd><Badge status={STATUS_ASSINATURA[a.status].status} dot>{STATUS_ASSINATURA[a.status].label}</Badge></dd></div>
            <div><dt>Plano</dt><dd>{p.nome}</dd></div>
            <div><dt>Ciclo</dt><dd>{a.ciclo}</dd></div>
            <div><dt>Início</dt><dd>{data(a.inicio)}</dd></div>
            {!a.cancelamentoEm && <div><dt>Próxima cobrança</dt><dd>{a.proxima ? data(a.proxima) : '—'}</dd></div>}
          </dl>
          {a.status === 'cancelada' && a.cancelamentoEm && (
            <section className={styles.secaoCancelamento} aria-labelledby="titulo-cancelamento">
              <h3 id="titulo-cancelamento" className={styles.legenda}>Informações do cancelamento</h3>
              <dl className={styles.dadosDuas}>
                <div><dt>Cancelada em</dt><dd>{data(a.cancelamentoEm)}</dd></div>
                <div><dt>Motivo do cancelamento</dt><dd>{a.motivoCancelamento?.motivo ?? '—'}</dd></div>
              </dl>
              {a.motivoCancelamento?.detalhe?.trim() && (
                <div className={styles.detalheCliente}>
                  <h4 id="titulo-detalhe-cliente" className={styles.rotuloCampo}>Detalhe informado pelo cliente</h4>
                  <TextoExpansivel texto={a.motivoCancelamento.detalhe.trim()} />
                </div>
              )}
            </section>
          )}
        </div>
      </Card>
      <section className={styles.tabelaSecao} aria-labelledby="titulo-pagamentos">
        <h2 id="titulo-pagamentos" className={styles.tabelaTitulo}>Pagamentos</h2>
        <TabelaAdmin<Cob>
          caption="Pagamentos do cliente"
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
  ) : (
    <div className={styles.coluna}><Feedback type="info" title="Sem assinatura" message="Este cliente ainda não contratou um plano." /></div>
  );
  return (
    <>
      <PageHeader titulo={c.nome} apoio={c.email} />
      <Tab aria-label="Cliente" defaultIndex={estado === 'assinatura' || cancelada ? 1 : 0} tabs={[{ label: 'Dados', content: dados }, { label: 'Assinatura', content: assinatura }]} />
    </>
  );
}
