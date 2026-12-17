/**
 * Lista do admin: tabela no computador; no celular e no tablet (≤1023px) cada linha vira um cartão, no mesmo padrão das listas da área do cliente
 * (cartão inteiro abre o registro, ⋮ com as ações, busca e filtros numa barra compacta). Recebe as mesmas props da `Table`, então a tela define as colunas uma vez só.
 *  - coluna `card: 'title'` → título do cartão; coluna `card: 'status'` (padrão: a primeira `badge`) → situação à direita do título (`'subtitle'`: abaixo dele); `card: 'full'` → par rótulo/valor em linha inteira;
 *  - demais colunas → pares rótulo/valor (colunas `card: 'hidden'` não entram);
 *  - coluna de ações: com uma ação, o cartão abre ela; com várias, o cartão abre a primeira e o ⋮ lista todas.
 */
import type { MouseEvent, ReactNode } from 'react';
import { Badge, Button, EmptyState, Pagination, Stack, Table } from '../../../../index';
import type { ActionItem, TableColumn, TableProps } from '../../../../index';
import { useCompacto } from '../../Shell';
import styles from './Admin.module.css';
import { CartaoInfo, CartaoRegistro, EsqueletoRegistros, FiltrosLista, LinhaTitulo, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';

function celula<T extends Record<string, unknown>>(col: TableColumn<T>, row: T): ReactNode {
  if (col.render) return col.render(row[col.key], row);
  const v = row[col.key];
  if (col.type === 'badge' && col.statusMap) {
    const m = col.statusMap[String(v)];
    return m ? <Badge status={m.status}>{m.label}</Badge> : String(v ?? '');
  }
  return v == null || v === '' ? '-' : String(v);
}
const textoDe = <T,>(v: string | ((r: T) => string), row: T) => (typeof v === 'function' ? v(row) : v);
const iconeDe = <T,>(v: ReactNode | ((r: T) => ReactNode), row: T) => (typeof v === 'function' ? (v as (r: T) => ReactNode)(row) : v);

/** `onRowClick`: no computador a linha inteira fica clicável (a ação do fim da linha continua sendo o caminho por teclado); no celular o cartão já abre a primeira ação. */
export function TabelaAdmin<T extends Record<string, unknown>>(props: TableProps<T> & { onRowClick?: (row: T) => void; /** Só no celular: as ações (ex.: exportar) vêm depois da busca e dos filtros, em vez de antes. */ acoesAposBusca?: boolean }) {
  const compacto = useCompacto();
  if (!compacto) {
    const { onRowClick, acoesAposBusca: _a, ...resto } = props;
    if (!onRowClick) return <Table<T> {...resto} />;
    const clicar = (e: MouseEvent<HTMLDivElement>) => {
      const alvo = e.target as HTMLElement;
      if (alvo.closest('button, a, input, [role="menu"]')) return;
      const tr = alvo.closest('tbody tr');
      if (!tr) return;
      const i = Array.from(tr.parentElement?.children ?? []).indexOf(tr);
      if (resto.rows[i]) onRowClick(resto.rows[i]);
    };
    return <div className={styles.linhaClicavel} onClick={clicar}><Table<T> {...resto} /></div>;
  }

  const { onRowClick: _naoUsado, acoesAposBusca, columns, rows, caption = 'Registros', loading, loadingRows = 3, emptyVariant = 'no-results', empty, onClearFilters, search, filters, activeFilters = 0, pagination, actions, toolbar } = props;
  const titulo = columns.find((c) => c.card === 'title') ?? columns.find((c) => c.type !== 'actions') ?? columns[0];
  const acoes = columns.find((c) => c.type === 'actions');
  const situacoes = columns.filter((c) => c.type === 'badge' && c !== titulo);
  const principal = situacoes.find((c) => c.card === 'status' || c.card === 'subtitle') ?? situacoes[0];
  const dados = columns.filter((c) => c !== titulo && c !== acoes && c.card !== 'hidden' && c !== principal);

  const barra = (search || (filters && filters.length > 0)) && (
    <FiltrosLista ativos={activeFilters} onLimpar={onClearFilters ?? (() => {})} busca={search}>
      {filters && filters.length > 0 ? filters.map((f) => <div key={f.id}>{f.control({ label: f.label })}</div>) : undefined}
    </FiltrosLista>
  );

  const semRegistros = emptyVariant === 'no-records';
  const vazio = (
    <EmptyState
      variant={emptyVariant}
      {...(semRegistros ? {} : { title: 'Nenhum resultado encontrado', description: 'Revise a busca ou os filtros aplicados', action: onClearFilters ? <Button variant="secondary" onClick={onClearFilters}>Limpar filtros</Button> : undefined })}
      {...empty}
    />
  );

  const cartao = (row: T, i: number) => {
    const visiveis: ActionItem<T>[] = (acoes?.actionItems ?? []).filter((a) => !a.hidden?.(row));
    const conteudo = (
      <>
        <LinhaTitulo titulo={celula(titulo, row)} direita={principal && principal.card !== 'subtitle' ? celula(principal, row) : undefined} />
        {principal?.card === 'subtitle' && <span className={styles.seloCartao}>{celula(principal, row)}</span>}
        {dados.length > 0 && <Metas>{dados.map((c) => <Meta key={String(c.key)} rotulo={c.label} valor={celula(c, row)} larga={c.card === 'full'} />)}</Metas>}
      </>
    );
    if (visiveis.length === 0) return <CartaoInfo key={i}>{conteudo}</CartaoInfo>;
    const menu = visiveis.length > 1
      ? <MenuAcoes rotulo={`Ações de ${String(row[titulo.key] ?? 'registro')}`} acoes={visiveis.map((a) => ({ rotulo: textoDe(a.label, row), icone: iconeDe(a.icon, row), onClick: () => a.onClick(row) }))} />
      : undefined;
    return <CartaoRegistro key={i} href="#" onAbrir={() => visiveis[0].onClick(row)} menu={menu}>{conteudo}</CartaoRegistro>;
  };

  return (
    <Stack gap="md">
      {!acoesAposBusca && actions}
      {barra}
      {acoesAposBusca && actions && <div className={styles.acoesAposBusca}>{actions}</div>}
      {toolbar}
      {loading ? <EsqueletoRegistros quantidade={loadingRows} label={`Carregando ${caption.toLowerCase()}`} />
        : rows.length === 0 ? <div role={semRegistros ? undefined : 'status'}>{vazio}</div>
        : <ListaRegistros label={caption}>{rows.map(cartao)}</ListaRegistros>}
      {!loading && pagination && pagination.total > pagination.pageSize && (
        <Pagination page={pagination.page} pageCount={Math.ceil(pagination.total / pagination.pageSize)} onPageChange={pagination.onPageChange} />
      )}
    </Stack>
  );
}
