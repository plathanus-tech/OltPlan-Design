import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from '../../../../index';
import { MolduraSite } from './MolduraSite';

const meta: Meta = {
  title: 'OltPlan/Site',
  id: 'oltplan-site',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
};
export default meta;
type Story = StoryObj;

export const SiteCompleto: Story = { name: 'Site completo (navegável)', render: () => <MolduraSite /> };
export const Inicio: Story = { name: 'Página inicial', render: () => <MolduraSite inicial="site-inicio" /> };
export const InicioProposta: Story = { name: 'Página inicial · V2 (proposta)', render: () => <MolduraSite inicial="site-inicio" versao="v2" /> };
export const Planos: Story = { name: 'Planos · mensal', render: () => <MolduraSite inicial="site-planos" /> };
export const PlanosAnual: Story = { name: 'Planos · anual', render: () => <MolduraSite inicial="site-planos" ciclo="anual" /> };
export const PerguntasFrequentes: Story = { name: 'Perguntas frequentes', render: () => <MolduraSite inicial="site-faq" /> };
export const Termos: Story = { name: 'Termos de uso', render: () => <MolduraSite inicial="site-termos" /> };
export const Privacidade: Story = { name: 'Política de privacidade', render: () => <MolduraSite inicial="site-privacidade" /> };
