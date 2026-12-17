import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from '../../../../index';
import { Moldura } from '../Moldura';
import type { Rotas } from '../tipos';
import { EstadoNotificacoes, Notificacoes } from './Notificacoes';

const meta: Meta = {
  id: 'oltplan-cliente-notificacoes',
  title: 'OltPlan/Cliente/Notificações',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

const tela = (nome: string, estado: EstadoNotificacoes, perfil: 'mei' | 'empregador' = 'mei'): Story => {
  const r: Rotas = { notificacoes: { ativo: 'inicio', render: (c) => <Notificacoes ctx={c} estado={estado} /> } };
  return { name: nome, render: () => <Moldura rotas={r} inicial="notificacoes" perfilPadrao={perfil} /> };
};

export const Lista: Story = tela('Notificações', 'padrao');
export const TodasLidas: Story = tela('Notificações · tudo lido', 'todasLidas');
export const Vazio: Story = tela('Notificações · vazio', 'vazio');
export const Carregando: Story = tela('Notificações · carregando', 'carregando');
export const Erro: Story = tela('Notificações · erro', 'erro');
export const Empregador: Story = tela('Notificações · empregador', 'padrao', 'empregador');
