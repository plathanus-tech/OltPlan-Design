import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from '../../../../index';
import { Moldura } from '../Moldura';

const meta: Meta = {
  id: 'oltplan-cliente-navegacao',
  title: 'OltPlan/Cliente/Navegação',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

export const Pessoal: Story = { name: 'Equipe', render: () => <Moldura rotas={{}} inicial="pessoal" /> };
export const Mais: Story = { name: 'Mais', render: () => <Moldura rotas={{}} inicial="mais" /> };
export const MaisEmpregador: Story = { name: 'Mais · só empregador', render: () => <Moldura rotas={{}} inicial="mais" perfilPadrao="empregador" /> };
