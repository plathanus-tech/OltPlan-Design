import type { Meta, StoryObj } from '@storybook/react';
import { Package, Tray } from '@phosphor-icons/react';
import { EmptyState } from './EmptyState';
import { Button } from '../Button/Button';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Estado vazio de lista ou seção: explica por que não há dados e oferece o próximo passo.' } } },
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = { name: 'Padrão',
  args: {
    icon: <Tray size={40} />,
    title: 'Nenhum item ainda',
    description: 'Quando você criar o primeiro item, ele aparecerá aqui.',
    action: <Button>Criar item</Button>,
  },
};

/** `variant="no-records"`: o módulo ainda não tem cadastros. Ícone do módulo, título contextual e botão de criação. */
export const NoRecords: Story = { name: 'Sem cadastros',
  args: {
    variant: 'no-records',
    icon: <Package size={40} />,
    title: 'Nenhum equipamento cadastrado',
    description: 'Cadastre o primeiro equipamento para começar.',
    action: <Button>Cadastrar equipamento</Button>,
  },
};

/** `variant="no-results"`: busca ou filtros sem retorno. Ícone fixo (lupa), textos padrão e botão para limpar. */
export const NoResults: Story = { name: 'Nenhum resultado',
  args: {
    variant: 'no-results',
    onClearFilters: () => undefined,
  },
};

/** Versão compacta: para cartões pequenos e telas de celular, onde o estado vazio não deve dominar a página. */
export const Compact: Story = { name: 'Compacto',
  args: {
    compact: true,
    icon: <Tray size={32} />,
    title: 'Nenhum item ainda',
    description: 'Quando você criar o primeiro item, ele aparecerá aqui.',
    action: <Button size="sm">Criar item</Button>,
  },
};
