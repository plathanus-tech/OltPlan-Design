import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { DotsThree, House, Receipt, Storefront, UsersThree } from '@phosphor-icons/react';
import { BottomNav } from './BottomNav';

const meta: Meta<typeof BottomNav> = {
  title: 'Components/BottomNav',
  component: BottomNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Navegação inferior do app, para celular. Até 5 destinos com ícone e texto; o último pode abrir o menu completo ("Mais").' } },
  },
};
export default meta;
type Story = StoryObj<typeof BottomNav>;

export const Padrao: Story = {
  name: 'Padrão',
  render: () => {
    const [atual, setAtual] = useState('inicio');
    const item = (id: string, label: string, icon: JSX.Element) => ({ id, label, icon, active: atual === id });
    return (
      <div style={{ minHeight: '240px' }}>
        <BottomNav
          onSelect={setAtual}
          items={[
            item('inicio', 'Início', <House size={24} />),
            item('orcamentos', 'Orçamentos', <Storefront size={24} />),
            item('notas', 'Notas', <Receipt size={24} />),
            item('pessoal', 'Pessoal', <UsersThree size={24} />),
            item('mais', 'Mais', <DotsThree size={24} weight="bold" />),
          ]}
        />
      </div>
    );
  },
};
