import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Campo multilinha. Compõe `FormField` (label, ajuda e erro acessíveis).' } } },
};
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = { name: 'Padrão', args: { label: 'Mensagem', placeholder: 'Escreva aqui…' } };
export const WithHelper: Story = { name: 'Com ajuda', args: { label: 'Descrição', helperText: 'Máximo de 500 caracteres.' } };
export const WithError: Story = { name: 'Com erro', args: { label: 'Comentário', error: 'Este campo é obrigatório.', required: true } };
export const Disabled: Story = { name: 'Desabilitado', args: { label: 'Notas', defaultValue: 'Texto do campo', disabled: true } };
export const Optional: Story = { name: 'Opcional', args: { label: 'Observações', optional: true, helperText: 'Informações adicionais para a entrega.' } };
