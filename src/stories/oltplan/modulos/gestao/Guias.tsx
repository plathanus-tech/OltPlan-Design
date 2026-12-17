/**
 * Consultar guias pagas (Manual WEB MEI 4.4): por ano e competência, o que foi DECLARADO (folha encerrada) e o que já foi PAGO
 * (processado pelo eSocial), com Detalhar guia, Emitir guia e Abater ou editar. Quem tem MEI e empregador doméstico vê também o empregador.
 * Informativo: não é certidão de regularidade fiscal nem consulta da folha dos colaboradores.
 */
import { useEffect, useMemo, useState } from 'react';
import { FileArrowDown, MagnifyingGlass, PencilSimple, Receipt, FileText } from '@phosphor-icons/react';
import { Badge, Button, Card, Dropdown, EmptyState, Feedback, Skeleton, SkeletonGroup, Table } from '../../../../index';
import { PageHeader } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { CartaoRegistro, LinhaApoio, FiltrosLista, FiltroAno, TituloComFiltro, LinhaTitulo, ListaRegistros, TituloLista, MenuAcoes, Meta, Metas } from '../ListaCards';
import { ANOS_FOLHA, NOME_EMPREGADOR, folhaSelecao, tituloCompetencia, type Empregador } from './folhaDados';
import { guiaSelecao, guiasEmitidas, linhasDoAno, type LinhaGuia, type SituacaoGuia } from './guiasDados';
import { DetalharGuia, EmitirGuia } from './GuiasDialogs';
import { dataBr } from './util';
import styles from './Gestao.module.css';

/** 'detalhar' e 'emitir' abrem a janela correspondente (só para as stories). */
export type EstadoGuias = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'detalhar' | 'emitir';

const SITUACAO: Record<SituacaoGuia, { status: 'success' | 'warning' | 'neutral' | 'info'; texto: string }> = {
  pago: { status: 'success', texto: 'Pago' },
  parcial: { status: 'warning', texto: 'Parcialmente pago' },
  pendente: { status: 'neutral', texto: 'Pendente' },
  edicao: { status: 'info', texto: 'Folha em edição' },
};

type Linha = LinhaGuia & { competenciaTexto: string; empresa: string; declaradoTexto: string; pagoTexto: string; vencimentoTexto: string; acoes: string };

/** `embutido`: a tela vive dentro da área Guias (aba Guias pagas), que já tem o cabeçalho da página. */
/** Celular e tablet (até 1023px) usam a lista de cartões; só o desktop usa a tabela. */
function useListaEmCartoes() {
  const consulta = '(max-width: 1023px)';
  const [lista, setLista] = useState(() => typeof window !== 'undefined' && window.matchMedia(consulta).matches);
  useEffect(() => {
    const mq = window.matchMedia(consulta);
    const on = () => setLista(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return lista;
}

export function Guias({ ctx, estado = 'padrao', embutido = false }: { ctx: RotaCtx; estado?: EstadoGuias; embutido?: boolean }) {
  const celular = useListaEmCartoes();
  const empregadores: Empregador[] = [...(ctx.perfis.includes('mei') ? ['mei' as const] : []), ...(ctx.perfis.includes('empregador') ? ['domestico' as const] : [])];
  const doisPerfis = empregadores.length > 1;
  const [ano, setAno] = useState(String(ANOS_FOLHA[0]));
  const [filtro, setFiltro] = useState<'todos' | Empregador>('todos');
  const inicial = (s: SituacaoGuia) => linhasDoAno(2026, empregadores).find((l) => l.situacao === s) ?? null;
  const [detalhando, setDetalhando] = useState<LinhaGuia | null>(() => (estado === 'detalhar' ? inicial('parcial') : null));
  const [emitindo, setEmitindo] = useState<LinhaGuia | null>(() => (estado === 'emitir' ? inicial('pendente') : null));
  const [emitidas, setEmitidas] = useState<string[]>(() => [...guiasEmitidas]);
  const marcarEmitida = (id: string) => { guiasEmitidas.add(id); setEmitidas([...guiasEmitidas]); };
  const jaEmitida = (l: LinhaGuia) => emitidas.includes(l.id);

  const linhas: Linha[] = useMemo(() => (estado === 'vazio' ? [] : linhasDoAno(Number(ano), empregadores))
    .filter((l) => filtro === 'todos' || l.empregador === filtro)
    .map((l) => ({
      ...l, competenciaTexto: tituloCompetencia(l.competencia), empresa: NOME_EMPREGADOR[l.empregador], acoes: l.id,
      declaradoTexto: l.declarado === null ? '—' : brl(l.declarado), pagoTexto: l.situacao === 'edicao' ? '—' : brl(l.pago), vencimentoTexto: dataBr(l.vencimento),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    })), [ano, filtro, estado, empregadores.join()]);

  const apoio = 'Veja o que foi declarado e o que já foi processado como pago em cada competência';
  const editar = (l: LinhaGuia) => { guiaSelecao.competencia = l.competencia; guiaSelecao.empregador = l.empregador; ctx.ir('guias-editar'); };
  const folha = (l: LinhaGuia) => { folhaSelecao.competencia = l.competencia; ctx.ir('folha'); };
  const encerrada = (l: LinhaGuia) => l.situacao !== 'edicao';

  if (estado === 'carregando') {
    return (
      <>
        {!embutido && <PageHeader titulo="Consultar guias pagas" apoio={apoio} />}
        <div className={styles.colunaFolha}>
          <SkeletonGroup label="Carregando as guias">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="3rem" radius="md" />
              <Skeleton variant="rect" height="14rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const selo = (l: LinhaGuia) => <Badge status={SITUACAO[l.situacao].status} dot>{SITUACAO[l.situacao].texto}</Badge>;
  const opcoesAno = ANOS_FOLHA.map((a) => ({ value: String(a), label: String(a) }));
  const opcoesEmp = [{ value: 'todos', label: 'Todos' }, ...empregadores.map((e) => ({ value: e, label: NOME_EMPREGADOR[e] }))];
  const legenda = 'Declarado é o valor da folha encerrada. Pago é o que já foi processado pelo eSocial, sem multa e juros. Guia emitida não significa guia paga';
  const acoesDe = (l: LinhaGuia) => (encerrada(l) ? [
    { rotulo: 'Detalhar guia', icone: <MagnifyingGlass size={20} />, onClick: () => setDetalhando(l) },
    jaEmitida(l)
      ? { rotulo: 'Baixar guia', icone: <FileArrowDown size={20} />, onClick: () => setEmitindo(l) }
      : { rotulo: 'Emitir guia', icone: <Receipt size={20} />, onClick: () => setEmitindo(l) },
    { rotulo: 'Abater ou editar', icone: <PencilSimple size={20} />, onClick: () => editar(l) },
  ] : [{ rotulo: 'Ver folha do mês', icone: <FileText size={20} />, onClick: () => folha(l) }]);

  return (
    <>
      {!embutido && <PageHeader titulo="Consultar guias pagas" apoio={apoio} />}
      <div className={styles.colunaFolha}>
        {estado === 'erro' ? (
          <Feedback type="error" title="Não conseguimos carregar as guias" message="Confira sua conexão e tente de novo." link={{ label: 'Tentar de novo', onClick: () => ctx.ir('guias') }} />
        ) : (
          <>
            <Feedback
              type="info" title="Dados informativos"
              message="Estes valores são uma referência e não são certidão de regularidade fiscal. Cabe ao empregador conferir se há diferença a recolher. O pagamento pode levar alguns dias para aparecer como processado"
            />
            {linhas.length === 0 && (celular || estado === 'vazio') ? (
              <Card padding="lg">
                <EmptyState
                  icon={<FileText size={32} />} title="Nenhuma guia por enquanto"
                  description="Quando uma folha for encerrada, a competência aparece aqui com os valores declarados e pagos."
                  action={<Button variant="secondary" onClick={() => ctx.ir('folha')}>Ver folha do mês</Button>}
                />
              </Card>
            ) : celular ? (
              <div>
                {!doisPerfis ? (
                  <TituloComFiltro titulo={`Guias de ${ano}`} apoio={legenda} filtro={<FiltroAno valor={ano} onChange={setAno} opcoes={opcoesAno} />} />
                ) : (<>
                <div className={styles.tituloFiltro}>
                  <TituloLista titulo={`Guias de ${ano}`} />
                  <FiltrosLista ativos={filtro === 'todos' ? 0 : 1} onLimpar={() => setFiltro('todos')}>
                    <Dropdown label="Ano" value={ano} onChange={setAno} options={opcoesAno} />
                    <Dropdown label="Empregador" value={filtro} onChange={(v) => setFiltro(v as typeof filtro)} options={opcoesEmp} />
                  </FiltrosLista>
                </div>
                <p className={styles.apoioLista}>{legenda}</p></>)}
              <ListaRegistros label={`Guias de ${ano}`}>
                {linhas.map((l) => (
                  <CartaoRegistro
                    key={l.id} href="#guias" onAbrir={() => (encerrada(l) ? setDetalhando(l) : folha(l))}
                    menu={<MenuAcoes rotulo={`Ações da guia de ${l.competenciaTexto}`} acoes={acoesDe(l)} />}
                  >
                    <LinhaTitulo titulo={l.competenciaTexto} />
                    {doisPerfis && <LinhaApoio texto={l.empresa} />}
                    <div>{selo(l)}</div>
                    <Metas>
                      <Meta rotulo="Declarado" valor={l.declaradoTexto} /><Meta rotulo="Pago" valor={l.pagoTexto} />
                      <Meta rotulo="Vencimento" valor={l.vencimentoTexto} />
                    </Metas>
                  </CartaoRegistro>
                ))}
              </ListaRegistros>
              </div>
            ) : (
              <div className={styles.filtroNoTitulo}>
              <Table<Linha>
                title={`Guias de ${ano}`} subtitle={legenda} activeFilters={filtro === 'todos' ? 0 : 1}
                // Um perfil: o Ano é o único filtro e fica no canto direito do título; com dois perfis, tudo vai no agrupador de filtros
                actions={doisPerfis ? undefined : <FiltroAno valor={ano} onChange={setAno} opcoes={opcoesAno} />}
                {...(doisPerfis ? { filters: [
                  { id: 'ano', label: 'Ano', control: (p: { label?: string; 'aria-label'?: string }) => <Dropdown {...p} value={ano} onChange={setAno} options={opcoesAno} /> },
                  { id: 'empregador', label: 'Empregador', control: (p: { label?: string; 'aria-label'?: string }) => <Dropdown {...p} value={filtro} onChange={(v) => setFiltro(v as typeof filtro)} options={opcoesEmp} /> },
                ] } : {})}
                caption={`Guias DAE de ${ano}: declarado e pago por competência`}
                columns={[
                  { key: 'competenciaTexto', label: 'Competência', card: 'title', render: (v, r) => (
                    <button type="button" className={styles.linkBotao} onClick={() => folha(r)}>{String(v)}</button>
                  ) },
                  ...(doisPerfis ? [{ key: 'empresa' as const, label: 'Empregador' }] : []),
                  { key: 'vencimentoTexto', label: 'Vencimento' },
                  { key: 'situacao', label: 'Situação', render: (_v, r) => selo(r) },
                  { key: 'declaradoTexto', label: 'Declarado', align: 'right' },
                  { key: 'pagoTexto', label: 'Pago', align: 'right' },
                  { key: 'acoes', label: 'Ações', type: 'actions', actionItems: [
                    { icon: <MagnifyingGlass size={18} />, label: 'Detalhar guia', onClick: (r) => setDetalhando(r), hidden: (r) => !encerrada(r) },
                    { icon: <Receipt size={18} />, label: 'Emitir guia', onClick: (r) => setEmitindo(r), hidden: (r) => !encerrada(r) || jaEmitida(r) },
                    { icon: <FileArrowDown size={18} />, label: 'Baixar guia', onClick: (r) => setEmitindo(r), hidden: (r) => !encerrada(r) || !jaEmitida(r) },
                    { icon: <PencilSimple size={18} />, label: 'Abater ou editar', onClick: (r) => editar(r), hidden: (r) => !encerrada(r) },
                    { icon: <FileText size={18} />, label: 'Ver folha do mês', onClick: (r) => folha(r), hidden: (r) => encerrada(r) },
                  ] },
                ]}
                rows={linhas}
              />
              </div>
            )}
          </>
        )}
      </div>
      <DetalharGuia linha={detalhando} doisPerfis={doisPerfis} onClose={() => setDetalhando(null)} />
      {emitindo && (
        <EmitirGuia
          aberto linha={emitindo} tributos={emitindo.tributos} doisPerfis={doisPerfis} jaGerada={jaEmitida(emitindo)}
          onClose={() => setEmitindo(null)} onGerada={() => marcarEmitida(emitindo.id)}
        />
      )}
    </>
  );
}
