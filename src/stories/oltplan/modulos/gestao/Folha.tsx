/** Folha de pagamento: resumo e remuneração de cada colaborador no mês (RF807), com o botão Encerrar folha na própria tabela. */
import { useEffect, useState } from 'react';
import { ArrowsClockwise, DownloadSimple, Eye, Info, PencilSimple, Receipt, Trash, UserPlus } from '@phosphor-icons/react';
import { Badge, Button, Card, Dialog, EmptyState, Feedback, Skeleton, SkeletonGroup, Table, Tooltip, useToast } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import lista from '../ListaCards.module.css';
import { CartaoRegistro, LinhaApoio, LinhaTitulo, LinhaValor, ListaRegistros, MenuAcoes, Meta, Metas, TituloLista } from '../ListaCards';

import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { ROTULO_VINCULO, colaboradoresDoPerfil } from './mock';
import {
  COMPETENCIA_VIGENTE, NOME_EMPREGADOR, type Empregador, type ModoDetalhe, abrirDetalheFolha, avisoFolha, excluirRemuneracao, folhaSelecao, folhaExiste, remuneracaoDe, encerrarFolha, reabrirFolha, remuneracaoExcluida, salarioFamiliaDe, situacaoFolha, tituloCompetencia, totais,
} from './folhaDados';
import { SeletorCompetencia } from './SeletorCompetencia';
import { EscolhaEmpregador } from './EscolhaEmpregador';
import { ExcluirRemuneracao, RecuperarRemuneracao } from './ExcluirRemuneracao';
import { dataBr } from './util';
import styles from './Gestao.module.css';

/** 'sem-remuneracao': o primeiro colaborador já teve a remuneração excluída. 'excluir': abre a confirmação de excluir (só para as stories). */
export type EstadoFolha = 'padrao' | 'sem-remuneracao' | 'excluir' | 'mei-encerrada' | 'encerradas' | 'vazio' | 'sem-folha' | 'carregando' | 'erro' | 'erro-recibo';

type Linha = {
  id: string; nome: string; funcao: string; vencimentos: string; descontos: string; consignado: string; liquido: string; pagamento: string; salarioFamilia: string; afastamentos: string;
  /** Remuneração excluída desta competência (diferente de remuneração zerada, que aparece como R$ 0,00). */
  sem: boolean;
  /** De qual empregador é o colaborador e se a folha dele está encerrada (só consulta). */
  emp: Empregador; fechada: boolean;
};
const SEM = '—';

export function Folha({ ctx, estado = 'padrao', competenciaInicial }: { ctx: RotaCtx; estado?: EstadoFolha; /** Só para a story: mês aberto na lista (padrão: o mês atual). */ competenciaInicial?: string }) {
  const celular = useCompacto();
  const soEmp = !ctx.perfis.includes('mei');
  const { show } = useToast();
  const [competencia, setCompetencia] = useState(competenciaInicial ?? (estado === 'sem-folha' ? '2026-13' : COMPETENCIA_VIGENTE));
  const [falhaRecibo, setFalhaRecibo] = useState(estado === 'erro-recibo');
  const [explicando, setExplicando] = useState(false);
  const [excluindo, setExcluindo] = useState<string | null>(() => {
    const primeiro = colaboradoresDoPerfil(ctx.perfis)[0];
    if (!primeiro) return null;
    /* só para as stories: folhas já encerradas no mês aberto (MEI, ou MEI e doméstico) */
    if (estado === 'mei-encerrada' || estado === 'encerradas') {
      encerrarFolha(competenciaInicial ?? COMPETENCIA_VIGENTE, 'mei');
      if (estado === 'encerradas') encerrarFolha(competenciaInicial ?? COMPETENCIA_VIGENTE, 'domestico');
    }
    if (estado === 'excluir') return primeiro.id;
    if (estado === 'sem-remuneracao') excluirRemuneracao(primeiro.id, competenciaInicial ?? COMPETENCIA_VIGENTE);
    return null;
  });
  const [recuperando, setRecuperando] = useState<string | null>(null);
  const [reabrindo, setReabrindo] = useState<Empregador | null>(null);
  const [, refazer] = useState(0);
  /* Sucesso de uma gravação feita em outra tela (ex.: remuneração salva): aparece como toast, que some sozinho */
  useEffect(() => {
    const msg = avisoFolha.msg;
    avisoFolha.msg = null;
    if (msg) show({ type: 'success', message: msg });
  }, [show]);

  const colabs = estado === 'vazio' ? [] : colaboradoresDoPerfil(ctx.perfis);
  const semFolha = estado === 'sem-folha' || !folhaExiste(competencia);
  /* Cada empregador (MEI e/ou doméstico) tem a sua folha, encerra a sua e emite a sua guia */
  const empresas: Empregador[] = [...(ctx.perfis.includes('mei') ? ['mei' as const] : []), ...(ctx.perfis.includes('empregador') ? ['domestico' as const] : [])];
  const fechadaDe = (e: Empregador) => situacaoFolha(competencia, e) === 'concluida';
  const dados = colabs.map((c) => { const r = remuneracaoDe(c, competencia); return { c, r, t: totais(r), sem: remuneracaoExcluida(c.id, competencia) }; });
  const linhas: Linha[] = dados.map(({ c, r, t, sem }) => ({
    id: c.id, nome: c.nome, funcao: c.funcao, sem, emp: c.vinculo, fechada: fechadaDe(c.vinculo),
    vencimentos: sem ? SEM : brl(t.vencimentos), descontos: sem ? SEM : brl(t.descontos), consignado: sem ? SEM : 'Não possui',
    liquido: sem ? SEM : brl(t.liquido), pagamento: sem ? SEM : dataBr(r.pagamento), salarioFamilia: sem ? SEM : brl(salarioFamiliaDe(r)), afastamentos: sem ? SEM : brl(0),
  }));
  /* o resumo soma só quem tem remuneração na competência */
  const soma = (k: 'vencimentos' | 'descontos' | 'liquido') => dados.filter((d) => !d.sem).reduce((s, d) => s + d.t[k], 0);
  const detalhe = (id: string, modo: ModoDetalhe = 'normal') => { abrirDetalheFolha(id, competencia, modo); ctx.ir('folha-detalhe'); };
  const recalcular = (id: string) => { setRecuperando(null); detalhe(id, 'recalcular'); };
  const informar = (id: string) => { setRecuperando(null); detalhe(id, 'manual'); };

  const alvo = linhas.find((l) => l.id === excluindo);
  const concluida = Boolean(alvo?.fechada);
  const confirmarExclusao = () => {
    if (excluindo) {
      if (alvo?.fechada) reabrirFolha(competencia, alvo.emp);   // folha encerrada: reabre antes de excluir; depois é preciso encerrar de novo
      excluirRemuneracao(excluindo, competencia);
    }
    setExcluindo(null); refazer((n) => n + 1);
    show({ type: 'success', message: concluida ? 'Folha reaberta e remuneração excluída. Encerre a folha de novo depois de ajustar.' : 'Remuneração excluída.' });
  };
  /* eSocial: com colaborador sem remuneração na competência não dá para encerrar a folha desse empregador */
  const semDe = (e: Empregador) => dados.filter((d) => d.sem && d.c.vinculo === e).length;
  const motivoEncerrar = (e: Empregador) => (fechadaDe(e) ? 'Folha já encerrada' : semDe(e) > 0 ? `${semDe(e) === 1 ? '1 colaborador' : `${semDe(e)} colaboradores`} com remuneração excluída` : undefined);
  const opcoesEncerrar = empresas.map((e) => ({ empregador: e, motivo: motivoEncerrar(e) }));
  const podeEncerrar = opcoesEncerrar.some((o) => !o.motivo);
  const abertas = empresas.filter((e) => !fechadaDe(e));
  const fechadasLista = empresas.filter(fechadaDe);
  const comSemRemuneracao = empresas.filter((e) => !fechadaDe(e) && semDe(e) > 0);
  const irParaEncerrar = (e: Empregador) => { folhaSelecao.competencia = competencia; folhaSelecao.empregador = e; ctx.ir('folha-encerrar'); };
  const opcoesGuia = empresas.map((e) => ({ empregador: e, motivo: fechadaDe(e) ? undefined : 'Folha em edição: encerre antes de emitir a guia' }));
  const opcoesReabrir = empresas.map((e) => ({ empregador: e, motivo: fechadaDe(e) ? undefined : 'A folha já está em edição' }));
  const confirmarReabrir = () => {
    if (reabrindo) reabrirFolha(competencia, reabrindo);
    setReabrindo(null); refazer((n) => n + 1);
    show({ type: 'success', message: 'Folha reaberta. Altere o que for preciso e encerre a folha de novo.' });
  };
  const botaoAjuda = <Button variant="ghost" iconOnly aria-label="O que é encerrar a folha?" iconLeft={<Info size={20} />} onClick={() => setExplicando(true)} />;
  const ajuda = celular ? botaoAjuda : <Tooltip content="O que é encerrar a folha?">{botaoAjuda}</Tooltip>;
  const acoesEncerrar = (
    <div className={styles.encerrarAcoes}>
      {abertas.length > 0 && (
        <div className={styles.encerrarGrupo}>
          {!celular && ajuda}
          <EscolhaEmpregador rotulo="Encerrar folha" opcoes={opcoesEncerrar} desabilitado={!podeEncerrar} onEscolher={irParaEncerrar} />
          {celular && ajuda}
        </div>
      )}
      {fechadasLista.length > 0 && <EscolhaEmpregador rotulo="Emitir guia" opcoes={opcoesGuia} onEscolher={irParaEncerrar} />}
      {fechadasLista.length > 0 && <EscolhaEmpregador rotulo="Reabrir folha" variant="secondary" opcoes={opcoesReabrir} onEscolher={setReabrindo} />}
    </div>
  );
  const baixar = () => { setFalhaRecibo(false); show({ type: 'success', message: 'Recibo baixado.' }); };
  const titulo = 'Folha de pagamento';
  const apoio = soEmp || ctx.perfis.includes('empregador') ? 'Remuneração, descontos e pagamento de cada colaborador, mês a mês' : 'Remuneração, descontos e pagamento do seu colaborador, mês a mês';
  /* um empregador: "Folha concluída/em edição"; MEI e doméstico: um selo por empregador, para deixar claro de quem é cada situação */
  const grupoSelo = (fechada: boolean) => empresas.filter((e) => fechadaDe(e) === fechada);
  const todosIguais = grupoSelo(true).length === 0 || grupoSelo(false).length === 0;
  const selo = empresas.length > 1
    ? (
      <span className={styles.selos}>
        {todosIguais
          ? <Badge status={fechadaDe(empresas[0]) ? 'success' : 'warning'} dot>{empresas.map((e) => NOME_EMPREGADOR[e]).join(' e ')}: {fechadaDe(empresas[0]) ? 'concluída' : 'em edição'}</Badge>
          : empresas.map((e) => <Badge key={e} status={fechadaDe(e) ? 'success' : 'warning'} dot>{NOME_EMPREGADOR[e]}: {fechadaDe(e) ? 'concluída' : 'em edição'}</Badge>)}
      </span>
    )
    : <Badge status={fechadaDe(empresas[0] ?? 'mei') ? 'success' : 'warning'} dot>{fechadaDe(empresas[0] ?? 'mei') ? 'Folha concluída' : 'Folha em edição'}</Badge>;
  const trocar = (c: string) => { setCompetencia(c); setFalhaRecibo(false); };
  const seletor = <SeletorCompetencia competencia={competencia} atual={COMPETENCIA_VIGENTE} onChange={trocar} />;

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo={titulo} apoio={apoio} />
        <div className={styles.colunaFolha}>
          <SkeletonGroup label="Carregando a folha de pagamento">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="3rem" radius="md" />
              <Skeleton variant="rect" height="8rem" radius="md" />
              <Skeleton variant="rect" height="12rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader titulo={titulo} apoio={apoio} />
      <div className={styles.colunaFolha}>
        {seletor}
        {estado === 'erro' ? (
          <Feedback
            type="error" title="Não conseguimos carregar a folha" message="Confira sua conexão e tente de novo."
            link={{ label: 'Tentar de novo', onClick: () => ctx.ir('folha') }}
          />
        ) : linhas.length === 0 ? (
          <Card padding="lg">
            <EmptyState
              icon={<UserPlus size={32} />} title="Nenhum colaborador cadastrado"
              description="A folha de pagamento aparece aqui depois que você cadastrar um colaborador."
              action={<Button onClick={() => ctx.ir('colaborador-novo')}>Cadastrar colaborador</Button>}
            />
          </Card>
        ) : semFolha ? (
          <Card padding="lg">
            <EmptyState
              icon={<Receipt size={32} />} title={`A folha de ${tituloCompetencia(competencia).toLowerCase()} ainda não está pronta`}
              description="Quando a folha for gerada, o resumo e a remuneração de cada colaborador aparecem aqui."
            />
          </Card>
        ) : (
          <>
            {falhaRecibo && (
              <Feedback type="error" title="Não conseguimos baixar o recibo" message="Tente de novo em instantes." link={{ label: 'Tentar de novo', onClick: baixar }} />
            )}
            <Card
              title="Resumo" padding="lg"
              subtitle={celular ? selo : undefined}
              actions={celular ? undefined : selo}
            >
              <div className={styles.kpis}>
                <div className={styles.kpi}><span className={styles.kpiRotulo}>Vencimentos</span><p className={styles.destaque}>{brl(soma('vencimentos'))}</p></div>
                <div className={styles.kpi}><span className={styles.kpiRotulo}>Descontos</span><p className={styles.destaque}>{brl(soma('descontos'))}</p></div>
                <div className={styles.kpi}><span className={styles.kpiRotulo}>Líquido a pagar</span><p className={styles.destaque}>{brl(soma('liquido'))}</p></div>
              </div>
            </Card>
            {celular ? (
              <div>
                <div className={styles.tituloComAcao}>
                  <TituloLista titulo={tituloCompetencia(competencia)} />
                  {acoesEncerrar}
                </div>
                <ListaRegistros label={`Remuneração de ${tituloCompetencia(competencia).toLowerCase()}`}>
                  {linhas.map((l) => (
                    <CartaoRegistro
                      key={l.id} href="#folha-detalhe" onAbrir={() => (l.sem ? (l.fechada ? undefined : setRecuperando(l.id)) : detalhe(l.id))}
                      menu={<MenuAcoes rotulo={`Ações da remuneração de ${l.nome}`} acoes={l.sem ? (l.fechada ? [] : [
                        { rotulo: 'Recalcular remuneração', icone: <ArrowsClockwise size={20} />, onClick: () => recalcular(l.id) },
                        { rotulo: 'Informar manualmente', icone: <PencilSimple size={20} />, onClick: () => informar(l.id) },
                      ]) : [
                        { rotulo: 'Ver detalhe', icone: <Eye size={20} />, onClick: () => detalhe(l.id) },
                        ...(l.fechada ? [{ rotulo: 'Baixar recibo', icone: <DownloadSimple size={20} />, onClick: baixar }] : []),
                        { rotulo: 'Excluir remuneração', icone: <Trash size={20} />, onClick: () => setExcluindo(l.id) },
                      ]} />}
                    >
                      <LinhaTitulo titulo={l.nome} />
                      <LinhaApoio texto={l.funcao} />
                      {empresas.length > 1 && <span className={lista.grupo}><Badge status={l.emp === 'mei' ? 'info' : 'neutral'}>{ROTULO_VINCULO[l.emp]}</Badge></span>}
                      {l.sem ? (
                        <span className={lista.grupo}><Badge status="neutral">Remuneração excluída</Badge></span>
                      ) : (
                        <>
                          <span className={lista.grupo}><LinhaValor valor={l.liquido} apoio="líquido" /></span>
                          <Metas>
                            <Meta rotulo="Vencimentos" valor={l.vencimentos} /><Meta rotulo="Descontos" valor={l.descontos} />
                            <Meta rotulo="Pagamento" valor={l.pagamento} /><Meta rotulo="Empréstimo eConsignado" valor={l.consignado} />
                            <Meta rotulo="Salário família" valor={l.salarioFamilia} /><Meta rotulo="Afastamentos" valor={l.afastamentos} />
                          </Metas>
                        </>
                      )}
                    </CartaoRegistro>
                  ))}
                </ListaRegistros>
              </div>
            ) : (
              <Table<Linha>
                title={tituloCompetencia(competencia)}
                actions={acoesEncerrar}
                caption={`Remuneração de ${tituloCompetencia(competencia).toLowerCase()}`}
                columns={[
                  { key: 'nome', label: 'Nome', card: 'title', render: (v, r) => (r.sem ? (
                    <span className={styles.nomeSem}>
                      {String(v)}
                      <Badge status="neutral">Remuneração excluída</Badge>
                    </span>
                  ) : String(v)) },
                  { key: 'funcao', label: 'Função', card: 'hidden' },
                  ...(empresas.length > 1 ? [{ key: 'emp' as const, label: 'Empregador', render: (_v: unknown, r: Linha) => <Badge status={r.emp === 'mei' ? 'info' : 'neutral'}>{ROTULO_VINCULO[r.emp]}</Badge> }] : []),
                  { key: 'vencimentos', label: 'Vencimentos', align: 'right' },
                  { key: 'descontos', label: 'Descontos', align: 'right' },
                  { key: 'consignado', label: 'Empréstimo eConsignado' },
                  { key: 'liquido', label: 'Líquido do trabalhador', align: 'right' },
                  { key: 'pagamento', label: 'Data de pagamento' },
                  { key: 'salarioFamilia', label: 'Salário família', align: 'right' },
                  { key: 'afastamentos', label: 'Afastamentos', align: 'right' },
                  { key: 'id', label: 'Ações', type: 'actions', actionItems: [
                    { icon: <ArrowsClockwise size={18} />, label: 'Recalcular remuneração', onClick: (r) => recalcular(r.id), hidden: (r) => !r.sem || r.fechada },
                    { icon: <PencilSimple size={18} />, label: 'Informar manualmente', onClick: (r) => informar(r.id), hidden: (r) => !r.sem || r.fechada },
                    { icon: <Eye size={18} />, label: 'Ver detalhe', onClick: (r) => detalhe(r.id), hidden: (r) => r.sem },
                    { icon: <DownloadSimple size={18} />, label: 'Baixar recibo', onClick: baixar, hidden: (r) => !r.fechada || r.sem },
                    { icon: <Trash size={18} />, label: 'Excluir remuneração', danger: true, onClick: (r) => setExcluindo(r.id), hidden: (r) => r.sem },
                  ] },
                ]}
                rows={linhas}
              />
            )}
          </>
        )}
      </div>
      <ExcluirRemuneracao aberto={excluindo !== null} nome={alvo?.nome ?? ''} competencia={competencia} encerrada={Boolean(alvo?.fechada)} onClose={() => setExcluindo(null)} onConfirmar={confirmarExclusao} />
      <RecuperarRemuneracao
        aberto={recuperando !== null} nome={linhas.find((l) => l.id === recuperando)?.nome ?? ''} competencia={competencia}
        onClose={() => setRecuperando(null)} onRecalcular={() => recuperando && recalcular(recuperando)} onManual={() => recuperando && informar(recuperando)}
      />
      <Dialog
        open={reabrindo !== null} onClose={() => setReabrindo(null)} title="Reabrir a folha?" size="sm" sheet
        subtitle={`A folha de ${tituloCompetencia(competencia).toLowerCase()}${empresas.length > 1 && reabrindo ? ` (${NOME_EMPREGADOR[reabrindo]})` : ''} volta a ficar em edição para alterar valores e a data de pagamento`}
        actions={(<><Button variant="ghost" onClick={() => setReabrindo(null)}>Cancelar</Button><Button onClick={confirmarReabrir}>Reabrir folha</Button></>)}
      >
        <p className={styles.daeApoio}>Depois de alterar, será preciso encerrar a folha de novo e, se necessário, gerar a guia. O abatimento de guias já pagas é feito na edição da guia.</p>
      </Dialog>
      <Dialog
        open={explicando} onClose={() => setExplicando(false)} title="O que é encerrar a folha?" size="sm" sheet
        subtitle="Encerrar finaliza a folha de pagamento do mês, consolidando as remunerações e os encargos de todos os colaboradores para permitir a emissão da guia DAE"
      >
        {comSemRemuneracao.length > 0 && (
          <Feedback
            type="warning" title={podeEncerrar ? 'Parte da folha ainda não pode ser encerrada' : 'Folha ainda não pode ser encerrada'}
            message={`Há colaboradores com a remuneração excluída: ${comSemRemuneracao.map((e) => `${NOME_EMPREGADOR[e]} (${semDe(e)})`).join(', ')}. Para encerrar a folha de um empregador, todos os colaboradores vinculados a ele precisam ter remuneração: recalcule ou informe os valores de cada um`}
          />
        )}
        <p className={styles.daeApoio}>Antes de confirmar, você vê a prévia da guia. Depois de encerrada, não é mais possível alterar os valores normalmente: seria preciso reabrir a folha.</p>
      </Dialog>
    </>
  );
}
