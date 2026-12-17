import type { Meta, StoryObj } from '@storybook/react';
import { PasswordStrength } from './PasswordStrength';
import { Stack } from '../Stack/Stack';

const meta: Meta<typeof PasswordStrength> = {
  title: 'Components/PasswordStrength',
  component: PasswordStrength,
  tags: ['autodocs'],
  argTypes: { level: { control: 'inline-radio', options: [0, 1, 2, 3, 4] } },
  parameters: { docs: { description: { component: 'Mostra a força da senha logo abaixo do campo: quatro traços e o nível escrito. Fica ao lado do campo de senha, sem substituí-lo.' } } },
};
export default meta;
type Story = StoryObj<typeof PasswordStrength>;

export const Padrao: Story = { name: 'Padrão', args: { level: 2 } };
export const Niveis: Story = {
  name: 'Todos os níveis',
  render: () => (
    <Stack gap="lg">
      {([0, 1, 2, 3, 4] as const).map((n) => <PasswordStrength key={n} level={n} />)}
    </Stack>
  ),
};
