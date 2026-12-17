import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';
import { ImageUpload } from './ImageUpload';

const meta: Meta<typeof ImageUpload> = {
  title: 'Components/ImageUpload',
  component: ImageUpload,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Upload de uma imagem, compacto. Vazio: área clicável (aceita arrastar e soltar) com ícone, “Adicionar foto” e o formato aceito. Com o arquivo: cartão com miniatura, nome, “Tamanho: 2,4 MB · status” e ações em ícone. Em envio (`uploadStatus="uploading"`): barra de progresso com porcentagem e X para cancelar; enviado: lixeira para remover; falha: tentar de novo e lixeira. A cor primária destaca só a ação e o progresso; fundo e borda são neutros. Compõe `FormField`. Não valida limite de tamanho a menos que `maxSizeBytes` seja informado.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof ImageUpload>;

/** Controlado com estado local: escolhe o arquivo, simula o envio com progresso e termina em “Enviado”. */
function Live(props: Partial<React.ComponentProps<typeof ImageUpload>> & { failAt?: number }) {
  const { failAt, ...rest } = props;
  const [file, setFile] = useState<{ name: string; url: string; size: number } | null>(null);
  const [status, setStatus] = useState<'uploading' | 'uploaded' | 'failed'>('uploaded');
  const [progress, setProgress] = useState(0);
  const timer = useRef<number>();
  const stop = () => window.clearInterval(timer.current);
  useEffect(() => stop, []);

  const start = (from = 0) => {
    stop();
    setStatus('uploading');
    setProgress(from);
    timer.current = window.setInterval(() => {
      setProgress((p) => {
        const next = p + 8;
        if (failAt != null && next >= failAt) { stop(); setStatus('failed'); return failAt; }
        if (next >= 100) { stop(); setStatus('uploaded'); return 100; }
        return next;
      });
    }, 250);
  };

  return (
    <ImageUpload
      label="Imagem do produto" optional {...rest}
      fileName={file?.name} previewUrl={file?.url} fileSize={file?.size}
      uploadStatus={status} progress={progress} secondsLeft={Math.max(1, Math.round((100 - progress) / 8 / 4))}
      onCancel={() => { stop(); setFile(null); }}
      onRetry={() => start(0)}
      onChange={(f) => {
        stop();
        if (!f) { setFile(null); return; }
        setFile({ name: f.name, url: URL.createObjectURL(f), size: f.size });
        start();
      }}
    />
  );
}

export const Empty: Story = { name: 'Vazio (interativo)', render: () => <Live /> };
/** `variant="dropzone"`: área grande para quando enviar o arquivo é a tarefa principal da tela. Passe o mouse ou arraste um arquivo para ver os estados. */
export const Dropzone: Story = { name: 'Dropzone (interativo)', render: () => <Live variant="dropzone" labels={{ add: 'Arraste a imagem até aqui', hint: 'ou clique para escolher no seu dispositivo' }} /> };
export const DropzoneErro: Story = { name: 'Dropzone com erro', args: { label: 'Imagem do produto', variant: 'dropzone', error: 'Envie uma imagem JPG ou PNG', labels: { add: 'Arraste a imagem até aqui', hint: 'ou clique para escolher no seu dispositivo' }, onChange: () => undefined } };
const PREVIEW = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23cbd5e1"/><circle cx="22" cy="24" r="8" fill="%2394a3b8"/><path d="M0 64 24 36 40 52 52 40 64 54V64Z" fill="%2394a3b8"/></svg>';

/** Arquivo em envio: barra de progresso, porcentagem, tempo restante e X para cancelar. */
export const Uploading: Story = { name: 'Enviando',
  args: { label: 'Imagem do produto', fileName: 'produto-frente.jpg', previewUrl: PREVIEW, fileSize: 2.4 * 1024 * 1024, uploadStatus: 'uploading', progress: 56, secondsLeft: 25, onCancel: () => undefined, onChange: () => undefined },
};
/** Envio concluído: “Enviado” e lixeira para remover. */
export const Uploaded: Story = { name: 'Enviado',
  args: { label: 'Imagem do produto', fileName: 'produto-frente.jpg', previewUrl: PREVIEW, fileSize: 14 * 1024 * 1024, uploadStatus: 'uploaded', onChange: () => undefined },
};
/** Falha no envio: texto de erro, tentar de novo e lixeira. */
export const Failed: Story = { name: 'Falha no envio',
  args: { label: 'Imagem do produto', fileName: 'produto-frente.jpg', previewUrl: PREVIEW, fileSize: 1.8 * 1024 * 1024, uploadStatus: 'failed', onRetry: () => undefined, onChange: () => undefined },
};
/** Simula o fluxo todo: escolha um arquivo e acompanhe o progresso. */
export const FailingUpload: Story = { name: 'Envio com falha (interativo)', render: () => <Live failAt={60} /> };

export const Loading: Story = { name: 'Carregando', args: { label: 'Imagem do produto', optional: true, loading: true, onChange: () => undefined } };
export const WithImage: Story = { name: 'Com imagem',
  args: {
    label: 'Imagem do produto', optional: true, fileName: 'produto-frente.jpg', onChange: () => undefined,
    previewUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23cbd5e1"/><circle cx="22" cy="24" r="8" fill="%2394a3b8"/><path d="M0 64 24 36 40 52 52 40 64 54V64Z" fill="%2394a3b8"/></svg>',
  },
};
export const FileWithoutPreview: Story = { name: 'Arquivo sem miniatura', args: { label: 'Imagem de capa', optional: true, fileName: 'capa.png', onChange: () => undefined } };
export const Error: Story = { name: 'Com erro', args: { label: 'Imagem do produto', optional: true, error: 'Envie uma imagem JPG ou PNG', onChange: () => undefined } };
export const Disabled: Story = { name: 'Desabilitado', args: { label: 'Imagem do produto', optional: true, disabled: true, onChange: () => undefined } };
export const DisabledWithImage: Story = { name: 'Desabilitado com imagem', args: { label: 'Imagem do produto', optional: true, disabled: true, fileName: 'produto-frente.jpg', onChange: () => undefined } };
export const TwoSideBySide: Story = { name: 'Dois lado a lado',
  decorators: [(Story) => <div style={{ width: 720 }}><Story /></div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <Live label="Imagem do produto" />
      <Live label="Imagem de capa" />
    </div>
  ),
};

/** Textos sobrescritos via `labels` (i18n) e limite de tamanho validado pelo componente. */
export const CustomLabels: Story = { name: 'Textos personalizados',
  render: () => (
    <Live
      label="Product image"
      helperText="JPG or PNG, up to 2 MB"
      maxSizeBytes={2 * 1024 * 1024}
      labels={{ add: 'Add image', remove: 'Remove', cancel: 'Cancel upload', retry: 'Try again', size: 'Size', uploaded: 'Uploaded', failed: 'Upload failed', secondsLeft: '{n} sec left', loading: 'Uploading image...', invalidType: 'Upload a JPG or PNG image', tooLarge: 'The image is larger than 2 MB' }}
    />
  ),
};

/**
 * `replaceable`: com o arquivo enviado, aparece “Trocar” (abre o seletor) ao lado da lixeira, e soltar um novo
 * arquivo sobre o cartão também troca. O novo arquivo passa pela mesma validação e chega em `onChange`.
 */
export const Replaceable: Story = {
  name: 'Trocar imagem',
  args: {
    label: 'Imagem do produto', fileName: 'produto-frente.jpg', previewUrl: PREVIEW, fileSize: 2.4 * 1024 * 1024,
    uploadStatus: 'uploaded', replaceable: true, onChange: () => undefined,
  },
};

/** Fluxo completo com troca: escolha um arquivo, depois troque por outro sem remover antes. */
export const ReplaceableLive: Story = {
  name: 'Trocar imagem (interativo)',
  render: () => <Live replaceable />,
};

/**
 * Documento PDF obrigatório que só pode ser trocado (`removable={false}`): aceita PDF em `accept`, mostra o ícone
 * de PDF no lugar da miniatura e textos próprios em `labels`.
 */
export const PdfReplaceOnly: Story = {
  name: 'Trocar PDF (sem remover)',
  render: () => (
    <Live
      label="Contrato assinado"
      optional={false}
      accept="application/pdf"
      helperText="PDF"
      replaceable
      removable={false}
      labels={{ add: 'Adicionar documento', replace: 'Trocar documento', loading: 'Enviando documento...', invalidType: 'Envie um arquivo PDF', tooLarge: 'O documento é maior que o tamanho permitido' }}
    />
  ),
};

/** Imagem ou PDF no mesmo campo, com troca. */
export const ImageOrPdf: Story = {
  name: 'Imagem ou PDF',
  args: {
    label: 'Comprovante', fileName: 'comprovante-maio.pdf', fileSize: 380 * 1024, uploadStatus: 'uploaded',
    accept: 'image/png,image/jpeg,application/pdf', helperText: 'JPG, PNG ou PDF', replaceable: true,
    labels: { add: 'Adicionar arquivo', replace: 'Trocar arquivo', remove: 'Remover arquivo', invalidType: 'Envie JPG, PNG ou PDF' },
    onChange: () => undefined,
  },
};
