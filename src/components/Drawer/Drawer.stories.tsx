import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Eye, PencilSimple } from '@phosphor-icons/react';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { Input } from '../Input/Input';
import { Stack } from '../Stack/Stack';
import { Table } from '../Table/Table';
import { Textarea } from '../Textarea/Textarea';
import { Drawer } from './Drawer';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      // Painel modal fixo na tela: na página Docs cada exemplo abre no próprio iframe
      story: { inline: false, height: '560px' },
      description: {
        component:
          'Painel lateral modal para **ver ou editar um registro sem sair da listagem**. Entra pela direita no desktop (`size`: sm 400px, md 560px, lg 720px) e de baixo para cima no celular (≤ 640px). Cabeçalho e rodapé ficam fixos; só o conteúdo rola. Prende o foco, fecha com X, Esc ou clique fora e devolve o foco a quem abriu.\n\n' +
          '**Dialog × Drawer:** `Dialog` para confirmação e tarefa curta; `Drawer` para detalhes e formulários de um registro, mantendo a lista visível.\n\n' +
          '**Regras do Dialog também valem aqui:** nunca crie botão “Fechar” no rodapé (painel só de leitura não leva `actions`) e use rótulos específicos (Cancelar, Salvar…). Para não perder alterações, use `onBeforeClose` e confirme com um `Dialog`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Drawer>;

type Client = { name: string; email: string; city: string; status: 'active' | 'inactive' };
const clients: Client[] = [
  { name: 'Maria Silva', email: 'maria@empresa.com', city: 'São Paulo', status: 'active' },
  { name: 'João Souza', email: 'joao@empresa.com', city: 'Curitiba', status: 'active' },
  { name: 'Ana Lima', email: 'ana@empresa.com', city: 'Recife', status: 'inactive' },
];
const statusMap = {
  active: { label: 'Ativo', status: 'success' as const },
  inactive: { label: 'Inativo', status: 'error' as const },
};

/** Só leitura: sem `actions`, fecha pelo X, Esc ou clique fora. */
export const Details: Story = {
  name: 'Detalhes (só leitura)',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ver cliente</Button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Maria Silva" subtitle="Cliente desde março de 2024" size="sm">
          <Stack gap="md">
            <div><Badge status="success">Ativo</Badge></div>
            <dl style={{ margin: 0, display: 'grid', gap: 12 }}>
              {[['E-mail', 'maria@empresa.com'], ['Telefone', '(11) 98765-4321'], ['Cidade', 'São Paulo']].map(([k, v]) => (
                <div key={k}>
                  <dt style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-sm)' }}>{k}</dt>
                  <dd style={{ margin: 0, color: 'var(--color-text-primary)' }}>{v}</dd>
                </div>
              ))}
            </dl>
          </Stack>
        </Drawer>
      </>
    );
  },
};

/**
 * Caso principal: editar um registro a partir da tabela, sem sair da listagem. Se houver alterações e a pessoa tentar
 * fechar (X, Esc, clique fora ou Cancelar), `onBeforeClose` abre a confirmação de descarte.
 */
export const EditFromTable: Story = {
  name: 'Editar a partir da tabela',
  render: () => {
    const [data, setData] = useState(clients);
    const [editing, setEditing] = useState<Client | null>(null);
    const [form, setForm] = useState<Client | null>(null);
    const [confirm, setConfirm] = useState(false);
    const dirty = Boolean(editing && form && JSON.stringify(editing) !== JSON.stringify(form));
    const open = (c: Client) => { setEditing(c); setForm(c); };
    const close = () => { setEditing(null); setForm(null); setConfirm(false); };
    const save = () => {
      if (!editing || !form) return;
      setData((d) => d.map((c) => (c.email === editing.email ? form : c)));
      close();
    };

    return (
      <>
        <Table<Client>
          title="Clientes"
          rows={data}
          columns={[
            { key: 'name', label: 'Nome' },
            { key: 'email', label: 'E-mail' },
            { key: 'city', label: 'Cidade' },
            { key: 'status', label: 'Status', type: 'badge', statusMap },
            {
              key: 'name', label: 'Ações', type: 'actions',
              actionItems: [
                { label: 'Ver', icon: <Eye size={18} />, onClick: open },
                { label: 'Editar', icon: <PencilSimple size={18} />, onClick: open },
              ],
            },
          ]}
        />
        <Drawer
          open={Boolean(editing)}
          onClose={close}
          onBeforeClose={() => { if (dirty) { setConfirm(true); return false; } }}
          title="Editar cliente"
          subtitle={editing?.name}
          actions={
            <>
              <Button variant="outline" onClick={() => (dirty ? setConfirm(true) : close())}>Cancelar</Button>
              <Button onClick={save} disabled={!dirty}>Salvar</Button>
            </>
          }
        >
          {form && (
            <Stack gap="md">
              <Input label="Nome" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input label="E-mail" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Input label="Cidade" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <Textarea label="Observações" optional rows={4} />
            </Stack>
          )}
        </Drawer>
        <Dialog
          open={confirm}
          onClose={() => setConfirm(false)}
          title="Descartar alterações?"
          subtitle="As alterações feitas neste cliente não foram salvas."
          size="sm"
          actions={
            <>
              <Button variant="outline" onClick={() => setConfirm(false)}>Continuar editando</Button>
              <Button variant="destructive" onClick={close}>Descartar</Button>
            </>
          }
        />
      </>
    );
  },
};

/** Conteúdo longo: só o corpo rola; título e botões continuam visíveis. */
export const LongContent: Story = {
  name: 'Conteúdo longo',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Novo pedido</Button>
        <Drawer
          open={open} onClose={() => setOpen(false)} title="Novo pedido" size="lg"
          actions={<><Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button><Button onClick={() => setOpen(false)}>Criar pedido</Button></>}
        >
          <Stack gap="md">
            {Array.from({ length: 10 }, (_, i) => <Input key={i} label={`Campo ${i + 1}`} />)}
          </Stack>
        </Drawer>
      </>
    );
  },
};

/** `side="left"`: para navegação ou filtros que fazem mais sentido à esquerda. No celular continua de baixo para cima. */
export const Left: Story = {
  name: 'À esquerda',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>Abrir à esquerda</Button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Atalhos" side="left" size="sm">
          <p style={{ margin: 0 }}>Conteúdo do painel.</p>
        </Drawer>
      </>
    );
  },
};
