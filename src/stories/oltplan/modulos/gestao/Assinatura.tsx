/**
 * Assinatura da plataforma (RF1002, RF1005, RF1006): plano atual, pagamento, histórico, cancelar, reativar,
 * aviso de atraso (dentro do prazo) e bloqueio por inadimplência (só esta tela fica acessível).
 */
import { FormEvent, useEffect, useState } from 'react';
import { CreditCard, DownloadSimple, Warning } from '@phosphor-icons/react';
import { Badge, Button, Card, Dialog, Dropdown, Feedback, Input, Skeleton, SkeletonGroup, Tab, Table, Textarea, useToast } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { CartaoInfo, LinhaTitulo, LinhaValor, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';
import lista from '../ListaCards.module.css';

import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import {
  ASSINATURA, ATRASO, CANCELAMENTO, COBRANCAS, COBRANCAS_ATRASO, PLANO_ATUAL, planoPorId, valorDoPlano,
} from './mock';
import { dataBr, useFocoTitulo } from './util';
import styles from './Gestao.module.css';

export type EstadoAssinatura = 'padrao' | 'atraso' | 'bloqueada' | 'cancelada' | 'carregando' | 'erro';
type Situacao = 'padrao' | 'atraso' | 'bloqueada' | 'cancelada';

export interface AssinaturaProps {
  ctx: RotaCtx;
  estado?: EstadoAssinatura;
  /** Resultado simulado de "Tentar cobrar de novo" no aviso de atraso: a cobrança passa ou o cartão é recusado de novo. */
  retentativa?: Retentativa;
  /** Abre o modal de bloqueio ao entrar (acesso bloqueado após o prazo). */
  modalBloqueio?: boolean;
  /** Abre um dos modais já ao entrar (para revisão das variantes). */
  abrir?: 'cancelar';
  /** Plano contratado (padrão: o do exemplo). Com o plano mais baixo, o cancelamento não oferece downgrade. */
  planoAtual?: string;
}

/**
 * "Atualizar cartão" é uma subtela (rota `assinatura-cartao`): no desktop a trilha leva de volta, no celular a seta do cabeçalho.
 * Como a tela de Assinatura é remontada ao voltar, a situação (em atraso, bloqueada…) passa por estas duas variáveis de módulo.
 */
let passagem: { situacao: Situacao } = { situacao: 'padrao' };
let retorno: Situacao | null = null;

const valorAtual = valorDoPlano(PLANO_ATUAL.id, PLANO_ATUAL.ciclo);
const PLANO_MAIS_BAIXO = 'plano-1';

/** Motivos do cancelamento: perguntados com o objetivo de entender e, quando faz sentido, oferecer outra saída. Responder é opcional. */
const MOTIVOS_CANCELAR = [
  { value: 'caro', label: 'Está caro para o que uso' },
  { value: 'pouco-uso', label: 'Uso pouco o app' },
  { value: 'faltam-funcoes', label: 'Faltam funções de que preciso' },
  { value: 'outra-solucao', label: 'Encontrei outra solução' },
  { value: 'encerrei', label: 'Encerrei o negócio ou deixei de ser MEI' },
  { value: 'dificil', label: 'Tive dificuldade para usar' },
  { value: 'outro', label: 'Outro motivo' },
];
export const rotuloPlano = (id: string, ciclo: 'mensal' | 'anual') => `${planoPorId(id).nome} · ${ciclo}`;
const porCiclo = (ciclo: 'mensal' | 'anual') => (ciclo === 'mensal' ? 'por mês' : 'por ano');

const TITULO_ATRASO = 'Não conseguimos cobrar a sua assinatura';
const mensagemAtraso = () => `Atualize o cartão até ${dataBr(ATRASO.limite)} para continuar com acesso a tudo. Depois dessa data, só a tela de Assinatura fica disponível.`;

export type Retentativa = 'sucesso' | 'recusada';
const MSG_RECUSADA = 'Confira se o cartão tem limite disponível e tente de novo, ou atualize o cartão.';
const TOAST_PAGO = { type: 'success' as const, title: 'Pagamento confirmado', message: 'O acesso a todos os módulos foi liberado.' };

/** "Tentar cobrar de novo": cobra no cartão que já está salvo (útil quando faltou limite e a pessoa já resolveu). Simulado. */
function useRetentativa(resultado: Retentativa, aoPagar: () => void) {
  const [estado, setEstado] = useState<'parada' | 'tentando' | 'recusada'>('parada');
  const tentar = () => {
    setEstado('tentando');
    window.setTimeout(() => { if (resultado === 'sucesso') { setEstado('parada'); aoPagar(); } else setEstado('recusada'); }, 1200);
  };
  return { estado, tentar };
}

/** Aviso dentro do prazo de regularização: acesso normal, com o prazo à vista. Fica no topo das telas do app. */
export function AvisoAtraso({ onAtualizar, aoPagar, resultado = 'sucesso' }: { onAtualizar: () => void; aoPagar?: () => void; resultado?: Retentativa }) {
  const { show } = useToast();
  const [pago, setPago] = useState(false);
  const r = useRetentativa(resultado, () => { setPago(true); show(TOAST_PAGO); aoPagar?.(); });
  if (pago) return null;
  const tentando = r.estado === 'tentando';
  const recusada = r.estado === 'recusada';
  return (
    <Feedback
      type={recusada ? 'error' : 'warning'} title={recusada ? 'A cobrança foi recusada de novo' : TITULO_ATRASO}
      message={recusada ? MSG_RECUSADA : mensagemAtraso()}
      link={{ label: tentando ? 'Tentando cobrar…' : 'Tentar cobrar de novo', onClick: tentando ? undefined : r.tentar }}
      secondaryLink={{ label: 'Atualizar cartão', onClick: onAtualizar }}
    />
  );
}

/** Na home o mesmo aviso aparece como modal (o texto é o do aviso). Abre ao entrar; "Agora não" segue para a home. */
export function ModalAtraso({ ctx, resultado = 'sucesso' }: { ctx: RotaCtx; resultado?: Retentativa }) {
  const { show } = useToast();
  const [aberto, setAberto] = useState(true);
  const r = useRetentativa(resultado, () => { setAberto(false); show(TOAST_PAGO); });
  return (
    <Dialog
      open={aberto} onClose={() => setAberto(false)} size="sm" title={TITULO_ATRASO}
      actions={(
        <>
          <Button variant="ghost" onClick={() => setAberto(false)}>Agora não</Button>
          <Button onClick={() => { passagem = { situacao: 'atraso' }; ctx.ir('assinatura-cartao'); }}>Atualizar cartão</Button>
        </>
      )}
    >
      <div className={styles.bloqueio}>
        {r.estado === 'recusada' && <Feedback type="error" title="A cobrança foi recusada de novo" message={MSG_RECUSADA} />}
        <p>{mensagemAtraso()}</p>
        <Button variant="secondary" loading={r.estado === 'tentando'} loadingLabel="Tentando cobrar" onClick={r.tentar}>Tentar cobrar de novo</Button>
      </div>
    </Dialog>
  );
}

/** Define a situação com que a tela de Assinatura reabre (ex.: depois de reativar). */
export const definirRetorno = (s: Situacao) => { retorno = s; };

type LinhaCobranca = { id: string; data: string; descricao: string; valor: string; status: string };

export function Assinatura({ ctx, estado = 'padrao', modalBloqueio = false, abrir, retentativa = 'sucesso', planoAtual = PLANO_ATUAL.id }: AssinaturaProps) {
  const plano = planoPorId(planoAtual);
  const menor = planoPorId(PLANO_MAIS_BAIXO);
  const ofereceDowngrade = planoAtual !== PLANO_MAIS_BAIXO;
  const [motivo, setMotivo] = useState('');
  const [detalhe, setDetalhe] = useState('');
  const { show } = useToast();
  const celular = useCompacto();
  const [situacao, setSituacao] = useState<Situacao>(() => retorno ?? (estado === 'atraso' || estado === 'bloqueada' || estado === 'cancelada' ? estado : 'padrao'));
  useEffect(() => { retorno = null; }, []);
  const abrirCartao = () => { passagem = { situacao }; ctx.ir('assinatura-cartao'); };
  const [modal, setModal] = useState<'bloqueio' | 'cancelar' | null>(modalBloqueio ? 'bloqueio' : abrir ?? null);
  const [cancelando, setCancelando] = useState(false);
  useFocoTitulo(estado);

  const pendente = situacao === 'atraso' || situacao === 'bloqueada';
  const cobrancas = (pendente ? COBRANCAS_ATRASO : COBRANCAS).map<LinhaCobranca>((c) => ({
    id: c.id, data: dataBr(c.data), descricao: c.descricao.replace(/^[^·]+/, `${plano.nome} `), valor: brl(c.valor), status: c.status,
  }));
  const baixarNota = (c: LinhaCobranca) => show({ type: 'success', message: `Nota fiscal de ${c.data} baixada.` });

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Assinatura" apoio="Seu plano, a forma de pagamento e as cobranças" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando sua assinatura">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="12rem" radius="md" />
              <Skeleton variant="rect" height="6rem" radius="md" />
              <Skeleton variant="rect" height="10rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }
  if (estado === 'erro') {
    return (
      <>
        <PageHeader titulo="Assinatura" apoio="Seu plano, a forma de pagamento e as cobranças" />
        <div className={styles.coluna}>
          <Feedback
            type="error" title="Não conseguimos carregar a sua assinatura" message="Confira sua conexão e tente de novo."
            link={{ label: 'Tentar de novo', onClick: () => ctx.ir('assinatura') }}
          />
        </div>
      </>
    );
  }

  const cancelar = () => {
    setCancelando(true);
    setMotivo(''); setDetalhe('');
    window.setTimeout(() => { setCancelando(false); setModal(null); setSituacao('cancelada'); show({ type: 'success', message: 'Assinatura cancelada. Seus dados continuam guardados.' }); }, 900);
  };

  const selo = situacao === 'padrao' ? <Badge status="success" dot>Ativa</Badge>
    : situacao === 'atraso' ? <Badge status="warning" icon={<Warning size={14} weight="fill" />}>Pagamento pendente</Badge>
    : situacao === 'bloqueada' ? <Badge status="error" icon={<Warning size={14} weight="fill" />}>Acesso bloqueado</Badge>
    : <Badge status="neutral" dot>Cancelada</Badge>;

  return (
    <>
      <PageHeader titulo="Assinatura" apoio="Seu plano, a forma de pagamento e as cobranças" />
      <div className={styles.colunaLarga}>
        {situacao === 'atraso' && <AvisoAtraso onAtualizar={abrirCartao} resultado={retentativa} aoPagar={() => setSituacao('padrao')} />}
        {situacao === 'bloqueada' && (
          <Feedback
            type="error" title="O acesso ao app está bloqueado"
            message={`A cobrança de ${dataBr(ATRASO.vencimento)} não foi paga e o prazo para regularizar terminou em ${dataBr(ATRASO.limite)}. Atualize o cartão para voltar a usar tudo. Seus dados estão guardados.`}
          />
        )}
        {situacao === 'cancelada' && (
          <Feedback
            type="info" title={`Assinatura cancelada em ${dataBr(CANCELAMENTO.data)}`}
            message="Seus dados continuam guardados. Reative a assinatura quando quiser."
          />
        )}

        <Tab aria-label="Assinatura" tabs={[
          { label: 'Dados', content: (
            <div className={styles.pilha}>
        <Card title="Seu plano" padding="lg" compactHeader actions={selo}>
          <div className={styles.cabecaSecao}>
            <h3 className={styles.itemTitulo}>{plano.nome} · {PLANO_ATUAL.ciclo}</h3>
            <div className={styles.valorLinha}>
              <p className={styles.valorPlano}>{brl(valorAtual)}</p>
              <span className={styles.valorUnidade}>{porCiclo(PLANO_ATUAL.ciclo)}</span>
            </div>
          </div>
          <dl className={styles.dados} style={{ marginTop: 'var(--spacing-md)' }}>
            <div>
              <dt>{situacao === 'cancelada' ? 'Próxima cobrança' : pendente ? 'Cobrança em aberto' : 'Próxima cobrança'}</dt>
              <dd>{situacao === 'cancelada' ? 'Nenhuma' : pendente ? `${dataBr(ATRASO.vencimento)} · ${brl(valorAtual)}` : `${dataBr(ASSINATURA.proximaCobranca)} · todo dia ${ASSINATURA.diaCobranca}`}</dd>
            </div>
            <div><dt>Assinante desde</dt><dd>{dataBr(ASSINATURA.contratadaEm)}</dd></div>
          </dl>
          <div className={styles.acoes} style={{ marginTop: 'var(--spacing-lg)' }}>
            {situacao === 'padrao' && (
              <>
                <Button variant="ghost" className={styles.cancelarEsq} onClick={() => setModal('cancelar')}>Cancelar assinatura</Button>
                <Button variant="secondary" onClick={() => ctx.ir('assinatura-plano')}>Mudar de plano</Button>
              </>
            )}
            {situacao === 'atraso' && (
              <>
                <Button variant="ghost" className={styles.cancelarEsq} onClick={() => setModal('cancelar')}>Cancelar assinatura</Button>
                <Button onClick={abrirCartao}>Atualizar cartão e pagar</Button>
              </>
            )}
            {situacao === 'bloqueada' && <Button onClick={abrirCartao}>Atualizar cartão e pagar</Button>}
            {situacao === 'cancelada' && <Button onClick={() => ctx.ir('assinatura-reativar')}>Reativar assinatura</Button>}
          </div>
        </Card>

        <Card
          title="Forma de pagamento" padding="lg" compactHeader
          actions={!celular ? <Button variant="outline" size="sm" iconLeft={<CreditCard size={18} />} onClick={abrirCartao}>Atualizar cartão</Button> : undefined}
        >
          <div className={styles.cartaoAtual}>
            <div>
              <p className={styles.cartaoNumero}>{ASSINATURA.cartao.bandeira} com final {ASSINATURA.cartao.final}</p>
              <p className={styles.cartaoApoio}>Cartão de crédito · vence em {ASSINATURA.cartao.validade}</p>
            </div>
            {celular && <Button variant="secondary" iconLeft={<CreditCard size={18} />} onClick={abrirCartao}>Atualizar cartão</Button>}
          </div>
        </Card>
            </div>
          ) },
          { label: 'Histórico de cobranças', content: celular && cobrancas.length > 0 ? (
            <ListaRegistros label="Histórico de cobranças">
              {cobrancas.map((c) => (
                <CartaoInfo
                  key={c.id}
                  menu={c.status === 'pago' ? <MenuAcoes rotulo={`Ações da cobrança de ${c.data}`} acoes={[{ rotulo: 'Baixar nota fiscal', icone: <DownloadSimple size={20} />, onClick: () => baixarNota(c) }]} /> : undefined}
                >
                  <LinhaTitulo titulo={c.data} />
                  <span className={lista.grupo}>
                    <LinhaValor valor={c.valor} />
                    <span><Badge status={c.status === 'pago' ? 'success' : 'error'}>{c.status === 'pago' ? 'Pago' : 'Não pago'}</Badge></span>
                  </span>
                  <Metas><Meta rotulo="Descrição" valor={c.descricao} /></Metas>
                </CartaoInfo>
              ))}
            </ListaRegistros>
          ) : (
            <Table<LinhaCobranca>
              caption="Histórico de cobranças da assinatura"
              emptyVariant="no-records"
              empty={{ title: 'Nenhuma cobrança ainda', description: 'As cobranças da assinatura aparecem aqui' }}
              columns={[
                { key: 'data', label: 'Data', card: 'title' },
                { key: 'descricao', label: 'Descrição' },
                { key: 'valor', label: 'Valor', align: 'right' },
                { key: 'status', label: 'Situação', type: 'badge', statusMap: { pago: { label: 'Pago', status: 'success' }, falhou: { label: 'Não pago', status: 'error' } } },
                { key: 'id', label: 'Ações', type: 'actions', actionItems: [{ icon: <DownloadSimple size={18} />, label: 'Baixar nota fiscal', onClick: baixarNota, hidden: (c) => c.status !== 'pago' }] },
              ]}
              rows={cobrancas}
              mobileLayout="cards"
            />
          ) },
        ]} />
      </div>

      <Dialog
        open={modal === 'bloqueio'} onClose={() => setModal(null)} title="Assinatura pendente de regularização" size="sm"
        actions={<Button onClick={() => setModal(null)}>Ir para Assinatura</Button>}
      >
        <div className={styles.bloqueio}>
          <p>Não conseguimos cobrar a sua assinatura e o prazo para regularizar terminou em {dataBr(ATRASO.limite)}.</p>
          <p>Por enquanto, só a tela de Assinatura está liberada. Atualize o cartão e o acesso volta na hora. Seus dados continuam guardados.</p>
        </div>
      </Dialog>

      <Dialog
        open={modal === 'cancelar'} onClose={() => setModal(null)} title="Cancelar a assinatura?" size="md"
        actions={(
          <div className={styles.rodapeCantos}>
            <Button variant="ghost" onClick={() => setModal(null)}>Manter minha assinatura</Button>
            <Button variant="destructive" loading={cancelando} loadingLabel="Cancelando" onClick={cancelar}>Cancelar assinatura</Button>
          </div>
        )}
      >
        <div className={styles.bloqueio}>
          <p>Cancelar a assinatura não exclui sua conta. Seus dados ficam guardados e você pode reativá-la quando quiser.</p>
          <p>Sem assinatura, você perde acesso aos módulos do app. Para excluir sua conta, acesse Minha conta.</p>
          <Dropdown
            label="Por que você quer cancelar?" optional placeholder="Escolha um motivo" options={MOTIVOS_CANCELAR}
            value={motivo} onChange={(v) => { setMotivo(String(v)); setDetalhe(''); }}
          />
          {(motivo === 'faltam-funcoes' || motivo === 'outro') && (
            <Textarea
              label={motivo === 'faltam-funcoes' ? 'Quais funções você precisa?' : 'Conte mais'} optional
              value={detalhe} onChange={(e) => setDetalhe(e.target.value)}
            />
          )}
          {ofereceDowngrade && (
            <p className={styles.ofertaPlano}>Prefere pagar menos? O {menor.nome} custa {brl(valorDoPlano(menor.id, PLANO_ATUAL.ciclo))} {porCiclo(PLANO_ATUAL.ciclo)}. <button type="button" className={styles.linkOferta} onClick={() => { setModal(null); ctx.ir('assinatura-plano'); }}>Mudar para o {menor.nome}</button></p>
          )}
        </div>
      </Dialog>

    </>
  );
}

/* ------------------------------------------------------------ Atualizar cartão */

const grupos4 = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
const validadeMask = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };

/** Rota "Atualizar cartão". `situacao` e `recusado` servem para abrir a tela direto numa variante (stories). */
export function CartaoRota({ ctx, situacao, recusado = false }: { ctx: RotaCtx; situacao?: Situacao; recusado?: boolean }) {
  const { show } = useToast();
  const atual = situacao ?? passagem.situacao;
  const pendente = atual === 'atraso' || atual === 'bloqueada';
  const voltar = (proxima: Situacao) => { retorno = proxima; ctx.ir('assinatura'); };
  return (
    <CartaoTela
      onFechar={() => voltar(atual)} valorPagar={pendente ? valorAtual : undefined} recusadoInicial={recusado}
      onSalvo={() => {
        if (pendente) show({ type: 'success', title: 'Pagamento confirmado', message: 'O acesso a todos os módulos foi liberado.' });
        else show({ type: 'success', message: 'Cartão atualizado.' });
        voltar(pendente ? 'padrao' : atual);
      }}
    />
  );
}

export function CartaoTela({ onFechar, onSalvo, valorPagar, recusadoInicial = false }: {
  onFechar: () => void; onSalvo: () => void; valorPagar?: number; recusadoInicial?: boolean;
}) {
  const [numero, setNumero] = useState('');
  const [nome, setNome] = useState('');
  const [validade, setValidade] = useState('');
  const [codigo, setCodigo] = useState('');
  const [erros, setErros] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const [recusado, setRecusado] = useState(recusadoInicial);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (numero.replace(/\D/g, '').length < 13) e.numero = 'Confira o número do cartão.';
    if (nome.trim().split(/\s+/).length < 2) e.nome = 'Informe o nome como está no cartão.';
    const [mm, aa] = validade.split('/');
    if (!mm || !aa || aa.length < 2 || Number(mm) < 1 || Number(mm) > 12) e.validade = 'Informe mês e ano, como 08/28.';
    if (codigo.length < 3) e.codigo = 'Informe o código de segurança.';
    setErros(e);
    setRecusado(false);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => { setSalvando(false); onSalvo(); }, 1000);
  };

  return (
    <>
      <PageHeader titulo="Atualizar cartão" />
      <form onSubmit={enviar} noValidate className={styles.coluna}>
        {recusado && <Feedback type="error" title="O cartão foi recusado" message="Confira os dados ou use outro cartão." />}
        <div className={styles.cartaoAnterior}>
          <p className={styles.cartaoRotulo}>Cartão atual</p>
          <p className={styles.cartaoNumero}>{ASSINATURA.cartao.bandeira} com final {ASSINATURA.cartao.final}</p>
          <p className={styles.cartaoApoio}>Cartão de crédito · vence em {ASSINATURA.cartao.validade}</p>
        </div>
        <div>
          <div className={styles.esqueleto}>
            <Input label="Número do cartão" inputMode="numeric" autoComplete="cc-number" value={numero} error={erros.numero} onChange={(e) => setNumero(grupos4(e.target.value))} />
            <Input label="Nome no cartão" autoComplete="cc-name" value={nome} error={erros.nome} onChange={(e) => setNome(e.target.value)} />
            <div className={styles.cartaoCampos}>
              <Input label="Validade" placeholder="MM/AA" inputMode="numeric" autoComplete="cc-exp" value={validade} error={erros.validade} onChange={(e) => setValidade(validadeMask(e.target.value))} />
              <Input label="CVV" inputMode="numeric" autoComplete="cc-csc" value={codigo} error={erros.codigo} onChange={(e) => setCodigo(e.target.value.replace(/\D/g, '').slice(0, 4))} />
            </div>
          </div>
        </div>
        <div className={styles.acoes}>
          <Button type="button" variant="ghost" onClick={onFechar}>Cancelar</Button>
          <Button type="submit" loading={salvando} loadingLabel="Salvando">
            {valorPagar != null ? `Salvar e pagar ${brl(valorPagar)}` : 'Salvar cartão'}
          </Button>
        </div>
      </form>
    </>
  );
}
