import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FloppyDisk, ArrowRight, ArrowLeft, Trash, Plus, X, DownloadSimple, MagnifyingGlass } from '@phosphor-icons/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'destructive', 'ghost', 'outline'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    children: { control: 'text' },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = { name: 'Padrão',
  args: { children: 'Botão', variant: 'primary', size: 'md' },
};

export const AllVariants: Story = { name: 'Todas as variantes',
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="outline">Outline</Button>
    </div>
  ),
};

export const Sizes: Story = { name: 'Tamanhos',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const WithIconLeft: Story = { name: 'Ícone à esquerda',
  args: { children: 'Salvar', variant: 'primary', iconLeft: <FloppyDisk size={16} /> },
};

export const WithIconRight: Story = { name: 'Ícone à direita',
  args: { children: 'Próximo', variant: 'primary', iconRight: <ArrowRight size={16} /> },
};

export const IconsShowcase: Story = { name: 'Vitrine de ícones',
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="primary" iconLeft={<FloppyDisk size={16} />}>Salvar</Button>
      <Button variant="primary" iconRight={<ArrowRight size={16} />}>Próximo</Button>
      <Button variant="secondary" iconLeft={<ArrowLeft size={16} />}>Voltar</Button>
      <Button variant="secondary" iconLeft={<DownloadSimple size={16} />}>Exportar</Button>
      <Button variant="ghost" iconLeft={<MagnifyingGlass size={16} />}>Buscar</Button>
      <Button variant="destructive" iconLeft={<Trash size={16} />}>Excluir</Button>
    </div>
  ),
};

export const IconOnly: Story = { name: 'Só ícone',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button iconOnly iconLeft={<Plus size={16} />} aria-label="Adicionar" variant="primary" size="sm" />
      <Button iconOnly iconLeft={<Plus size={18} />} aria-label="Adicionar" variant="primary" size="md" />
      <Button iconOnly iconLeft={<Plus size={20} />} aria-label="Adicionar" variant="primary" size="lg" />
      <Button iconOnly iconLeft={<X size={16} />} aria-label="Fechar" variant="ghost" size="sm" />
      <Button iconOnly iconLeft={<Trash size={16} />} aria-label="Excluir" variant="destructive" size="sm" />
    </div>
  ),
};

export const Disabled: Story = { name: 'Desabilitado',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Button variant="primary" disabled>Primary</Button>
        <Button variant="secondary" disabled>Secondary</Button>
        <Button variant="destructive" disabled>Destructive</Button>
        <Button variant="ghost" disabled>Ghost</Button>
        <Button variant="outline" disabled>Outline</Button>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Button variant="primary">Primary (ativo)</Button>
        <Button variant="secondary">Secondary (ativo)</Button>
        <Button variant="destructive">Destructive (ativo)</Button>
        <Button variant="ghost">Ghost (ativo)</Button>
        <Button variant="outline">Outline (ativo)</Button>
      </div>
    </div>
  ),
};

/** `loading`: spinner no lugar do conteúdo, **na mesma largura** do botão; ignora cliques e continua focável. */
export const Loading: Story = { name: 'Carregando',
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="primary" loading>Salvar alterações</Button>
      <Button variant="secondary" loading>Secondary</Button>
      <Button variant="destructive" loading>Excluir</Button>
      <Button variant="ghost" loading>Ghost</Button>
      <Button variant="outline" loading>Outline</Button>
      <Button size="sm" loading iconLeft={<FloppyDisk size={16} />}>Pequeno</Button>
      <Button iconOnly aria-label="Baixar" loading iconLeft={<DownloadSimple size={20} />} />
    </div>
  ),
};

/** Clique para ver: o botão mantém a largura enquanto carrega e volta ao normal depois. Pressione e segure para ver a escala 0.96. */
export const LoadingInteractive: Story = { name: 'Carregando (interativo)',
  render: () => {
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(0);
    return (
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <Button
          loading={loading} iconLeft={<FloppyDisk size={20} />}
          onClick={() => { setCount((c) => c + 1); setLoading(true); setTimeout(() => setLoading(false), 2000); }}
        >
          Salvar alterações
        </Button>
        <span style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>Cliques aceitos: {count}</span>
      </div>
    );
  },
};

/** md usa altura mínima de 44px: se o rótulo não couber (zoom, tradução longa, coluna estreita),
 *  ele quebra em mais linhas e o botão cresce, sem cortar o texto. sm tem altura fixa (36px). */
export const RotuloLongo: Story = {
  name: 'Rótulo longo (quebra de linha)',
  render: () => (
    <div style={{ maxWidth: 220 }}>
      <Button variant="secondary">Salvar alterações e continuar para a próxima etapa</Button>
    </div>
  ),
};
