import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { PencilSimple, Trash, Eye, DotsThree, MagnifyingGlass, DownloadSimple, Plus, Wrench } from '@phosphor-icons/react';
import { Table } from './Table';
import { Button } from '../Button/Button';
import { Dropdown } from '../Dropdown/Dropdown';
import { Input } from '../Input/Input';
import { MultiSelect } from '../MultiSelect/MultiSelect';
import { DatePicker } from '../DatePicker/DatePicker';
import { Tooltip } from '../Tooltip/Tooltip';

type Product = {
  avatar:   string;
  name:     string;
  category: string;
  price:    string;
  stock:    string;
  status:   string;
  active:   boolean;
  link:     string;
};

const rows: Product[] = [
  { avatar: '', name: 'Produto Alpha',   category: 'Eletrônicos', price: 'R$ 299,00',   stock: '42',  status: 'active',   active: true,  link: 'Ver detalhes' },
  { avatar: '', name: 'Produto Beta',    category: 'Vestuário',   price: 'R$ 89,90',    stock: '7',   status: 'warning',  active: false, link: 'Ver detalhes' },
  { avatar: '', name: 'Produto Gamma',   category: 'Alimentos',   price: 'R$ 12,50',    stock: '150', status: 'active',   active: true,  link: 'Ver detalhes' },
  { avatar: '', name: 'Produto Delta',   category: 'Livros',      price: 'R$ 49,00',    stock: '0',   status: 'inactive', active: false, link: 'Ver detalhes' },
  { avatar: '', name: 'Produto Epsilon', category: 'Eletrônicos', price: 'R$ 1.299,00', stock: '5',   status: 'active',   active: true,  link: 'Ver detalhes' },
];

const statusMap = {
  active:   { label: 'Ativo',    status: 'success' as const },
  inactive: { label: 'Inativo',  status: 'error'   as const },
  warning:  { label: 'Pendente', status: 'warning' as const },
};

const meta: Meta<typeof Table<Product>> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  // Largura total do canvas (o layout global 'centered' encolhe a tabela ao mínimo)
  decorators: [(S) => <div style={{ width: '100%' }}><S /></div>],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Tabela de dados configurada por colunas (`type`: text, link, badge, avatar, toggle, actions). Renderiza dentro de um `Card`. Linhas alternam em escala de cinza: a primeira fica cinza (separando-se do cabeçalho) e a seguinte usa a cor da tabela. **A coluna de ações (`type: actions`) é sempre a última e fica fixa à direita; só as demais colunas rolam na horizontal.** Colunas de ações com `render` próprio usam `sticky: "right"`. Para paginar, use a prop `pagination` (rodapé dentro da tabela, com "Mostrando X–Y de Z" e `Pagination`); busca e filtros vão em `toolbar` e ações do cabeçalho em `actions`. Sem linhas, exibe um `EmptyState` (personalize com `empty`).',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Table<Product>>;

export const Default: Story = { name: 'Padrão',
  render: () => {
    const [data, setData] = useState(rows);

    const columns = [
      { key: 'avatar' as const, label: 'Foto', type: 'avatar' as const, nameKey: 'name' as const, width: 60 },
      { key: 'name' as const, label: 'Produto' },
      { key: 'category' as const, label: 'Categoria' },
      { key: 'price' as const, label: 'Preço' },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
      {
        key: 'active' as const,
        label: 'Ativo',
        type: 'toggle' as const,
        width: 80,
        onToggle: (row: Product, value: boolean) =>
          setData(d => d.map(r => r.name === row.name ? { ...r, active: value } : r)),
      },
      {
        key: 'name' as const,
        label: 'Ações',
        type: 'actions' as const,
        width: 120,
        actionItems: [
          { icon: <Eye size={16} />,    label: 'Visualizar', onClick: (r: Product) => alert(`Ver: ${r.name}`) },
          { icon: <PencilSimple size={16} />, label: 'Editar',     onClick: (r: Product) => alert(`Editar: ${r.name}`) },
          { icon: <Trash size={16} />, label: 'Excluir',    onClick: (r: Product) => alert(`Excluir: ${r.name}`), danger: true },
        ],
      },
    ];

    return <Table title="Produtos" subtitle={`Mostrando ${data.length} produtos`} columns={columns} rows={data} />;
  },
};

export const Sortable: Story = { name: 'Ordenável',
  render: () => {
    const [data, setData] = useState(rows);
    const [sortKey, setSortKey] = useState<keyof Product | undefined>();
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

    const handleSort = (key: keyof Product) => {
      const dir = sortKey === key && sortDir === 'asc' ? 'desc' : 'asc';
      setSortKey(key); setSortDir(dir);
      setData(d => [...d].sort((a, b) =>
        dir === 'asc'
          ? String(a[key]).localeCompare(String(b[key]))
          : String(b[key]).localeCompare(String(a[key]))
      ));
    };

    const columns = [
      { key: 'name' as const, label: 'Produto', sortable: true },
      { key: 'category' as const, label: 'Categoria', sortable: true },
      { key: 'price' as const, label: 'Preço', sortable: true },
      { key: 'stock' as const, label: 'Estoque', sortable: true, align: 'right' as const },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
    ];

    return (
      <Table
        title="Produtos" subtitle="Clique no cabeçalho para ordenar"
        columns={columns} rows={data} onSort={handleSort} sortKey={sortKey} sortDir={sortDir}
      />
    );
  },
};

export const WithLinks: Story = { name: 'Com links',
  render: () => {
    const columns = [
      { key: 'name' as const, label: 'Produto' },
      { key: 'category' as const, label: 'Categoria' },
      { key: 'link' as const, label: 'Link', type: 'link' as const, onLinkClick: (r: Product) => alert(`Abrir: ${r.name}`) },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
      {
        key: 'name' as const, label: 'Ações', type: 'actions' as const, width: 80,
        actionItems: [{ icon: <DotsThree size={16} />, label: 'Mais opções', onClick: (r: Product) => alert(r.name) }],
      },
    ];
    return <Table title="Produtos" columns={columns} rows={rows} />;
  },
};

export const StickyActions: Story = {
  name: 'Ações fixas com rolagem',
  parameters: {
    docs: {
      description: {
        story:
          '**Regra:** a coluna `actions` fica sempre fixa à direita e só as demais colunas rolam na horizontal. O componente move a coluna de ações para o fim automaticamente, mesmo que ela venha antes no array `columns`. Use uma única coluna `actions` por tabela.',
      },
    },
  },
  render: () => {
    const columns = [
      {
        key: 'name' as const, label: 'Ações', type: 'actions' as const, width: 120,
        actionItems: [
          { icon: <Eye size={16} />,    label: 'Visualizar', onClick: (r: Product) => alert(`Ver: ${r.name}`) },
          { icon: <PencilSimple size={16} />, label: 'Editar',     onClick: (r: Product) => alert(`Editar: ${r.name}`) },
          { icon: <Trash size={16} />, label: 'Excluir',    onClick: (r: Product) => alert(`Excluir: ${r.name}`), danger: true },
        ],
      },
      { key: 'avatar' as const, label: 'Foto', type: 'avatar' as const, nameKey: 'name' as const, width: 60 },
      { key: 'name' as const, label: 'Produto', width: 200 },
      { key: 'category' as const, label: 'Categoria', width: 180 },
      { key: 'price' as const, label: 'Preço', width: 160 },
      { key: 'stock' as const, label: 'Estoque', align: 'right' as const, width: 140 },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap, width: 160 },
      { key: 'link' as const, label: 'Link', type: 'link' as const, width: 160 },
    ];
    return (
      <div style={{ maxWidth: 640 }}>
        <Table title="Produtos" subtitle="Role na horizontal: as ações continuam visíveis" columns={columns} rows={rows} mobileLayout="scroll" />
      </div>
    );
  },
};

/** `loading`: linhas de esqueleto no formato de cada coluna (foto, texto, badge, toggle, ações), em vez de um spinner. A tabela não muda de tamanho quando os dados chegam. `loadingRows` define quantas (use o tamanho da página). */
export const Loading: Story = { name: 'Carregando',
  render: () => (
    <Table<Product>
      title="Produtos" loading loadingRows={5} rows={[]}
      columns={[
        { key: 'avatar', label: 'Foto', type: 'avatar', nameKey: 'name', width: 60 },
        { key: 'name', label: 'Produto' },
        { key: 'category', label: 'Categoria' },
        { key: 'price', label: 'Preço' },
        { key: 'status', label: 'Status', type: 'badge', statusMap },
        { key: 'active', label: 'Ativo', type: 'toggle', width: 80 },
        { key: 'name', label: 'Ações', type: 'actions', actionItems: [] },
      ]}
    />
  ),
};

/** Exportar: só ícone, com Tooltip do DS e nome acessível (regra das ações da tabela). */
const exportButton = (
  <Tooltip content="Exportar">
    <Button variant="outline" iconOnly iconLeft={<DownloadSimple size={20} />} aria-label="Exportar" />
  </Tooltip>
);

/* ── Estados vazios ────────────────────────────────────────────────────────
   Padrão: a tabela mantém título, busca, filtros e cabeçalho; só a área das linhas vira EmptyState. */

type Equipment = { name: string; code: string; place: string; status: string };
const equipment: Equipment[] = [
  { name: 'Compressor de ar',  code: 'PAT-0012', place: 'Galpão A',     status: 'active' },
  { name: 'Empilhadeira',      code: 'PAT-0031', place: 'Doca 2',       status: 'warning' },
  { name: 'Gerador a diesel',  code: 'PAT-0047', place: 'Casa de força', status: 'active' },
];
const equipmentColumns = [
  { key: 'name' as const, label: 'Equipamento', sortable: true },
  { key: 'code' as const, label: 'Patrimônio' },
  { key: 'place' as const, label: 'Local' },
  { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
  {
    key: 'name' as const, label: 'Ações', type: 'actions' as const,
    actionItems: [
      { icon: <PencilSimple size={16} />, label: 'Editar', onClick: () => {} },
      { icon: <Trash size={16} />, label: 'Excluir', onClick: () => {}, danger: true },
    ],
  },
];

function EquipmentTable({ data, initialQuery = '', withRecords }: { data: Equipment[]; initialQuery?: string; withRecords: boolean }) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState('todos');
  const rowsShown = data.filter(r =>
    r.name.toLowerCase().includes(query.toLowerCase()) && (status === 'todos' || r.status === status));
  const newButton = <Button iconLeft={<Plus size={20} />}>Novo equipamento</Button>;
  return (
    <Table
      title="Equipamentos"
      columns={equipmentColumns}
      rows={rowsShown}
      actions={withRecords ? <>{exportButton}{newButton}</> : undefined}
      emptyVariant={withRecords ? 'no-results' : 'no-records'}
      empty={withRecords ? undefined : {
        icon: <Wrench size={40} />,
        title: 'Nenhum equipamento cadastrado',
        description: 'Cadastre o primeiro equipamento para acompanhar local, patrimônio e status por aqui.',
        action: newButton,
      }}
      onClearFilters={() => { setQuery(''); setStatus('todos'); }}
      search={(
        <Input
          type="search" aria-label="Buscar equipamento" placeholder="Buscar equipamento"
          iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)}
        />
      )}
      filters={[{
        id: 'status', label: 'Status',
        control: (labelProps) => (
          <Dropdown
            {...labelProps} value={status} onChange={setStatus}
            options={[
              { label: 'Todos os status', value: 'todos' },
              { label: 'Ativo', value: 'active' },
              { label: 'Em manutenção', value: 'warning' },
              { label: 'Inativo', value: 'inactive' },
            ]}
          />
        ),
      }]}
    />
  );
}

/**
 * **Sem cadastros** (`emptyVariant="no-records"`): o módulo ainda não tem registros.
 * Mantém título, busca, filtros e cabeçalho; a área das linhas mostra o ícone do módulo, um título contextual,
 * a orientação do próximo passo e o botão de criação. Busca e filtros ficam **desabilitados** (não há o que
 * buscar) e a ordenação do cabeçalho é desativada. O botão de criação aparece só no estado vazio, sem duplicar
 * no cabeçalho do card.
 */
export const EmptyNoRecords: Story = {
  name: 'Vazio: sem cadastros',
  render: () => <EquipmentTable data={[]} withRecords={false} />,
};

/**
 * **Nenhum resultado** (`emptyVariant="no-results"`, padrão): a busca ou os filtros não retornaram registros.
 * Ícone fixo (lupa), igual em todos os módulos; textos padrão sobrescrevíveis por `empty`/`emptyLabels`; com
 * `onClearFilters`, mostra "Limpar busca e filtros". Busca e filtros continuam ativos. A mensagem é anunciada
 * ao leitor de tela (`role="status"`).
 */
export const EmptyNoResults: Story = {
  name: 'Vazio: nenhum resultado',
  render: () => <EquipmentTable data={equipment} initialQuery="bomba" withRecords />,
};

/* ── Coluna de fotos ─────────────────────────────────────────────────────── */

/** Foto de exemplo (SVG inline). Em produto, use URLs do seu domínio. */
const photo = (bg: string, fg: string) =>
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="${encodeURIComponent(bg)}"/><circle cx="28" cy="28" r="9" fill="${encodeURIComponent(fg)}"/><path d="M0 80 30 44 50 64 62 52 80 70V80Z" fill="${encodeURIComponent(fg)}"/></svg>`;

type Item = { photos: string[]; name: string; code: string; place: string; status: string };
const items: Item[] = [
  { photos: [photo('#cbd5e1', '#64748b')],                                                   name: 'Compressor de ar', code: 'PAT-0012', place: 'Galpão A',      status: 'active' },
  { photos: [photo('#d1fae5', '#059669'), photo('#e0e7ff', '#4f46e5'), photo('#fef3c7', '#d97706')], name: 'Empilhadeira',     code: 'PAT-0031', place: 'Doca 2',        status: 'warning' },
  { photos: [],                                                                                name: 'Gerador a diesel', code: 'PAT-0047', place: 'Casa de força', status: 'active' },
  { photos: [photo('#fee2e2', '#dc2626'), photo('#e2e8f0', '#475569')],                       name: 'Bomba d’água',     code: 'PAT-0058', place: 'Reservatório',  status: 'inactive' },
  { photos: [photo('#e0f2fe', '#0284c7'), photo('#fae8ff', '#a21caf'), photo('#ecfccb', '#65a30d'), photo('#ffedd5', '#ea580c'), photo('#f1f5f9', '#334155')], name: 'Ponte rolante', code: 'PAT-0063', place: 'Galpão B', status: 'active' },
];

/**
 * **Coluna de fotos** (`type: 'image'`): miniaturas quadradas empilhadas (até 3; as demais viram “+N”)
 * (lido como “mais N fotos”); sem foto, um ícone neutro (“Sem foto”). O texto alternativo junta `label` e o
 * valor de `nameKey` (“Foto: Compressor de ar”). Para pessoas, use `type: 'avatar'` (círculo com iniciais).
 * As ações da linha usam a Tooltip do DS: passe o mouse (desktop) ou foque com Tab.
 */
export const PhotoColumn: StoryObj<typeof Table<Item>> = {
  name: 'Coluna de fotos',
  render: () => (
    <Table<Item>
      title="Equipamentos"
      columns={[
        { key: 'photos', label: 'Fotos', type: 'image', nameKey: 'name', width: 112 },
        { key: 'name', label: 'Equipamento' },
        { key: 'code', label: 'Patrimônio' },
        { key: 'place', label: 'Local' },
        { key: 'status', label: 'Status', type: 'badge', statusMap },
        {
          key: 'name', label: 'Ações', type: 'actions',
          actionItems: [
            { icon: <Eye size={20} />, label: 'Ver fotos', onClick: () => {} },
            { icon: <PencilSimple size={20} />, label: 'Editar', onClick: () => {} },
            { icon: <Trash size={20} />, label: 'Excluir', onClick: () => {}, danger: true },
          ],
        },
      ]}
      rows={items}
    />
  ),
};

/**
 * **Versão mobile** (`mobileLayout="cards"`, padrão): com até 640px de largura (da própria tabela), cada linha vira
 * um card — foto e título no topo, demais colunas como “rótulo: valor” e ações no rodapé do card. Busca, filtros,
 * ações e paginação continuam iguais. Aqui a tabela está numa área de 375px (largura de celular) para ver no desktop.
 * Use `card: 'hidden'` em colunas secundárias e `card: 'title'` para escolher o título; `mobileLayout="scroll"`
 * mantém a rolagem horizontal.
 */
export const Mobile: StoryObj<typeof Table<Item>> = {
  name: 'Mobile (cards)',
  decorators: [(S) => <div style={{ width: 375, maxWidth: '100%', margin: '0 auto' }}><S /></div>],
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('todos');
    const [page, setPage] = useState(1);
    const shown = items.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) && (status === 'todos' || r.status === status));
    return (
      <Table<Item>
        title="Equipamentos"
        columns={[
          { key: 'photos', label: 'Fotos', type: 'image', nameKey: 'name', width: 112 },
          { key: 'name', label: 'Equipamento' },
          { key: 'code', label: 'Patrimônio' },
          { key: 'place', label: 'Local' },
          { key: 'status', label: 'Status', type: 'badge', statusMap },
          {
            key: 'name', label: 'Ações', type: 'actions',
            actionItems: [
              { icon: <Eye size={20} />, label: 'Ver fotos', onClick: () => {} },
              { icon: <PencilSimple size={20} />, label: 'Editar', onClick: () => {} },
              { icon: <Trash size={20} />, label: 'Excluir', onClick: () => {}, danger: true },
            ],
          },
        ]}
        rows={shown}
        onClearFilters={() => { setQuery(''); setStatus('todos'); }}
        actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo</Button></>}
        search={(
          <Input
            type="search" aria-label="Buscar equipamento" placeholder="Buscar"
            iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)}
          />
        )}
        filters={[{
          id: 'status', label: 'Status',
          control: (labelProps) => (
            <Dropdown
              {...labelProps} value={status} onChange={setStatus}
              options={[
                { label: 'Todos os status', value: 'todos' },
                { label: 'Ativo', value: 'active' },
                { label: 'Pendente', value: 'warning' },
                { label: 'Inativo', value: 'inactive' },
              ]}
            />
          ),
        }]}
        pagination={{ page, pageSize: 5, total: 23, onPageChange: setPage }}
        selection={{ selected, onChange: setSelected, getId: (r) => r.code }}
      />
    );
  },
};

/**
 * **Mobile com vários filtros**: busca na 1ª linha; o botão “Filtros” divide a 2ª linha com exportar e o botão
 * principal e **mantém o texto** quando cabe. Se não couber (mais ações ou rótulos longos), vira só ícone (44px),
 * com o texto disponível para leitor de tela.
 */
export const MobileGroupedFilters: StoryObj<typeof Table<Item>> = {
  name: 'Mobile com vários filtros',
  decorators: [(S) => <div style={{ width: 375, maxWidth: '100%', margin: '0 auto' }}><S /></div>],
  render: () => {
    const [status, setStatus] = useState('todos');
    const [place, setPlace] = useState('todos');
    const shown = items.filter(r => (status === 'todos' || r.status === status) && (place === 'todos' || r.place === place));
    return (
      <Table<Item>
        title="Equipamentos"
        columns={[
          { key: 'photos', label: 'Fotos', type: 'image', nameKey: 'name' },
          { key: 'name', label: 'Equipamento' },
          { key: 'place', label: 'Local' },
          { key: 'status', label: 'Status', type: 'badge', statusMap },
        ]}
        rows={shown}
        activeFilters={(status !== 'todos' ? 1 : 0) + (place !== 'todos' ? 1 : 0)}
        onClearFilters={() => { setStatus('todos'); setPlace('todos'); }}
        actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo</Button></>}
        search={<Input type="search" aria-label="Buscar equipamento" placeholder="Buscar" iconLeft={<MagnifyingGlass size={20} />} />}
        filters={[
          {
            id: 'status', label: 'Status',
            control: (labelProps) => (
              <Dropdown {...labelProps} value={status} onChange={setStatus} options={[
                { label: 'Todos os status', value: 'todos' }, { label: 'Ativo', value: 'active' },
                { label: 'Pendente', value: 'warning' }, { label: 'Inativo', value: 'inactive' },
              ]} />
            ),
          },
          {
            id: 'place', label: 'Local',
            control: (labelProps) => (
              <Dropdown {...labelProps} value={place} onChange={setPlace} options={[
                { label: 'Todos os locais', value: 'todos' },
                ...[...new Set(items.map(i => i.place))].map(pl => ({ label: pl, value: pl })),
              ]} />
            ),
          },
        ]}
      />
    );
  },
};

/** Paginação no rodapé da tabela (`pagination`): `rows` recebe só a página atual. O intervalo é anunciado (`aria-live`). */
export const WithPagination: Story = {
  name: 'Com paginação',
  render: () => {
    const all = Array.from({ length: 23 }, (_, i) => ({ ...rows[i % rows.length], name: `Produto ${i + 1}` }));
    const [page, setPage] = useState(1);
    const pageSize = 5;
    const columns = [
      { key: 'name' as const, label: 'Produto' },
      { key: 'category' as const, label: 'Categoria' },
      { key: 'price' as const, label: 'Preço' },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
    ];
    return (
      <Table
        title="Produtos"
        columns={columns}
        rows={all.slice((page - 1) * pageSize, page * pageSize)}
        pagination={{ page, pageSize, total: all.length, onPageChange: setPage }}
      />
    );
  },
};

/**
 * Busca, **um filtro** e ações **na mesma linha**: com um filtro só, ele aparece direto na linha (`filters` com
 * um item). As ações ficam à direita; **Exportar é só ícone** (`iconOnly` + Tooltip + `aria-label`).
 */
export const WithToolbar: Story = {
  name: 'Com busca, um filtro e ações',
  render: () => {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('todos');
    const filtered = rows.filter(r =>
      r.name.toLowerCase().includes(query.toLowerCase()) && (status === 'todos' || r.status === status));
    const columns = [
      { key: 'name' as const, label: 'Produto' },
      { key: 'category' as const, label: 'Categoria' },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
    ];
    return (
      <Table
        title="Produtos"
        columns={columns}
        rows={filtered}
        onClearFilters={() => { setQuery(''); setStatus('todos'); }}
        actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo produto</Button></>}
        search={(
          <Input
            type="search" aria-label="Buscar produto" placeholder="Buscar produto"
            iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)}
          />
        )}
        filters={[{
          id: 'status', label: 'Status',
          control: (labelProps) => (
            <Dropdown
              {...labelProps} value={status} onChange={setStatus}
              options={[
                { label: 'Todos os status', value: 'todos' },
                { label: 'Ativo', value: 'active' },
                { label: 'Pendente', value: 'warning' },
                { label: 'Inativo', value: 'inactive' },
              ]}
            />
          ),
        }]}
      />
    );
  },
};

/**
 * **Dois ou mais filtros**: ficam agrupados no botão “Filtros” (ícone `FadersHorizontal`), que abre um painel com
 * todos eles (cada um com rótulo visível) e “Limpar filtros”. O botão mostra quantos estão aplicados
 * (`activeFilters`). Busca e ações continuam na mesma linha.
 */
export const WithGroupedFilters: Story = {
  name: 'Com vários filtros (agrupados)',
  render: () => {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('todos');
    const [categories, setCategories] = useState<string[]>([]);
    const [period, setPeriod] = useState({ start: '', end: '' });
    const filtered = rows.filter(r =>
      r.name.toLowerCase().includes(query.toLowerCase())
      && (status === 'todos' || r.status === status)
      && (categories.length === 0 || categories.includes(r.category)));
    const active = (status !== 'todos' ? 1 : 0) + (categories.length ? 1 : 0) + (period.start ? 1 : 0);
    const clear = () => { setQuery(''); setStatus('todos'); setCategories([]); setPeriod({ start: '', end: '' }); };
    const columns = [
      { key: 'name' as const, label: 'Produto' },
      { key: 'category' as const, label: 'Categoria' },
      { key: 'price' as const, label: 'Preço' },
      { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
    ];
    const categoryOptions = [...new Set(rows.map(r => r.category))].map(c => ({ label: c, value: c }));
    return (
      <Table
        title="Produtos"
        columns={columns}
        rows={filtered}
        onClearFilters={clear}
        activeFilters={active}
        actions={<>{exportButton}<Button iconLeft={<Plus size={20} />}>Novo produto</Button></>}
        search={(
          <Input
            type="search" aria-label="Buscar produto" placeholder="Buscar produto"
            iconLeft={<MagnifyingGlass size={20} />} value={query} onChange={e => setQuery(e.target.value)}
          />
        )}
        filters={[
          {
            id: 'status', label: 'Status',
            control: (labelProps) => (
              <Dropdown
                {...labelProps} value={status} onChange={setStatus}
                options={[
                  { label: 'Todos os status', value: 'todos' },
                  { label: 'Ativo', value: 'active' },
                  { label: 'Pendente', value: 'warning' },
                  { label: 'Inativo', value: 'inactive' },
                ]}
              />
            ),
          },
          {
            id: 'category', label: 'Categoria',
            control: (labelProps) => (
              <MultiSelect {...labelProps} options={categoryOptions} value={categories} onChange={setCategories} placeholder="Todas as categorias" />
            ),
          },
          {
            id: 'period', label: 'Período de cadastro',
            control: (labelProps) => <DatePicker {...labelProps} mode="range" value={period} onChange={setPeriod} />,
          },
        ]}
      />
    );
  },
};

/**
 * **Seleção de linhas** (`selection`): a própria tabela coloca o checkbox — no desktop, coluna à esquerda com
 * “selecionar todos” no cabeçalho (com estado intermediário); no celular (cards), na linha do título do card, com a
 * barra “Selecionar todos” no topo. Linhas selecionadas ganham o fundo da marca. O estado fica no pai.
 */
export const Selection: Story = {
  name: 'Seleção de linhas',
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    return (
      <Table
        title="Produtos"
        subtitle={`${selected.length} selecionado(s)`}
        columns={[
          { key: 'name' as const, label: 'Produto' },
          { key: 'category' as const, label: 'Categoria' },
          { key: 'price' as const, label: 'Preço' },
          { key: 'stock' as const, label: 'Estoque', align: 'right' as const },
          { key: 'status' as const, label: 'Status', type: 'badge' as const, statusMap },
          {
            key: 'name' as const, label: 'Ações', type: 'actions' as const,
            actionItems: [
              { icon: <PencilSimple size={20} />, label: 'Editar', onClick: () => {} },
              { icon: <Trash size={20} />, label: 'Excluir', onClick: () => {}, danger: true },
            ],
          },
        ]}
        rows={rows}
        selection={{ selected, onChange: setSelected, getId: (r) => r.name }}
      />
    );
  },
};
