import type { Meta, StoryObj } from '@storybook/react';
import { CertificateError, CertificateUpload } from './CertificateUpload';

const meta: Meta<typeof CertificateUpload> = {
  title: 'Components/CertificateUpload',
  component: CertificateUpload,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 400 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Certificado digital A1 (.pfx e .p12), reaproveitando o `ImageUpload` (arrastar e soltar, cartão do arquivo com formato e tamanho, remover e trocar). ' +
          'Sem certificado: título, subtítulo, upload e, depois de escolher o arquivo, o campo de senha (com mostrar/ocultar) e “Enviar certificado”. ' +
          'Com certificado: cartão compacto com o selo “Ativo”, o nome do arquivo e “Válido até DD/MM/AAAA”, e o botão “Substituir certificado”. ' +
          'A troca só vale depois que o novo arquivo é validado com a senha (`onSubmit` resolve); até lá o certificado atual segue ativo. ' +
          'Erros de validação: rejeite com `CertificateError(mensagem, \'file\' | \'password\')`. A senha nunca aparece no resumo do certificado cadastrado. ' +
          'Nesta demonstração, a senha “errada” é recusada e qualquer outra é aceita.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof CertificateUpload>;

const enviar = (_f: File | null, senha: string, nome: string) => new Promise<{ fileName: string; validUntil: string }>((resolve, reject) => {
  window.setTimeout(() => {
    if (senha === 'errada') reject(new CertificateError('A senha não confere. Confira e tente de novo.', 'password'));
    else resolve({ fileName: nome, validUntil: '2028-06-30' });
  }, 1500);
});
const atual = { fileName: 'certificado_empresa.pfx', validUntil: '2027-03-14' };

export const SemCertificado: Story = { args: { onSubmit: enviar } };
export const ArquivoSelecionado: Story = { args: { onSubmit: enviar, defaultFile: { name: 'certificado_empresa.pfx', size: 4812 } } };
export const Validando: Story = { args: { onSubmit: enviar, defaultFile: { name: 'certificado_empresa.pfx', size: 4812 }, defaultValidating: true } };
export const ErroDeSenha: Story = {
  args: { onSubmit: enviar, defaultFile: { name: 'certificado_empresa.pfx', size: 4812 }, defaultError: 'A senha não confere. Confira e tente de novo.' },
};
export const ErroNoArquivo: Story = {
  args: {
    onSubmit: enviar, defaultFile: { name: 'certificado_empresa.pfx', size: 4812 }, defaultErrorField: 'file',
    defaultError: 'Não conseguimos ler este arquivo. Envie um certificado A1 em .pfx ou .p12.',
  },
};
export const Cadastrado: Story = { args: { onSubmit: enviar, current: atual } };
export const Substituindo: Story = { args: { onSubmit: enviar, current: atual, defaultReplacing: true } };
export const SubstituindoComArquivo: Story = { args: { onSubmit: enviar, current: atual, defaultReplacing: true, defaultFile: { name: 'novo_certificado.p12', size: 5120 } } };
