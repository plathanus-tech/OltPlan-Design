import type { Meta, StoryObj } from '@storybook/react';
import { House, TShirt } from '@phosphor-icons/react';
import { Breadcrumb } from './Breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = { name: 'Padrão',
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Produtos', href: '#' },
      { label: 'Camiseta' },
    ],
  },
};

export const WithIcon: Story = { name: 'Com ícone',
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Loja', href: '#' },
      { label: 'Camiseta Branca', icon: <TShirt size={16} /> },
    ],
  },
};

export const LongPath: Story = { name: 'Caminho longo',
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Loja', href: '#' },
      { label: 'Roupas', href: '#' },
      { label: 'Feminino', href: '#' },
      { label: 'Camiseta Branca', icon: <TShirt size={16} /> },
    ],
  },
};

export const TwoItems: Story = { name: 'Dois itens',
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Sobre' },
    ],
  },
};

export const OneItem: Story = { name: 'Um item',
  args: {
    items: [
      { label: 'Home', icon: <House size={16} /> },
    ],
  },
};
