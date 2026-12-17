import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ChoiceCardGroup } from './ChoiceCard';

const meta: Meta<typeof ChoiceCardGroup> = {
  title: 'Components/ChoiceCard',
  component: ChoiceCardGroup,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Escolha de uma opção entre cartões grandes (perfil, plano). Grupo de rádio com o cartão inteiro clicável.' } } },
};
export default meta;
type Story = StoryObj<typeof ChoiceCardGroup>;

export const Padrao: Story = {
  name: 'Padrão',
  render: () => {
    const [v, setV] = useState('mei');
    return (
      <ChoiceCardGroup
        name="perfil" label="O que você quer cadastrar?" value={v} onChange={setV}
        options={[
          { value: 'mei', title: 'MEI', description: 'Microempreendedor individual' },
          { value: 'emp', title: 'Empregador doméstico', description: 'Tenho funcionário em casa' },
        ]}
      />
    );
  },
};
export const ComErro: Story = {
  name: 'Com erro',
  render: () => (
    <ChoiceCardGroup
      name="perfil2" label="O que você quer cadastrar?" error="Escolha uma opção para continuar."
      options={[{ value: 'mei', title: 'MEI' }, { value: 'emp', title: 'Empregador doméstico' }]}
    />
  ),
};
