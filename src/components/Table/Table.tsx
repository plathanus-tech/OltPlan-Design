import { ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { CaretUpDown, CaretUp, CaretDown, DotsThreeVertical, FadersHorizontal, Image } from '@phosphor-icons/react';
import { Avatar } from '../Avatar/Avatar';
import { Badge, BadgeStatus } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Checkbox } from '../Checkbox/Checkbox';
import { EmptyState, EmptyStateProps } from '../EmptyState/EmptyState';
import { Pagination, PaginationProps } from '../Pagination/Pagination';
import { Popover } from '../Popover/Popover';
import { Skeleton } from '../Skeleton/Skeleton';
import { Stack } from '../Stack/Stack';
import { Toggle } from '../Toggle/Toggle';
import { Tooltip } from '../Tooltip/Tooltip';
import { cx } from '../../utils/cx';
import styles from './Table.module.css';

/* ── Types ─────────────────────────────────────────────────────────────── */

export type StatusType = BadgeStatus;

export type ActionItem<T> = {
  /** Pode depender da linha (ex.: ícone de Inativar × Ativar). */
  icon: ReactNode | ((row: T) => ReactNode);
  /** Pode depender da linha (ex.: “Inativar cliente” × “Ativar cliente”). */
  label: string | ((row: T) => string);
  onClick: (row: T) => void;
  danger?: boolean;
  /** Esconde a ação em linhas específicas (ex.: “Cancelar nota” só em nota emitida). */
  hidden?: (row: T) => boolean;
};

export type TableColumn<T> = {
  key: keyof T;
  /** Texto do cabeçalho; também é o nome acessível da coluna quando há `headerContent`. */
  label: string;
  /**
   * Conteúdo do cabeçalho no lugar do texto (ex.: `Checkbox` de "selecionar todos").
   * `label` continua sendo o nome acessível. Ignorado em colunas `sortable`.
   */
  headerContent?: ReactNode;
  sortable?: boolean;
  /** Largura da coluna; também é a largura mínima (quando não cabe, a tabela rola na horizontal). */
  width?: string | number;
  align?: 'left' | 'center' | 'right';

  /** Custom render always takes priority over `type`. */
  render?: (value: unknown, row: T) => ReactNode;

  /**
   * 'text' (default) | 'link' | 'badge' | 'avatar' | 'toggle' | 'actions'.
   * Regra: a coluna `actions` é sempre a última e fica fixa à direita; só as demais colunas rolam
   * na horizontal. Use uma única coluna `actions` por tabela.
   */
  type?: 'text' | 'link' | 'badge' | 'avatar' | 'image' | 'toggle' | 'actions';

  /** type='badge': mapeia o valor da célula → { label, status } */
  statusMap?: Record<string, { label: string; status: StatusType }>;
  /** type='toggle': chamado quando o interruptor muda */
  onToggle?: (row: T, value: boolean) => void;
  /** type='actions': botões de ícone exibidos na célula */
  actionItems?: ActionItem<T>[];
  /** type='actions': reúne as ações num menu ⋮ (use quando houver mais de duas, para a coluna não ficar larga). */
  actionsMenu?: boolean;
  /** type='link': monta o href a partir da linha */
  getHref?: (row: T) => string;
  /** type='link': chamado ao clicar (cancela a navegação padrão) */
  onLinkClick?: (row: T) => void;
  /** type='avatar': coluna cujo valor é o nome exibido/iniciais (padrão: o próprio valor da célula) */
  nameKey?: keyof T;
  /**
   * type='image': fotos do registro (ex.: produto, equipamento). O valor é uma URL ou uma lista de URLs:
   * mostra as fotos empilhadas (miniaturas quadradas sobrepostas, a primeira na frente; até 3, e as
   * demais viram “+N”); sem foto, mostra um ícone neutro.
   * O texto alternativo usa `label` + o valor de `nameKey` (ex.: “Foto: Compressor de ar”).
   * Hospede as imagens no seu domínio (URLs de terceiros expõem o IP do usuário).
   */
  imageLabels?: {
    /** Nome acessível quando não há foto. Padrão: “Sem foto”. */
    empty?: string;
    /** Nome acessível do “+N”. Padrão: “mais N fotos”. */
    more?: (n: number) => string;
  };
  /**
   * Fixa a coluna na borda direita durante a rolagem horizontal (o restante rola por baixo).
   * `type: 'actions'` já assume `'right'`; use `sticky: 'right'` em colunas de ações com `render`
   * próprio. Colunas fixas são movidas para o fim, na ordem recebida.
   */
  sticky?: 'right';
  /**
   * Papel da coluna no card do celular (`mobileLayout="cards"`). `'title'`: vira o título do card (padrão: a
   * primeira coluna de texto). `'hidden'`: não aparece no card (use para colunas secundárias). `'full'`: no card ocupa a linha inteira (valores longos). `'status'`: badge que vai ao lado do título (padrão: o primeiro badge). `'subtitle'`: badge que vai abaixo do título (títulos longos).
   */
  card?: 'title' | 'hidden' | 'full' | 'status' | 'subtitle';
};

const isStickyRight = <T,>(col: TableColumn<T>) => col.sticky === 'right' || col.type === 'actions';

export type TablePagination = {
  /** Página atual (começa em 1). */
  page: number;
  /** Quantidade de linhas por página. */
  pageSize: number;
  /** Total de registros (todas as páginas). */
  total: number;
  onPageChange: (page: number) => void;
  /** Texto do intervalo (i18n). Padrão: "Mostrando 1–10 de 42". */
  rangeLabel?: (from: number, to: number, total: number) => string;
  /** Textos do `Pagination` (i18n). */
  labels?: PaginationProps['labels'];
};

/** Seleção de linhas (checkbox por linha + “selecionar todos”), controlada pelo pai. */
export type TableSelection<T> = {
  /** Ids das linhas selecionadas. */
  selected: string[];
  onChange: (selected: string[]) => void;
  /** Id estável de cada linha. */
  getId: (row: T) => string;
  /** Textos de acessibilidade (i18n). `row` recebe o título da linha. */
  labels?: { all?: string; row?: (title: string) => string };
};

/** Um filtro da tabela. `control` recebe o rótulo certo para onde ele aparece. */
export type TableFilter = {
  /** Identificador estável (key). */
  id: string;
  /** Nome do filtro (ex.: “Status”). Vira `aria-label` na linha e rótulo visível no painel “Filtros”. */
  label: string;
  /**
   * Renderiza o controle (`Dropdown`, `MultiSelect`, `DatePicker`…) espalhando `labelProps`:
   * `{ 'aria-label': label }` quando fica direto na linha; `{ label }` quando fica no painel.
   */
  control: (labelProps: { label?: string; 'aria-label'?: string }) => ReactNode;
  /** Só no desktop e só quando é o único filtro da linha: o filtro não estica e fica com a largura do próprio controle (o controle define a largura, ex.: via `className`). */
  fit?: boolean;
};

export type TableProps<T extends Record<string, unknown>> = {
  title?: string;
  subtitle?: string;
  /** Nome acessível da tabela quando não há `title`. */
  caption?: string;
  columns: TableColumn<T>[];
  rows: T[];
  loading?: boolean;
  /**
   * Por que a tabela está vazia (só vale quando `rows` está vazio):
   * - `'no-records'`: o módulo ainda não tem cadastros. Use o ícone do módulo em `empty.icon`,
   *   um título contextual ("Nenhum equipamento cadastrado"), a orientação em `empty.description`
   *   e o botão de criação em `empty.action`. Busca e filtros (`toolbar`) ficam visíveis, mas
   *   desabilitados, e a ordenação do cabeçalho é desativada: não há o que buscar nem ordenar.
   * - `'no-results'` (padrão): busca/filtros não retornaram registros. Ícone fixo (lupa), textos
   *   padrão e, com `onClearFilters`, o botão para limpar busca e filtros.
   */
  emptyVariant?: 'no-records' | 'no-results';
  /** Sobrescreve título, descrição, ícone ou ação do estado vazio. */
  empty?: Partial<EmptyStateProps>;
  /** `emptyVariant="no-results"`: limpa busca e filtros (exibe o botão de ação do estado vazio). */
  onClearFilters?: () => void;
  /** Textos padrão dos estados vazios (i18n). */
  emptyLabels?: {
    noResultsTitle?: string;
    noResultsDescription?: string;
    clearFilters?: string;
  };
  /** Anunciado ao leitor de tela enquanto `loading` (i18n). */
  loadingLabel?: string;
  /** Quantas linhas de esqueleto mostrar enquanto `loading` (use o tamanho da página, se for menor). */
  loadingRows?: number;
  onSort?: (key: keyof T) => void;
  sortKey?: keyof T;
  sortDir?: 'asc' | 'desc';
  /**
   * Paginação no rodapé da tabela (dentro do Card): "Mostrando X–Y de Z" à esquerda e
   * `Pagination` à direita. `rows` deve conter só as linhas da página atual.
   */
  pagination?: TablePagination;
  /**
   * Busca e filtros da tabela, dentro do Card (entre o título e o cabeçalho das colunas).
   * Use os componentes do DS (`Input type="search"`, `Dropdown`…), sempre com nome acessível.
   * O primeiro item ocupa o espaço livre; os demais quebram linha em telas estreitas.
   */
  toolbar?: ReactNode;
  /** Campo de busca (`Input type="search"` com `aria-label`). Ocupa o espaço livre da linha de busca. */
  search?: ReactNode;
  /**
   * Filtros da tabela, na mesma linha da busca. **Um filtro** aparece direto na linha. **Dois ou mais** ficam
   * agrupados no botão “Filtros” (ícone `FadersHorizontal`), que abre um painel (`Popover`) com todos eles.
   */
  filters?: TableFilter[];
  /** Quantos filtros estão aplicados: aparece no botão “Filtros” (ex.: “Filtros (2)”). */
  activeFilters?: number;
  /** Textos do agrupamento de filtros (i18n). */
  filterLabels?: { button?: string; clear?: string; apply?: string };
  /** Com ele, o painel de filtros mostra o botão “Aplicar”: os filtros só valem ao aplicar (use valores provisórios nos controles). */
  onApplyFilters?: () => void;
  /** Painel fechado sem aplicar (Esc ou clique fora): descarte os valores provisórios. */
  onCancelFilters?: () => void;
  /**
   * Seleção de linhas. A tabela cuida do lugar do checkbox: no desktop, coluna à esquerda com “selecionar todos”
   * no cabeçalho; no celular (cards), o checkbox fica na linha do título do card e “Selecionar todos” vira uma
   * barra no topo da lista. Não monte a seleção com `render` + `headerContent`.
   */
  selection?: TableSelection<T>;
  /**
   * Como a tabela fica em larguras estreitas (até 640px, medidos na própria tabela).
   * `'cards'` (padrão): cada linha vira um card (foto e título no topo, demais colunas como “rótulo: valor”,
   * ações no rodapé do card). `'scroll'`: mantém a tabela com rolagem horizontal (ex.: comparar valores lado a lado).
   */
  mobileLayout?: 'cards' | 'scroll';
  /**
   * Ações da tabela (ex.: novo registro, exportar). Com busca ou filtros, ficam **na mesma linha**, à direita;
   * sem eles, ficam no cabeçalho do Card. Exportar é só ícone: `Button iconOnly` + `Tooltip` + `aria-label`.
   */
  actions?: ReactNode;
};

/** Filtros agrupados: botão “Filtros” + painel com todos os filtros (rótulo visível em cada um). */
function FiltersGroup({ filters, active, labels, onClear, onApply, onCancel }: {
  filters: TableFilter[]; active?: number; labels?: TableProps<Record<string, unknown>>['filterLabels']; onClear?: () => void; onApply?: () => void; onCancel?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [iconOnly, setIconOnly] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const fullWidth = useRef(0);   // largura do botão com texto (medida quando o texto está visível)
  const text = labels?.button ?? 'Filtros';
  const shown = active ? `${text} (${active})` : text;

  /* No celular, filtros e ações dividem a 2ª linha. O botão mantém o texto “Filtros” sempre que cabe ao lado das
     ações (ex.: exportar + botão principal); só vira ícone quando não cabe. Mede o espaço real da linha. */
  useLayoutEffect(() => {
    const a = anchor.current;
    const toolbar = a?.closest<HTMLElement>('[data-table-toolbar]');
    if (!a || !toolbar) return;
    const calc = () => {
      const btn = a.firstElementChild as HTMLElement | null;
      if (!btn) return;
      setIconOnly(prev => {
        // Largura natural com texto (o botão pode estar esticado para preencher a linha): padding + borda + ícone + texto
        if (!prev) {
          const bs = getComputedStyle(btn);
          const textEl = btn.querySelector<HTMLElement>('[data-filters-text]');
          fullWidth.current = parseFloat(bs.paddingLeft) + parseFloat(bs.paddingRight)
            + parseFloat(bs.borderLeftWidth) + parseFloat(bs.borderRightWidth)
            + (btn.querySelector('svg')?.getBoundingClientRect().width ?? 0) + (parseFloat(bs.columnGap) || 0)
            + (textEl?.scrollWidth ?? 0);
        }
        const cs = getComputedStyle(toolbar);
        const inner = toolbar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const gap = parseFloat(cs.columnGap) || 0;
        const actions = toolbar.querySelector<HTMLElement>('[data-table-actions]');
        const need = fullWidth.current + (actions ? gap + actions.offsetWidth : 0);
        // Desktop (linha larga): busca, filtros e ações na mesma linha, sempre com texto
        return toolbar.clientWidth <= 640 && need > inner;
      });
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(toolbar);
    return () => ro.disconnect();
  }, [shown]);
  return (
    <>
      <span ref={anchor} className={cx(styles.filtersAnchor, iconOnly && styles.filtersIconOnly)}>
        <Button
          variant="outline" iconLeft={<FadersHorizontal size={20} />}
          aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(o => !o)}
        >
          {/* Só ícone quando não cabe ao lado das ações (o texto continua para leitor de tela) */}
          <span className={styles.filtersText} data-filters-text>{shown}</span>
        </Button>
      </span>
      <Popover open={open} onClose={() => { setOpen(false); onCancel?.(); }} anchorRef={anchor} label={text}>
        <Stack gap="md">
          {filters.map(f => <div key={f.id}>{f.control({ label: f.label })}</div>)}
          {/* Rodapé: Limpar numa ponta e Aplicar na outra. Sem onApply, os filtros já valem ao mudar e Aplicar só fecha o painel */}
          <Stack direction="horizontal" justify="between" align="center" gap="md">
            {onClear ? <Button variant="ghost" size="sm" disabled={active === 0} onClick={() => { onClear(); setOpen(false); }}>{labels?.clear ?? 'Limpar'}</Button> : <span />}
            <Button size="sm" onClick={() => { onApply?.(); setOpen(false); }}>{labels?.apply ?? 'Aplicar'}</Button>
          </Stack>
        </Stack>
      </Popover>
    </>
  );
}

const defaultRange = (from: number, to: number, total: number) => `Mostrando ${from}–${to} de ${total}`;

/* ── Cell renderer ──────────────────────────────────────────────────────── */

/** `title`: título da linha (coluna de título), usado para nomear as ações (“Editar: Produto Alpha”). */
function renderCell<T extends Record<string, unknown>>(col: TableColumn<T>, row: T, title = ''): ReactNode {
  const value = row[col.key];

  if (col.render) return col.render(value, row);

  switch (col.type) {
    case 'badge': {
      const s = col.statusMap?.[String(value)];
      return s ? <Badge status={s.status} dot>{s.label}</Badge> : String(value ?? '');
    }

    case 'link':
      return (
        <a
          href={col.getHref ? col.getHref(row) : '#'}
          className={styles.cellLink}
          onClick={e => {
            if (col.onLinkClick) { e.preventDefault(); col.onLinkClick(row); }
          }}
        >
          {String(value ?? '')}
        </a>
      );

    case 'avatar':
      return <Avatar size="sm" src={String(value ?? '')} name={String(col.nameKey ? row[col.nameKey] : col.label)} />;

    case 'image': {
      const srcs = (Array.isArray(value) ? value : value ? [value] : []).map(String).filter(Boolean);
      const name = col.nameKey ? String(row[col.nameKey] ?? '') : '';
      const emptyLabel = col.imageLabels?.empty ?? 'Sem foto';
      if (!srcs.length) {
        return (
          <span className={styles.thumbEmpty} role="img" aria-label={name ? `${emptyLabel}: ${name}` : emptyLabel}>
            <Image size={20} aria-hidden="true" />
          </span>
        );
      }
      // Fotos empilhadas: até 3 na pilha; as demais viram o contador “+N” logo depois.
      const others = srcs.length - 1;
      const shown = srcs.slice(0, 3);
      const hidden = srcs.length - shown.length;
      const moreLabel = col.imageLabels?.more ?? ((n: number) => `mais ${n} ${n === 1 ? 'foto' : 'fotos'}`);
      return (
        <span className={styles.thumbs}>
          {shown.map((src, i) => (
            <img
              key={i} className={styles.thumb} src={src} loading="lazy"
              // Só a primeira descreve o registro; as de trás são decorativas (a contagem vai no texto oculto)
              alt={i === 0 ? (name ? `${col.label}: ${name}` : col.label) : ''}
            />
          ))}
          {hidden > 0 && <span className={styles.thumbMore} aria-hidden="true">+{hidden}</span>}
          {others > 0 && <span className={styles.srOnly}>{moreLabel(others)}</span>}
        </span>
      );
    }

    case 'toggle':
      return (
        <Toggle
          size="sm"
          aria-label={col.label}
          checked={Boolean(value)}
          onChange={e => col.onToggle?.(row, e.target.checked)}
        />
      );

    case 'actions':
      if (col.actionsMenu) return <RowActionsMenu row={row} items={col.actionItems ?? []} title={title} />;
      return (
        <div className={styles.cellActions}>
          {col.actionItems?.map((acao, i) => {
            if (acao.hidden?.(row)) return null;
            const action = { ...acao, label: typeof acao.label === 'function' ? acao.label(row) : acao.label, icon: typeof acao.icon === 'function' ? acao.icon(row) : acao.icon };
            return (
            // Tooltip do DS (não o `title` nativo): aparece no hover no desktop e no foco por teclado
            <Tooltip key={i} content={action.label} placement="left">
              <button
                className={cx(styles.actionBtn, action.danger && styles.actionDanger)}
                onClick={() => action.onClick(row)}
                // Nome acessível inclui o item: vários “Editar” na tabela ficam distinguíveis no leitor de tela.
                // A Tooltip continua só com a ação (o item já está visível na linha).
                aria-label={title ? `${action.label}: ${title}` : action.label}
                type="button"
              >
                {action.icon}
              </button>
            </Tooltip>
            );
          })}
        </div>
      );

    default:
      return String(value ?? '');
  }
}

/** Ações da linha reunidas num menu ⋮ (mesmo menu dos cartões do celular). */
function RowActionsMenu<T>({ row, items, title }: { row: T; items: ActionItem<T>[]; title?: string }) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const visible = items.filter((a) => !a.hidden?.(row));
  if (visible.length === 0) return null;
  const label = title ? `Ações: ${title}` : 'Ações';
  return (
    <div className={styles.cellActions}>
      <span ref={anchor}>
        <button type="button" className={styles.actionBtn} aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <DotsThreeVertical size={20} weight="bold" />
        </button>
      </span>
      <Popover open={open} onClose={() => setOpen(false)} anchorRef={anchor} label={label} align="end" fit>
        <ul className={styles.menuList} role="menu">
          {visible.map((a, i) => (
            <li key={i} role="none">
              <button
                type="button" role="menuitem" className={cx(styles.menuItem, a.danger && styles.menuItemDanger)}
                onClick={() => { setOpen(false); a.onClick(row); }}
              >
                <span className={styles.menuIcon} aria-hidden="true">{typeof a.icon === 'function' ? a.icon(row) : a.icon}</span>
                {typeof a.label === 'function' ? a.label(row) : a.label}
              </button>
            </li>
          ))}
        </ul>
      </Popover>
    </div>
  );
}

/* ── Footer (paginação) ─────────────────────────────────────────────────── */

function TableFooter({ page, pageSize, total, onPageChange, rangeLabel = defaultRange, labels }: TablePagination) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <div className={styles.footer}>
      <span className={styles.range} aria-live="polite">{rangeLabel(from, to, total)}</span>
      {pageCount > 1 && (
        <Pagination page={page} pageCount={pageCount} onPageChange={onPageChange} labels={labels} />
      )}
    </div>
  );
}

/* ── Table ──────────────────────────────────────────────────────────────── */

/**
 * Tabela de dados dentro de um Card. Configure por colunas (`type`: text, link, badge,
 * avatar, toggle, actions) em vez de criar tabelas novas. Ordenação é controlada pelo pai.
 * A coluna de ações (e qualquer coluna `sticky: 'right'`) é movida para o fim e fica fixa
 * à direita durante a rolagem horizontal. Busca/filtros vão em `toolbar`; paginação em `pagination`.
 */
export function Table<T extends Record<string, unknown>>({
  title,
  subtitle,
  caption,
  columns: columnsProp,
  rows,
  loading,
  emptyVariant = 'no-results',
  empty,
  onClearFilters,
  emptyLabels,
  loadingLabel = 'Carregando',
  loadingRows = 5,
  onSort,
  sortKey,
  sortDir,
  pagination,
  toolbar,
  search,
  filters,
  activeFilters,
  filterLabels,
  onApplyFilters,
  onCancelFilters,
  actions,
  mobileLayout = 'cards',
  selection,
}: TableProps<T>) {
  // Colunas fixas (ações) sempre por último; as demais mantêm a ordem recebida.
  const columns = [
    ...columnsProp.filter(col => !isStickyRight(col)),
    ...columnsProp.filter(col => isStickyRight(col)),
  ];

  // Papéis no card do celular: mídia (foto/avatar), título e ações; as demais viram “rótulo: valor”.
  const isMedia = (col: TableColumn<T>) => col.type === 'image' || col.type === 'avatar';
  const mediaIdx = columns.findIndex(isMedia);
  const titleIdx = (() => {
    const flagged = columns.findIndex(col => col.card === 'title');
    if (flagged >= 0) return flagged;
    return columns.findIndex(col => !isMedia(col) && !isStickyRight(col) && !col.headerContent
      && col.card !== 'hidden' && (col.type === undefined || col.type === 'text' || col.type === 'link'));
  })();
  const cardRole = (col: TableColumn<T>, ci: number) =>
    col.card === 'hidden' ? styles.cardHidden
      : ci === mediaIdx ? styles.cardMedia
      : ci === titleIdx ? styles.cardTitle
      : isStickyRight(col) ? styles.cardActions
      : styles.cardField;

  // Seleção: título da linha nomeia o checkbox (“Selecionar Produto Alpha”)
  const rowTitle = (row: T) => (titleIdx >= 0 ? String(row[columns[titleIdx].key] ?? '') : '');
  const ids = selection ? rows.map(selection.getId) : [];
  const selectedHere = selection ? ids.filter(id => selection.selected.includes(id)) : [];
  const allSelected = ids.length > 0 && selectedHere.length === ids.length;
  const someSelected = selectedHere.length > 0 && !allSelected;
  const toggleAll = () => {
    if (!selection) return;
    const others = selection.selected.filter(id => !ids.includes(id));
    selection.onChange(allSelected ? others : [...others, ...ids]);
  };
  const toggleRow = (id: string) => {
    if (!selection) return;
    selection.onChange(selection.selected.includes(id) ? selection.selected.filter(x => x !== id) : [...selection.selected, id]);
  };
  const allLabel = selection?.labels?.all ?? 'Selecionar todos';
  const rowLabel = selection?.labels?.row ?? ((t: string) => `Selecionar ${t}`);
  const colCount = columns.length + (selection ? 1 : 0);

  const hasToolbar = Boolean(toolbar || search || filters?.length);
  const isEmpty = !loading && rows.length === 0;
  const noRecords = isEmpty && emptyVariant === 'no-records';
  // Sem linhas, ordenar não tem efeito: o cabeçalho mostra só os labels.
  const canSort = (col: TableColumn<T>) => Boolean(col.sortable) && !isEmpty;

  // As duas variações (sem cadastros / sem resultados) vivem no EmptyState; a Table só escolhe qual usar.
  const emptyState: EmptyStateProps = noRecords
    ? { variant: 'no-records', ...empty }
    : { variant: 'no-results', onClearFilters, labels: emptyLabels, ...empty };

  const ariaSort = (col: TableColumn<T>): 'ascending' | 'descending' | 'none' | undefined => {
    if (!canSort(col)) return undefined;
    if (sortKey !== col.key) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  };

  return (
    <Card title={title} subtitle={subtitle} actions={hasToolbar ? undefined : actions} padding="none">
      {hasToolbar && (
        // Linha única: busca (cresce) · filtros · ações à direita. Quebra em telas estreitas.
        <div className={styles.toolbar} data-table-toolbar>
          {/* Sem cadastros, busca e filtros não têm o que filtrar: ficam visíveis (mesma estrutura), porém
              desabilitados. O <fieldset disabled> desabilita os controles nativos dentro dele (não as ações). */}
          <fieldset className={styles.toolbarControls} disabled={noRecords}>
            {toolbar}
            {search && <div className={styles.toolbarSearch}>{search}</div>}
            {filters?.length === 1 && (
              // Um filtro: sempre direto na linha (no celular, divide a 2ª linha com as ações e encolhe para caber)
              <div className={cx(styles.toolbarFilter, filters[0].fit && styles.toolbarFilterFit)}>{filters[0].control({ 'aria-label': filters[0].label })}</div>
            )}
            {filters && filters.length > 1 && (
              <FiltersGroup filters={filters} active={activeFilters} labels={filterLabels} onClear={onClearFilters} onApply={onApplyFilters} onCancel={onCancelFilters} />
            )}
          </fieldset>
          {actions && <div className={styles.toolbarActions} data-table-actions>{actions}</div>}
        </div>
      )}
      <div className={styles.tableWrap}>
        {/* Papéis explícitos: no layout de cards o CSS muda o display e alguns navegadores perdem a semântica de tabela */}
        <table className={cx(styles.table, mobileLayout === 'cards' && styles.cards)} role="table" aria-busy={loading || undefined}>
          {caption && <caption className={styles.srOnly}>{caption}</caption>}
          <thead role="rowgroup">
            <tr className={cx(styles.headerRow, selection && styles.headerRowSelect)} role="row">
              {selection && (
                <th scope="col" role="columnheader" className={cx(styles.th, styles.thSelect)}>
                  {/* No desktop só o checkbox; no celular vira a barra “Selecionar todos” (texto visível) */}
                  <label className={styles.selectAll}>
                    <Checkbox
                      aria-label={allLabel} checked={allSelected} indeterminate={someSelected}
                      disabled={ids.length === 0} onChange={toggleAll}
                    />
                    <span className={styles.selectAllText} aria-hidden="true">{allLabel}</span>
                  </label>
                </th>
              )}
              {columns.map((col, ci) => (
                <th
                  key={`${String(col.key)}-${ci}`}
                  scope="col"
                  role="columnheader"
                  className={cx(styles.th, isStickyRight(col) && styles.stickyRight)}
                  style={{ width: col.width ?? undefined, minWidth: col.width ?? undefined, textAlign: col.align ?? 'left' }}
                  aria-sort={ariaSort(col)}
                  aria-label={!canSort(col) && col.headerContent ? col.label : undefined}
                >
                  {canSort(col) ? (
                    <button type="button" className={styles.sortBtn} onClick={() => onSort?.(col.key)}>
                      {col.label}
                      <span className={styles.sortIcon} aria-hidden="true">
                        {sortKey === col.key
                          ? sortDir === 'asc' ? <CaretUp size={12} /> : <CaretDown size={12} />
                          : <CaretUpDown size={12} />}
                      </span>
                    </button>
                  ) : (col.headerContent ?? col.label)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody role="rowgroup">
            {loading ? (
              // Linhas de esqueleto no formato de cada coluna: a tabela não muda de tamanho quando os dados chegam
              Array.from({ length: loadingRows }, (_, i) => (
                <tr key={i} className={cx(styles.tr, selection && styles.trHasSelect)} role="row">
                  {selection && (
                    <td role="cell" className={cx(styles.td, styles.tdSelect, styles.cardSelect)}>
                      <Skeleton variant="rect" width={20} height={20} />
                    </td>
                  )}
                  {columns.map((col, ci) => (
                    <td
                      key={`${String(col.key)}-${ci}`}
                      role="cell"
                      data-label={col.label}
                      className={cx(
                        styles.td, col.type === 'actions' && styles.tdActions,
                        isStickyRight(col) && styles.stickyRight, cardRole(col, ci),
                      )}
                    >
                      {i === 0 && ci === 0 && <span className={styles.srOnly} role="status">{loadingLabel}</span>}
                      {skeletonCell(col, i + ci)}
                    </td>
                  ))}
                </tr>
              ))
            ) : isEmpty ? (
              <tr>
                <td colSpan={colCount} className={styles.emptyCell}>
                  {/* "Sem resultados" é anunciado ao leitor de tela quando a busca/filtro muda */}
                  <div className={styles.emptyArea} role={noRecords ? undefined : 'status'}>
                    <EmptyState {...emptyState} />
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((row, i) => (
                <tr
                  key={i}
                  className={cx(
                    styles.tr, mediaIdx >= 0 && styles.trHasMedia, selection && styles.trHasSelect,
                    selection?.selected.includes(selection.getId(row)) && styles.trSelected,
                  )}
                  role="row"
                  aria-selected={selection ? selection.selected.includes(selection.getId(row)) : undefined}
                >
                  {selection && (
                    <td role="cell" className={cx(styles.td, styles.tdSelect, styles.cardSelect)}>
                      <Checkbox
                        aria-label={rowLabel(rowTitle(row))}
                        checked={selection.selected.includes(selection.getId(row))}
                        onChange={() => toggleRow(selection.getId(row))}
                      />
                    </td>
                  )}
                  {columns.map((col, ci) => (
                    <td
                      key={`${String(col.key)}-${ci}`}
                      role="cell"
                      data-label={col.label}
                      className={cx(
                        styles.td,
                        col.type === 'actions' && styles.tdActions,
                        isStickyRight(col) && styles.stickyRight,
                        cardRole(col, ci),
                      )}
                      style={{ textAlign: col.align ?? 'left' }}
                    >
                      {renderCell(col, row, rowTitle(row))}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {pagination && pagination.total > 0 && <TableFooter {...pagination} />}
    </Card>
  );
}

/** Placeholder de carregamento de uma célula, no formato do conteúdo que a coluna mostra. */
function skeletonCell<T>(col: TableColumn<T>, seed: number) {
  switch (col.type) {
    case 'avatar': return <Skeleton variant="circle" height={32} />;
    case 'image': return <Skeleton variant="rect" width={40} height={40} />;
    case 'badge': return <Skeleton variant="rect" width={72} height={24} radius="full" />;
    case 'toggle': return <Skeleton variant="rect" width={40} height={24} radius="full" />;
    case 'actions': return <Skeleton variant="rect" width={72} height={24} />;
    default: return <Skeleton width={['80%', '60%', '72%', '50%'][seed % 4]} />;
  }
}
