import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './Progress';
import { Stack } from '../Stack/Stack';

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  argTypes: { status: { control: 'select', options: [undefined, 'neutral', 'success', 'warning', 'error'] } },
  parameters: { docs: { description: { component: 'Quanto de um total já foi usado ou feito. A situação (verde, âmbar, vermelho) sai do percentual e vem sempre com ícone e texto.' } } },
};
export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  name: 'Padrão',
  args: { label: 'Limite anual do MEI', value: 58900, max: 81000, valueText: 'R$ 58.900,00 de R$ 81.000,00' },
};

export const Situacoes: Story = {
  name: 'Três situações',
  render: () => (
    <Stack gap="lg">
      <Progress label="Limite anual do MEI" value={32400} max={81000} valueText="R$ 32.400,00 de R$ 81.000,00" />
      <Progress label="Limite anual do MEI" value={58900} max={81000} valueText="R$ 58.900,00 de R$ 81.000,00" />
      <Progress label="Limite anual do MEI" value={76500} max={81000} valueText="R$ 76.500,00 de R$ 81.000,00" />
    </Stack>
  ),
};

export const Neutro: Story = { name: 'Neutro', args: { label: 'Cadastro concluído', value: 3, max: 5, status: 'neutral', valueText: '3 de 5 etapas' } };
