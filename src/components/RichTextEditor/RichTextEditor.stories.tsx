import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RichTextEditor, RichTextView } from './RichTextEditor';

const EXEMPLO = '<h2>1. Aceitação dos termos</h2><p>Ao usar o aplicativo, você concorda com estes <strong>Termos de Uso</strong>. Leia com atenção antes de continuar.</p><h3>1.1 Quem pode usar</h3><ul><li><p>Pessoas maiores de 18 anos;</p></li><li><p>Empresas com CNPJ ativo.</p></li></ul><p>Dúvidas? Escreva para <a href="mailto:suporte@exemplo.com">suporte@exemplo.com</a>.</p>';

const meta: Meta<typeof RichTextEditor> = {
  title: 'Components/RichTextEditor',
  component: RichTextEditor,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Editor de texto rico simples para textos institucionais (termos, políticas). Negrito, itálico, título (H2), subtítulo (H3), listas, links, desfazer e refazer; "Visualizar" mostra o resultado. Guarda HTML: salve o que `onChange` devolve e a formatação volta igual. Use `RichTextView` para mostrar o texto no app.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof RichTextEditor>;

function Live(props: Partial<React.ComponentProps<typeof RichTextEditor>>) {
  const [html, setHtml] = useState(props.value ?? EXEMPLO);
  return <RichTextEditor label="Termos de uso" {...props} value={html} onChange={setHtml} />;
}

export const Padrao: Story = { name: 'Padrão (interativo)', render: () => <Live /> };
export const Vazio: Story = { name: 'Vazio', render: () => <Live value="" helperText="Use títulos para separar as seções do documento" /> };
export const Visualizar: Story = { name: 'Visualizando', render: () => <Live defaultPreview /> };
export const ComErro: Story = { name: 'Com erro', render: () => <Live value="" error="Escreva o texto dos termos." /> };
export const Desabilitado: Story = { name: 'Desabilitado', render: () => <Live disabled /> };
export const Compacto: Story = { name: 'Tamanho md', render: () => <Live size="md" /> };
/** O mesmo HTML mostrado fora do editor, como no app. */
export const Leitura: Story = { name: 'RichTextView (leitura no app)', render: () => <RichTextView html={EXEMPLO} /> };
