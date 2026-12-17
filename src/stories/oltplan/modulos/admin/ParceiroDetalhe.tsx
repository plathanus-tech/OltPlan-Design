/**
 * Detalhe do parceiro de certificado: acessos ao link dele no total, no mês e no ano. Duas abas: Resumo de acessos (árvore Ano → Mês, com "Ver detalhe" levando a Todos os acessos filtrado pelo mês, no mesmo padrão da visão hierárquica de equipamentos da Maglev) e Todos os acessos (histórico completo).
 * LGPD (PROPOSTA): o CPF aparece anonimizado (só os 6 dígitos do meio). Quem tem o CPF completo ainda confere, inclusive pela busca.
 */
import { useMemo, useState } from 'react';
import { CalendarBlank, CalendarDots, SquaresFour, CaretDown, CaretRight, CursorClick, Eye, FileXls, ListMagnifyingGlass, MagnifyingGlass } from '@phosphor-icons/react';
import { Button, Dropdown, EmptyState, Feedback, Input, Skeleton, SkeletonGroup, Tab, Tooltip, useToast } from '../../../../index';
import { baixarXlsx } from './xlsx';
import { PageHeader, useCompacto } from '../../Shell';
import { ACESSOS_DETALHE, ANO_REF, MESES, MES_REF, PARCEIROS, CPF_CLIENTE, clienteDe, data, mascararCpf, norm } from './mock';
import { AdminCtx, fluxo } from './tipos';
import { Kpi } from './Kpi';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

export type EstadoParceiroDetalhe = 'padrao' | 'todos-acessos' | 'sem-resultados' | 'carregando' | 'erro';
const POR_PAGINA = 8;

type AnoAcessos = { ano: string; total: number; meses: Array<{ mes: string; nome: string; itens: LinhaAcesso[] }> };
type LinhaAcesso = { id: string; quando: string; nome: string; cpf: string; clienteId: string };

type LinhaArvore =
  | { tipo: 'ano'; id: string; nome: string; apoio: string; total: number; aberto: boolean }
  | { tipo: 'mes'; id: string; nome: string; apoio: string; total: number };

/**
 * Resumo em árvore (Ano → Mês), como a visão hierárquica de equipamentos da Maglev: recuo por nível, chevron, ícone do nível e total à direita.
 * Só o ano mais recente abre sozinho. "Ver detalhe" no mês leva a Todos os acessos já filtrado por aquele mês.
 */
function ArvoreAcessos({ anos, onDetalhe }: { anos: AnoAcessos[]; onDetalhe: (mes: string) => void }) {
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set(anos.slice(0, 1).map((a) => a.ano)));
  const alternar = (ano: string) => setAbertos((s) => { const n = new Set(s); if (n.has(ano)) n.delete(ano); else n.add(ano); return n; });

  const linhas: LinhaArvore[] = [];
  anos.forEach((a) => {
    const aberto = abertos.has(a.ano);
    linhas.push({ tipo: 'ano', id: a.ano, nome: a.ano, apoio: `Ano · ${a.meses.length} ${a.meses.length === 1 ? 'mês' : 'meses'} com acesso`, total: a.total, aberto });
    if (aberto) a.meses.forEach((m) => linhas.push({ tipo: 'mes', id: m.mes, nome: m.nome, apoio: `Mês · ${a.ano}`, total: m.itens.length }));
  });

  return (
    <div className={styles.arvore} role="group" aria-label="Acessos por ano e mês">
      <div className={styles.arvoreCab} aria-hidden="true">
        <span>Período</span><span className={styles.arvoreNum}>Acessos</span><span className={styles.arvoreAcao}>Ações</span>
      </div>
      <ul className={styles.arvoreLista}>
        {linhas.map((l) => (
          <li key={l.id} className={`${styles.arvoreLinha} ${l.tipo === 'ano' ? styles.arvoreGrupo : ''}`} data-nivel={l.tipo === 'ano' ? 0 : 1}
            onClick={l.tipo === 'ano' ? (e) => { if (!(e.target as HTMLElement).closest('button, a')) alternar(l.id); } : undefined}>
            <div className={styles.arvoreNome}>
              <span className={styles.arvoreVao} aria-hidden="true" />
              {l.tipo === 'ano' ? (
                <Button
                  variant="ghost" size="sm" iconOnly iconLeft={l.aberto ? <CaretDown size={16} aria-hidden="true" /> : <CaretRight size={16} aria-hidden="true" />}
                  aria-expanded={l.aberto} aria-label={`${l.aberto ? 'Recolher' : 'Expandir'} ${l.nome}`} onClick={() => alternar(l.id)}
                />
              ) : <span className={styles.arvoreChevronVazio} aria-hidden="true" />}
              <span className={styles.arvoreIcone} aria-hidden="true">{l.tipo === 'ano' ? <CalendarBlank size={20} /> : <CalendarDots size={20} />}</span>
              <span className={styles.arvoreTextos}><strong>{l.nome}</strong><span className={styles.acessoApoio}>{l.apoio}</span></span>
            </div>
            <span className={styles.arvoreNum}>{l.total}</span>
            <span className={styles.arvoreAcao}>
              {l.tipo === 'mes' && <Tooltip content="Ver acessos do mês" placement="left"><Button variant="ghost" size="sm" iconOnly iconLeft={<ListMagnifyingGlass size={20} aria-hidden="true" />} aria-label={`Ver acessos de ${l.nome} de ${l.id.slice(0, 4)} na aba Todos os acessos`} onClick={() => onDetalhe(l.id)} /></Tooltip>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ParceiroDetalhe({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoParceiroDetalhe }) {
  const p = PARCEIROS.find((x) => x.id === fluxo.parceiroId) ?? PARCEIROS[0];
  const [busca, setBusca] = useState(estado === 'sem-resultados' ? 'zzz' : '');
  const [pagina, setPagina] = useState(1);
  const [mesFiltro, setMesFiltro] = useState('');
  const [aba, setAba] = useState(estado === 'todos-acessos' || estado === 'sem-resultados' ? 1 : 0);
  const [falhou, setFalhou] = useState(estado === 'erro');
  const { show } = useToast();
  const celular = useCompacto();

  const acessos = useMemo(() => ACESSOS_DETALHE.filter((a) => a.parceiroId === p.id).sort((x, y) => (y.data + y.hora).localeCompare(x.data + x.hora)), [p.id]);
  const noMes = acessos.filter((a) => a.data.startsWith(MES_REF)).length;
  const noAno = acessos.filter((a) => a.data.startsWith(ANO_REF)).length;


  // A busca aceita nome, os dígitos do meio do CPF mostrado ou o CPF completo (compara só os 6 dígitos do meio)
  const linhas: LinhaAcesso[] = acessos.map((a) => {
    const c = clienteDe(a.clienteId);
    return { id: a.id, quando: `${data(a.data)} às ${a.hora}`, nome: c?.nome ?? '', cpf: mascararCpf(CPF_CLIENTE[a.clienteId] ?? ''), clienteId: a.clienteId };
  });
  // Resumo: ano → mês → acessos (cada acesso conta uma vez; anos e meses sem registro não aparecem). Mesmos registros da aba Todos os acessos.
  const porAno = useMemo(() => {
    const anos = new Map<string, Map<string, LinhaAcesso[]>>();
    acessos.forEach((a, i) => {
      const ano = a.data.slice(0, 4);
      const mes = a.data.slice(0, 7);
      const meses = anos.get(ano) ?? new Map<string, LinhaAcesso[]>();
      meses.set(mes, [...(meses.get(mes) ?? []), linhas[i]]);
      anos.set(ano, meses);
    });
    return [...anos.entries()].sort((x, y) => y[0].localeCompare(x[0])).map(([ano, meses]): AnoAcessos => {
      const lista = [...meses.entries()].sort((x, y) => y[0].localeCompare(x[0])).map(([mes, itens]) => ({ mes, nome: MESES[Number(mes.slice(5)) - 1][0].toUpperCase() + MESES[Number(mes.slice(5)) - 1].slice(1), itens }));
      return { ano, total: lista.reduce((n, m) => n + m.itens.length, 0), meses: lista };
    });
  }, [acessos, linhas]);
  const mesesDoFiltro = porAno.flatMap((a) => a.meses.map((m) => ({ label: `${m.nome} de ${a.ano}`, value: m.mes })));
  const filtradas = linhas.filter((l, i) => {
    if (mesFiltro && !acessos[i].data.startsWith(mesFiltro)) return false;
    const q = norm(busca);
    if (!q) return true;
    const dig = busca.replace(/\D/g, '');
    const cpfCompleto = CPF_CLIENTE[l.clienteId] ?? '';
    const porCpf = dig.length >= 3 && (dig.length === 11 ? cpfCompleto === dig : cpfCompleto.slice(3, 9).includes(dig));
    return norm(l.nome).includes(q) || porCpf;
  });
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  /** Exporta tudo o que a busca e o filtro mostram (não só a página). A 1ª linha traz o total exportado; o CPF segue anonimizado, como na tela. SIMULAÇÃO: no produto vem do backend. */
  const exportar = () => {
    const hoje = new Date().toISOString().slice(0, 10);
    const nomeArq = `acessos-${norm(p.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${hoje}.xlsx`;
    baixarXlsx(nomeArq, [
      ['Total de acessos exportados', filtradas.length],
      [],
      ['Data e hora', 'Cliente', 'CPF'],
      ...filtradas.map((l) => [l.quando, l.nome, l.cpf]),
    ], { negrito: [0, 2], larguras: [30, 34, 18] });
    show({ type: 'success', message: `Planilha com ${filtradas.length} ${filtradas.length === 1 ? 'acesso exportada' : 'acessos exportada'}.` });
  };

  if (estado === 'carregando') {
    return (<><PageHeader titulo="Parceiro" /><SkeletonGroup label="Carregando parceiro"><div className={`${styles.indicadores} ${styles.indicadores3}`}>{[0, 1, 2].map((i) => <Skeleton key={i} variant="rect" height="7rem" radius="md" />)}</div></SkeletonGroup></>);
  }
  if (falhou) {
    return (
      <>
        <PageHeader titulo="Parceiro" />
        <div className={styles.coluna}>
          <Feedback type="error" title="Não foi possível carregar o parceiro" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      </>
    );
  }

  const verCliente = (id: string) => { fluxo.clienteId = id; ctx.ir('admin-cliente-detalhe'); };
  const resumo = porAno.length === 0 ? (
    <EmptyState variant="no-records" icon={<CursorClick size={40} />} title="Nenhum acesso ainda" description="Os acessos ao link deste parceiro aparecem aqui" />
  ) : (
    <ArvoreAcessos anos={porAno} onDetalhe={(mes) => { setMesFiltro(mes); setBusca(''); setPagina(1); setAba(1); }} />
  );
  const todos = (
    <>
    <p className={styles.acessoApoio}>Na busca por CPF, com o número completo achamos pelos 6 dígitos do meio</p>
    <TabelaAdmin<LinhaAcesso>
      acoesAposBusca
      caption="Todos os acessos ao link do parceiro"
      columns={[
        { key: 'quando', label: 'Data e hora', card: 'title' },
        { key: 'nome', label: 'Cliente' },
        { key: 'cpf', label: 'CPF' },
        { key: 'clienteId', label: 'Ações', type: 'actions', actionItems: [{ icon: <Eye size={16} />, label: 'Ver cliente', onClick: (l) => verCliente(l.clienteId) }] },
      ]}
      rows={visiveis} emptyVariant="no-results" onClearFilters={() => { setBusca(''); setMesFiltro(''); setPagina(1); }}
      actions={celular
        ? <Button variant="outline" iconLeft={<FileXls size={20} aria-hidden="true" />} disabled={filtradas.length === 0} onClick={exportar}>Exportar Excel</Button>
        : <Tooltip content="Exportar para Excel"><Button variant="outline" iconOnly iconLeft={<FileXls size={20} aria-hidden="true" />} aria-label="Exportar para Excel" disabled={filtradas.length === 0} onClick={exportar} /></Tooltip>}
      filters={[{ id: 'mes', label: 'Mês', fit: true, control: (p) => <Dropdown {...p} className={styles.filtroMes} aria-label="Mês" value={mesFiltro} onChange={(v) => { setMesFiltro(String(v)); setPagina(1); }} options={[{ label: 'Todos', value: '' }, ...mesesDoFiltro]} /> }]}
      search={<Input type="search" aria-label="Buscar por nome ou CPF" placeholder="Buscar por nome ou CPF" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} />}
      pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
    />
    </>
  );

  return (
    <>
      <PageHeader titulo={p.nome} apoio="Acessos pelo link de contratação deste parceiro" />
      <div className={`${styles.coluna} ${styles.cheia}`}>
        <div className={`${styles.indicadores} ${styles.indicadores3}`}>
          <Kpi icone={<CursorClick size={24} aria-hidden="true" />} rotulo="Acessos no total" valor={String(acessos.length)} />
          <Kpi icone={<CalendarBlank size={24} aria-hidden="true" />} rotulo="Neste mês" valor={String(noMes)} />
          <Kpi icone={<SquaresFour size={24} aria-hidden="true" />} rotulo="Neste ano" valor={String(noAno)} />
        </div>
        <div className={styles.abasCompactas}>
          <Tab key={aba} aria-label="Acessos do parceiro" defaultIndex={aba} onChange={setAba} tabs={[
            { label: 'Resumo de acessos', content: resumo },
            { label: 'Todos os acessos', content: todos },
          ]} />
        </div>
      </div>
    </>
  );
}
