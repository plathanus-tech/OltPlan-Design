/**
 * Aba FGTS Digital (Equipe → Guias, só MEI com funcionário): débitos rescisórios. Não é uma guia mensal: só existe quando um colaborador é
 * desligado e o FGTS Digital apura o débito, a partir dos eventos enviados ao eSocial (pode levar alguns dias).
 * Quem foi desligado aparece aqui como "Aguardando processamento" (dado real do cadastro, sem valor inventado).
 * Só vale para o MEI: no empregador doméstico o FGTS (mensal e rescisório) vai na guia DAE do eSocial.
 * Para consultar e emitir, o OltPlan precisa de autorização da pessoa (hipótese: procuração eletrônica dada no gov.br, de até 12 meses; o modelo real
 * depende da integração). Estados: nunca autorizou, aguardando o gov.br, ativa, vencendo (só então aparece Renovar, cerca de 30 dias antes), vencida e revogada (as duas pausam a consulta e a emissão; o histórico fica). Revogar está sempre disponível enquanto o acesso vale.
 * ESTRUTURA DEMONSTRATIVA: ainda não há integração com o FGTS Digital. Valor, vencimento, composição, emissão da guia (GFD) e
 * confirmação de pagamento são ilustrativos e dependem dessa integração. Emitir não é pagar: "pago" só com confirmação do sistema de origem.
 */
import { useState } from 'react';
import { FileArrowDown, MagnifyingGlass, Prohibit, Receipt, ShieldCheck, UserMinus } from '@phosphor-icons/react';
import { Badge, Button, Card, Checkbox, Dialog, EmptyState, Feedback, Skeleton, SkeletonGroup, Table, useToast } from '../../../../index';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { MOTIVOS_DESLIGAMENTO } from './esocial';
import { HOJE } from './guiasDados';
import { COLABORADOR_MEI, aguardarAutorizacaoFgts, autorizacaoFgts, colaboradoresDoPerfil, definirAutorizacaoFgts, desligamentoDe, useSituacoes } from './mock';
import { dataBr } from './util';
import styles from './Gestao.module.css';

/** auto: segue o cadastro (quem foi desligado aparece aguardando); os demais são estados demonstrativos para a aprovação da interface. */
export type EstadoFgts = 'auto' | 'nenhum' | 'aguardando' | 'disponivel' | 'emitindo' | 'emitida' | 'confirmado' | 'carregando' | 'erro-consulta' | 'erro-emissao';

type StatusDebito = 'aguardando' | 'disponivel' | 'emitindo' | 'emitida' | 'confirmada';
type Debito = { id: string; colaborador: string; origem: string; status: StatusDebito; vencimentoTexto: string; valorTexto: string; acoes: string };

const SELO: Record<StatusDebito, { status: 'success' | 'neutral' | 'info'; texto: string }> = {
  aguardando: { status: 'neutral', texto: 'Aguardando processamento' },
  disponivel: { status: 'info', texto: 'Disponível para emitir' },
  emitindo: { status: 'info', texto: 'Emitindo guia' },
  emitida: { status: 'neutral', texto: 'Emitida, pagamento pendente' },
  confirmada: { status: 'success', texto: 'Pagamento confirmado' },
};
/** Composição ILUSTRATIVA: no produto vem do FGTS Digital. */
const COMPOSICAO = [{ nome: 'FGTS rescisório', valor: 1180 }, { nome: 'Multa rescisória do FGTS', valor: 472 }];
const TOTAL = COMPOSICAO.reduce((t, c) => t + c.valor, 0);
const VENCIMENTO = '2026-12-22';
/** Motivo sem o código do eSocial na frente ("02 · Rescisão..." vira "Rescisão..."). */
const motivoDe = (cod: string) => (MOTIVOS_DESLIGAMENTO.find((m) => m.value === cod)?.label ?? 'Desligamento').replace(/^\d+\s·\s/, '');

const diasEntre = (de: string, ate: string) => Math.round((Date.parse(ate) - Date.parse(de)) / 86400000);
const NOVA_VALIDADE = '2027-12-15';

export function FgtsDigital({ ctx, estado = 'auto' }: { ctx: RotaCtx; estado?: EstadoFgts }) {
  const { show } = useToast();
  const situacaoDe = useSituacoes();
  const aut = autorizacaoFgts();
  const [autorizando, setAutorizando] = useState(false);
  const [ciente, setCiente] = useState(false);
  const [verificando, setVerificando] = useState(false);
  const [revogando, setRevogando] = useState(false);
  const renovando = aut.estado === 'ativa' || aut.estado === 'vencendo' || aut.estado === 'vencida';
  const diasRestantes = diasEntre(HOJE, aut.ate);
  const [emitidas, setEmitidas] = useState<string[]>([]);
  // Story "erro na emissão": a janela já abre na tentativa que falhou
  const [aberto, setAberto] = useState<string | null>(estado === 'erro-emissao' ? COLABORADOR_MEI.id : null);
  const [gerando, setGerando] = useState(false);
  const [gerada, setGerada] = useState(false);
  const [falhouEmitir, setFalhouEmitir] = useState(estado === 'erro-emissao');

  // Desligados do MEI (dado real do cadastro) e, nas stories demonstrativas, um colaborador de exemplo
  const desligados = colaboradoresDoPerfil(['mei']).filter((c) => situacaoDe(c.id) === 'inativo');
  const exemplo = { id: COLABORADOR_MEI.id, nome: COLABORADOR_MEI.nome, info: desligamentoDe(COLABORADOR_MEI.id) ?? { data: '2026-12-04', motivo: '02' } };
  const base = estado === 'auto'
    ? desligados.map((c) => ({ id: c.id, nome: c.nome, info: desligamentoDe(c.id) ?? { data: '', motivo: '' } }))
    : estado === 'nenhum' || estado === 'carregando' || estado === 'erro-consulta' ? [] : [exemplo];

  const statusDe = (id: string): StatusDebito => (emitidas.includes(id) ? 'emitida'
    : estado === 'auto' || estado === 'aguardando' ? 'aguardando'
      : estado === 'emitindo' ? 'emitindo' : estado === 'emitida' ? 'emitida' : estado === 'confirmado' ? 'confirmada' : 'disponivel');
  const linhas: Debito[] = base.map((b) => {
    const s = statusDe(b.id);
    const comValor = s !== 'aguardando';
    return {
      id: b.id, colaborador: b.nome, status: s, acoes: b.id,
      origem: b.info.data ? `${motivoDe(b.info.motivo)} em ${dataBr(b.info.data)}` : 'Desligamento',
      vencimentoTexto: comValor ? dataBr(VENCIMENTO) : '—', valorTexto: comValor ? brl(TOTAL) : '—',
    };
  });
  const atual = linhas.find((l) => l.id === aberto) ?? null;
  const fechar = () => { setAberto(null); setGerada(false); setGerando(false); setFalhouEmitir(false); };
  const gerar = () => {
    setGerando(true); setFalhouEmitir(false);
    window.setTimeout(() => {
      setGerando(false);
      if (estado === 'erro-emissao') { setFalhouEmitir(true); return; }
      setGerada(true); if (aberto) setEmitidas((v) => [...v, aberto]);
    }, 900);
  };
  const baixar = () => show({ type: 'success', message: 'Guia salva em PDF.' });
  const abrirAutorizar = () => { setCiente(false); setAutorizando(true); };
  const irParaGov = () => { setAutorizando(false); aguardarAutorizacaoFgts(true); };
  const verificar = () => {
    setVerificando(true);
    window.setTimeout(() => { setVerificando(false); definirAutorizacaoFgts('ativa', NOVA_VALIDADE); show({ type: 'success', message: 'Autorização concedida.' }); }, 900);
  };
  const revogar = () => { setRevogando(false); definirAutorizacaoFgts('revogada'); show({ type: 'success', message: 'Autorização revogada.' }); };
  const emitirLiberado = aut.estado === 'ativa' || aut.estado === 'vencendo';

  if (estado === 'carregando') {
    return (
      <SkeletonGroup label="Carregando os débitos">
        <div className={styles.esqueleto}><Skeleton variant="rect" height="3rem" radius="md" /><Skeleton variant="rect" height="10rem" radius="md" /></div>
      </SkeletonGroup>
    );
  }

  return (
    <div className={styles.colunaFolha}>
      {aut.aguardando && (
        <Feedback
          type="info" title="Falta concluir a autorização no gov.br"
          message="Depois de concluir lá, volte aqui e confirme. A autorização só vale quando você finalizar"
          link={{ label: verificando ? 'Verificando' : 'Já concluí, verificar', onClick: verificar }}
        />
      )}
      {!aut.aguardando && aut.estado === 'vencendo' && (
        <Feedback
          type="warning" title={`Sua autorização vence em ${diasRestantes} dias`}
          message={`Renove antes de ${dataBr(aut.ate)} para não interromper a consulta e a emissão das guias do FGTS Digital`}
          link={{ label: 'Renovar autorização', onClick: abrirAutorizar }}
        />
      )}
      {!aut.aguardando && aut.estado === 'vencida' && (
        <Feedback
          type="error" title="Sua autorização venceu"
          message={`A consulta e a emissão estão pausadas desde ${dataBr(aut.ate)}. Seu histórico continua aqui. Autorize de novo para retomar`}
          link={{ label: 'Autorizar de novo', onClick: abrirAutorizar }}
        />
      )}
      {!aut.aguardando && aut.estado === 'revogada' && (
        <Feedback
          type="info" title="Autorização revogada"
          message="A consulta e a emissão estão pausadas. Seu histórico continua aqui. Autorize de novo quando quiser retomar"
          link={{ label: 'Autorizar de novo', onClick: abrirAutorizar }}
        />
      )}
      {!aut.aguardando && (aut.estado === 'ativa' || aut.estado === 'vencendo') && (
        <Card
          padding="md" className={styles.cartaoAutorizacao} title="Autorização de acesso" subtitle={`Válida até ${dataBr(aut.ate)}`}
          actions={<Button variant="outline" size="sm" className={styles.botaoRevogar} iconLeft={<Prohibit size={16} />} onClick={() => setRevogando(true)}>Revogar autorização</Button>}
        />
      )}
      {aut.estado === 'nunca' ? (
        <>
          {desligados.length > 0 && (
            <Feedback type="info" title="Há um colaborador desligado" message="Autorize o acesso para acompanhar o débito rescisório dele por aqui" />
          )}
          <Card padding="lg" className={styles.vazioAcaoCheia}>
            {aut.aguardando ? (
              <EmptyState
                icon={<ShieldCheck size={32} />} title="Aguardando você concluir no gov.br"
                description="Termine a autorização no gov.br e confirme aqui. Se mudou de ideia, você pode cancelar e autorizar quando quiser"
                action={<><Button loading={verificando} loadingLabel="Verificando" onClick={verificar}>Já concluí, verificar</Button><Button variant="ghost" onClick={() => aguardarAutorizacaoFgts(false)}>Cancelar</Button></>}
              />
            ) : (
              <EmptyState
                icon={<ShieldCheck size={32} />} title="Autorize o acesso ao FGTS Digital"
                description="Para consultar débitos rescisórios e emitir as guias por aqui, o OltPlan precisa da sua autorização no gov.br. Você escolhe quando conceder e pode revogar a qualquer momento"
                action={<Button onClick={abrirAutorizar}>Autorizar acesso</Button>}
              />
            )}
          </Card>
        </>
      ) : estado === 'erro-consulta' ? (
        <Feedback type="error" title="Não conseguimos consultar os débitos" message="Confira sua conexão e tente de novo." link={{ label: 'Tentar de novo', onClick: () => ctx.ir('guias') }} />
      ) : linhas.length === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={<UserMinus size={32} />} title="Nenhum débito rescisório disponível"
            description="Quando um colaborador for desligado, o FGTS Digital apura o débito a partir dos eventos enviados ao eSocial. Isso pode levar alguns dias para aparecer aqui."
          />
        </Card>
      ) : (
        <Table<Debito>
          title="Débitos rescisórios"
          subtitle="O FGTS Digital só tem débito quando há situação rescisória. Não é uma guia mensal e não substitui o DAE. Emitir a guia não confirma o pagamento"
          caption="Débitos rescisórios do FGTS Digital: colaborador, origem, vencimento, situação e valor"
          columns={[
            { key: 'colaborador', label: 'Colaborador', card: 'title' },
            { key: 'origem', label: 'Origem' },
            { key: 'vencimentoTexto', label: 'Vencimento' },
            { key: 'status', label: 'Situação', render: (_v, r) => <Badge status={SELO[r.status].status} dot>{SELO[r.status].texto}</Badge> },
            { key: 'valorTexto', label: 'Valor', align: 'right' },
            { key: 'acoes', label: 'Ações', type: 'actions', actionItems: [
              { icon: <MagnifyingGlass size={18} />, label: 'Ver composição', onClick: (r) => setAberto(r.id), hidden: (r) => r.status === 'aguardando' || r.status === 'emitindo' },
              { icon: <Receipt size={18} />, label: 'Emitir guia do FGTS Digital', onClick: (r) => setAberto(r.id), hidden: (r) => r.status !== 'disponivel' || !emitirLiberado },
              { icon: <FileArrowDown size={18} />, label: 'Baixar guia', onClick: () => baixar(), hidden: (r) => r.status !== 'emitida' && r.status !== 'confirmada' },
            ] },
          ]}
          rows={linhas}
        />
      )}

      <Dialog
        open={atual !== null} onClose={fechar} size="md" sheet title={gerada ? 'Guia do FGTS Digital emitida' : 'Débito rescisório'} subtitle={atual?.colaborador}
        actions={gerada ? (
          <Button iconLeft={<FileArrowDown size={18} />} onClick={baixar}>Baixar guia</Button>
        ) : atual?.status === 'disponivel' ? (
          <>
            <Button variant="ghost" onClick={fechar}>Cancelar</Button>
            <Button loading={gerando} loadingLabel="Emitindo" onClick={gerar}>{falhouEmitir ? 'Tentar de novo' : 'Emitir guia'}</Button>
          </>
        ) : undefined}
      >
        <div className={styles.guiaCorpo}>
          {gerada && <Feedback type="success" title="Guia emitida" message="Emitir a guia não confirma o pagamento. Depois de pagar, o FGTS Digital pode levar alguns dias para processar" />}
          {falhouEmitir && <Feedback type="error" title="Não foi possível emitir a guia" message="O FGTS Digital não respondeu. Seus dados continuam aqui, tente de novo em instantes" />}
          <div className={styles.tabelaRolavel}>
            <table className={styles.guiaTabela}>
              <caption className={styles.daeLegenda}>Composição do débito</caption>
              <thead><tr><th scope="col">Verba</th><th scope="col" className={styles.num}>Valor R$</th></tr></thead>
              <tbody>
                {COMPOSICAO.map((c) => <tr key={c.nome}><th scope="row">{c.nome}</th><td className={styles.num}>{brl(c.valor)}</td></tr>)}
                <tr className={styles.guiaTotal}><th scope="row">Total</th><td className={styles.num}>{brl(TOTAL)}</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.daeApoio}>Pague até {dataBr(VENCIMENTO)}. Composição, valores e vencimento são os informados pelo FGTS Digital (nesta demonstração, ilustrativos)</p>
        </div>
      </Dialog>

      <Dialog
        open={revogando} onClose={() => setRevogando(false)} size="md" title="Revogar autorização do FGTS Digital"
        actions={(
          <>
            <Button variant="ghost" onClick={() => setRevogando(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={revogar}>Revogar autorização</Button>
          </>
        )}
      >
        <div className={styles.guiaCorpo}>
          <p className={styles.daeApoio}>O OltPlan deixa de consultar os débitos e de emitir guias do FGTS Digital. Seu histórico continua aqui e você pode autorizar de novo quando quiser</p>
          <p className={styles.daeApoio}>Débitos que ainda não foram pagos continuam existindo no FGTS Digital</p>
        </div>
      </Dialog>

      <Dialog
        open={autorizando} onClose={() => setAutorizando(false)} size="md" sheet
        title={renovando ? 'Renovar autorização do FGTS Digital' : 'Autorizar acesso ao FGTS Digital'}
        subtitle="Você concede a autorização no gov.br"
        actions={(
          <>
            <Button variant="ghost" onClick={() => setAutorizando(false)}>Cancelar</Button>
            <Button disabled={!ciente} onClick={irParaGov}>Autorizar no gov.br</Button>
          </>
        )}
      >
        <div className={styles.guiaCorpo}>
          <p className={styles.daeApoio}>Com a sua autorização, o OltPlan pode:</p>
          <ul className={styles.autorizacaoLista}>
            <li>Consultar os débitos rescisórios do FGTS Digital</li>
            <li>Emitir a guia do FGTS Digital por você</li>
          </ul>
          <p className={styles.daeApoio}>O OltPlan não paga a guia nem mexe em valores. A autorização vale por até 12 meses, você pode revogá-la no gov.br quando quiser e avisamos antes de ela vencer, para você renovar sem interrupção</p>
          <Checkbox
            label="Autorizo o OltPlan a consultar e emitir guias do FGTS Digital em nome da minha empresa"
            checked={ciente} onChange={(e) => setCiente(e.target.checked)}
          />
        </div>
      </Dialog>
    </div>
  );
}
