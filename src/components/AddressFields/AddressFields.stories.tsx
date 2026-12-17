import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Stack } from '../Stack/Stack';
import { CepLookup } from '../../utils/cep';
import { Address, AddressFields, AddressFieldsProps, EMPTY_ADDRESS } from './AddressFields';

const meta: Meta<typeof AddressFields> = {
  title: 'Components/AddressFields',
  component: AddressFields,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ width: 560, maxWidth: '100%' }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Endereço brasileiro com **preenchimento pelo CEP**. **Regra:** todo endereço usa este componente, com o CEP primeiro; não monte os campos soltos.\n\n' +
          '- Ao completar os 8 dígitos, busca sozinho (sem botão “Buscar”) e preenche Rua, Bairro, Cidade e UF, que **continuam editáveis**. O foco vai para **Número**; em CEP geral de cidade (sem rua), vai para **Rua**.\n' +
          '- Número e Complemento são sempre digitados; Complemento é opcional.\n' +
          '- CEP não encontrado ou falha na busca **nunca travam** o formulário: a mensagem orienta a preencher à mão.\n' +
          '- O resultado é anunciado ao leitor de tela.\n' +
          '- **“Não sei meu CEP”**: link discreto no fim da ajuda do CEP (e do erro, quando não encontra), que abre a Busca CEP dos Correios em nova aba. Troque com `cepSearchUrl` ou esconda com `cepSearchUrl={null}`.\n\n' +
          '**Privacidade:** por padrão consulta o **ViaCEP** direto do navegador (o CEP e o IP da pessoa vão para viacep.com.br). Registre o serviço na lista de terceiros do produto. Se houver backend, passe a própria busca em `lookup`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof AddressFields>;

function Controlled(props: Partial<AddressFieldsProps> & { initial?: Address }) {
  const { initial = EMPTY_ADDRESS, ...rest } = props;
  const [value, setValue] = useState<Address>(initial);
  return <AddressFields value={value} onChange={setValue} {...rest} />;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Busca simulada (sem rede), para os exemplos de cada situação. */
const fakeLookup = (result: 'street' | 'city' | 'none' | 'error'): CepLookup => async () => {
  await wait(800);
  if (result === 'error') throw new Error('offline');
  if (result === 'none') return null;
  if (result === 'city') return { street: '', neighborhood: '', city: 'Pirenópolis', state: 'GO' };
  return { street: 'Avenida Paulista', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' };
};

/** ViaCEP de verdade: digite um CEP (ex.: 01310-100). */
export const Default: Story = { name: 'Padrão (ViaCEP)', render: () => <Controlled /> };

/** CEP encontrado: preenche e leva o foco ao Número. Digite qualquer CEP. */
export const Found: Story = { name: 'CEP encontrado', render: () => <Controlled lookup={fakeLookup('street')} /> };

/** CEP geral de cidade: vem só cidade e UF; o foco vai para Rua. */
export const CityWide: Story = { name: 'CEP geral de cidade', render: () => <Controlled lookup={fakeLookup('city')} /> };

/** CEP inexistente: erro no campo, os demais ficam livres para preencher. */
export const NotFound: Story = { name: 'CEP não encontrado', render: () => <Controlled lookup={fakeLookup('none')} /> };

/** Sem conexão ou serviço fora do ar: aviso na ajuda do CEP, preenchimento manual. */
export const Failed: Story = { name: 'Falha na busca', render: () => <Controlled lookup={fakeLookup('error')} /> };

export const Filled: Story = {
  name: 'Preenchido',
  render: () => (
    <Controlled
      lookup={fakeLookup('street')}
      initial={{ cep: '01310-100', street: 'Avenida Paulista', number: '1578', complement: 'Sala 12', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' }}
    />
  ),
};

/** Em formulário: erros por campo vindos da validação do envio. */
export const InForm: Story = {
  name: 'Em formulário (com validação)',
  render: () => {
    const [value, setValue] = useState<Address>(EMPTY_ADDRESS);
    const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
    const submit = () => {
      const e: Partial<Record<keyof Address, string>> = {};
      if (value.cep.replace(/\D/g, '').length !== 8) e.cep = 'Informe o CEP.';
      if (!value.street) e.street = 'Informe a rua.';
      if (!value.number) e.number = 'Informe o número.';
      if (!value.city) e.city = 'Informe a cidade.';
      if (!value.state) e.state = 'Selecione a UF.';
      setErrors(e);
    };
    return (
      <Card title="Endereço de entrega">
        <Stack gap="lg">
          <AddressFields value={value} onChange={(v) => { setValue(v); setErrors({}); }} errors={errors} lookup={fakeLookup('street')} />
          <div><Button onClick={submit}>Salvar endereço</Button></div>
        </Stack>
      </Card>
    );
  },
};
