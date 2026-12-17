import type { Meta, StoryObj } from '@storybook/react';
import { PrototypeNav } from './PrototypeNav';
import { exampleConfig } from './example.config';

const meta: Meta<typeof PrototypeNav> = {
  title: 'Protótipo · Validação/Navegador de Protótipo',
  id: 'prototipo-navegador',   // endereço limpo para mandar ao cliente
  component: PrototypeNav,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          '**Não faz parte do produto.** Ferramenta para o cliente percorrer e validar o sistema antes do desenvolvimento. ' +
          'Abra em tela cheia: botão "Abrir em nova aba" do Storybook (canto superior direito) ou o link copiado pelo próprio navegador.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof PrototypeNav>;

export const Navegador: Story = { name: 'Navegador (exemplo: jornada de Acesso)', args: { config: exampleConfig } };
