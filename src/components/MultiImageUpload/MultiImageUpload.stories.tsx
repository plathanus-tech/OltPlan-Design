import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';
import { MultiImageUpload, MultiImageUploadItem } from './MultiImageUpload';

const meta: Meta<typeof MultiImageUpload> = {
  title: 'Components/MultiImageUpload',
  component: MultiImageUpload,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ padding: 32, maxWidth: 560 }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Várias imagens (ou PDFs) sob um mesmo rótulo, em quadrados. **Clicar no quadrado troca** o arquivo e o **X exclui** (ou cancela o envio em andamento); no desktop, as duas ações têm tooltip. O último quadrado adiciona arquivos (seleção múltipla, arrastar e soltar). Com `maxFiles`, mostra o contador e o quadrado de adicionar some ao atingir o limite. Para um único arquivo, use `ImageUpload`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof MultiImageUpload>;

const svg = (fill: string) =>
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="${encodeURIComponent(fill)}"/><circle cx="32" cy="34" r="11" fill="%2394a3b8"/><path d="M0 96 36 54 60 78 78 60 96 80V96Z" fill="%2394a3b8"/></svg>`;
const seed: MultiImageUploadItem[] = [
  { id: '1', fileName: 'produto-frente.jpg', previewUrl: svg('#cbd5e1') },
  { id: '2', fileName: 'produto-lateral.jpg', previewUrl: svg('#e2e8f0') },
  { id: '3', fileName: 'produto-verso.jpg', previewUrl: svg('#d6d3d1') },
];

/** Controlado com estado local: adiciona, troca e remove, simulando o envio com progresso. */
function Live(props: Partial<React.ComponentProps<typeof MultiImageUpload>> & { initial?: MultiImageUploadItem[] }) {
  const { initial = seed, ...rest } = props;
  const [items, setItems] = useState<MultiImageUploadItem[]>(initial);
  const timers = useRef(new Map<string, number>());
  useEffect(() => () => timers.current.forEach((t) => window.clearInterval(t)), []);

  const upload = (id: string) => {
    window.clearInterval(timers.current.get(id));
    timers.current.set(id, window.setInterval(() => {
      setItems((list) => list.map((it) => {
        if (it.id !== id) return it;
        const progress = (it.progress ?? 0) + 10;
        if (progress >= 100) { window.clearInterval(timers.current.get(id)); return { ...it, progress: 100, uploadStatus: 'uploaded' }; }
        return { ...it, progress };
      }));
    }, 200));
  };
  const fromFile = (id: string, f: File): MultiImageUploadItem => ({
    id, fileName: f.name, previewUrl: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined, uploadStatus: 'uploading', progress: 0,
  });

  return (
    <MultiImageUpload
      label="Fotos do produto" {...rest}
      items={items}
      onAdd={(files) => files.forEach((f) => {
        const id = crypto.randomUUID();
        setItems((list) => [...list, fromFile(id, f)]);
        upload(id);
      })}
      onReplace={(id, f) => { setItems((list) => list.map((it) => (it.id === id ? fromFile(id, f) : it))); upload(id); }}
      onRemove={(id) => { window.clearInterval(timers.current.get(id)); setItems((list) => list.filter((it) => it.id !== id)); }}
    />
  );
}

/** Interativo: clique num quadrado para trocar, no X para excluir e em “Adicionar” para incluir mais. */
export const Default: Story = { name: 'Padrão (interativo)', render: () => <Live /> };

/** Campo vazio: só o quadrado de adicionar (aceita vários arquivos de uma vez). */
export const Empty: Story = { name: 'Vazio', render: () => <Live initial={[]} optional /> };

/** Limite de arquivos: contador “4 de 4” e o quadrado de adicionar some ao atingir o limite. */
export const MaxFiles: Story = {
  name: 'Com limite (cheio)',
  render: () => <Live maxFiles={4} initial={[...seed, { id: '4', fileName: 'produto-detalhe.jpg', previewUrl: svg('#cbd5e1') }]} />,
};

/** Estados de envio: em andamento (barra; o X cancela) e falha (borda e selo “Falha”; clique para trocar). */
export const UploadStates: Story = {
  name: 'Enviando e falha',
  args: {
    label: 'Fotos do produto',
    items: [
      seed[0],
      { id: 'u', fileName: 'produto-lateral.jpg', previewUrl: svg('#e2e8f0'), uploadStatus: 'uploading', progress: 45 },
      { id: 'f', fileName: 'produto-verso.jpg', previewUrl: svg('#d6d3d1'), uploadStatus: 'failed' },
    ],
    onAdd: () => undefined, onReplace: () => undefined, onRemove: () => undefined,
  },
};

/** Imagens e PDFs no mesmo campo: o PDF aparece com ícone no lugar da miniatura. */
export const ImagesAndPdf: Story = {
  name: 'Imagens e PDF',
  render: () => (
    <Live
      label="Comprovantes"
      accept="image/png,image/jpeg,application/pdf"
      helperText="JPG, PNG ou PDF"
      initial={[seed[0], { id: 'p', fileName: 'nota-fiscal.pdf' }]}
      labels={{ replace: 'Trocar arquivo', remove: 'Remover arquivo', invalidType: 'Envie JPG, PNG ou PDF' }}
    />
  ),
};

export const WithError: Story = {
  name: 'Com erro',
  args: {
    label: 'Fotos do produto', items: seed.slice(0, 1), error: 'Adicione pelo menos 2 fotos',
    onAdd: () => undefined, onReplace: () => undefined, onRemove: () => undefined,
  },
};

export const Disabled: Story = { name: 'Desabilitado',
  args: { label: 'Fotos do produto', items: seed, disabled: true, onAdd: () => undefined, onReplace: () => undefined, onRemove: () => undefined },
};
