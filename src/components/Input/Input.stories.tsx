import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Eye, EyeSlash, MagnifyingGlass, X } from '@phosphor-icons/react';
import { Input } from './Input';
import { isValidCpf } from '../../utils/masks';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { name: 'Padrão', args: { placeholder: 'Digite aqui...' } };
export const WithLabel: Story = { name: 'Com rótulo', args: { label: 'Nome completo', placeholder: 'Ex: Maria Silva' } };
export const WithHelper: Story = { name: 'Com ajuda', args: { label: 'E-mail', placeholder: 'seu@email.com', helperText: 'Usado para login.' } };
export const WithError: Story = { name: 'Com erro', args: { label: 'Senha', type: 'password', defaultValue: '123', error: 'Senha deve ter ao menos 8 caracteres.' } };
export const WithIcons: Story = { name: 'Com ícones', args: { label: 'Buscar', iconLeft: <MagnifyingGlass size={20} />, iconRight: <X size={20} />, placeholder: 'Pesquisar...' } };
export const Disabled: Story = { name: 'Desabilitado', args: { label: 'Campo desabilitado', defaultValue: 'Valor fixo', disabled: true } };
export const Search: Story = { name: 'Busca', args: { type: 'search', 'aria-label': 'Pesquisar produtos', iconLeft: <MagnifyingGlass size={20} />, placeholder: 'Pesquisar produtos...' } };

export const Password: Story = {
  name: 'Senha (ícone clicável)',
  render: () => {
    const [visible, setVisible] = useState(false);
    const [value, setValue] = useState('');
    return (
      <Input
        label="Senha"
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoComplete="current-password"
        placeholder="Digite sua senha"
        iconRight={visible ? <EyeSlash size={18} /> : <Eye size={18} />}
        onIconRightClick={() => setVisible(v => !v)}
        iconRightLabel={visible ? 'Ocultar senha' : 'Mostrar senha'}
        iconRightPressed={visible}
      />
    );
  },
};

/** Limpar busca: ação simples, sem estado de alternância (sem `iconRightPressed`). */
export const ClearAction: Story = {
  name: 'Limpar busca (ação simples)',
  render: () => {
    const [value, setValue] = useState('Relatório mensal');
    return (
      <Input
        label="Buscar"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        iconRight={<X size={18} />}
        onIconRightClick={() => setValue('')}
        iconRightLabel="Limpar busca"
      />
    );
  },
};

/** Campos obrigatórios não levam marcação; só os opcionais mostram “(opcional)”. */
export const Optional: Story = {
  name: 'Opcional',
  args: { label: 'Telefone', type: 'tel', autoComplete: 'tel', optional: true, helperText: 'Usado só para avisos sobre o seu pedido.' },
};

/** `fieldSize="sm"`: rótulo compacto, para filtros de tabela. */
export const Compact: Story = {
  name: 'Compacto (filtros)',
  args: { label: 'Filtrar por nome', fieldSize: 'sm', placeholder: 'Digite um nome' },
};

export const ReadOnly: Story = {
  name: 'Somente leitura',
  args: { label: 'Código', value: 'CLI-00231', readOnly: true },
};

/**
 * `mask`: formata enquanto digita ou cola (`123.456.789-00` e `12345678900` dão o mesmo resultado), mantém o cursor no
 * lugar ao editar no meio e abre o teclado numérico no celular. `onValueChange` entrega o valor sem formatação.
 */
export const Masks: Story = {
  name: 'Máscaras',
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  render: () => {
    const [raw, setRaw] = useState<Record<string, string>>({});
    const field = (key: string) => ({
      onValueChange: (r: string) => setRaw((s) => ({ ...s, [key]: r })),
      helperText: raw[key] ? `Valor enviado: ${raw[key]}` : 'Somente números',
    });
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input label="CPF" mask="cpf" placeholder="000.000.000-00" {...field('cpf')} />
        <Input label="CNPJ" mask="cnpj" placeholder="00.000.000/0000-00" {...field('cnpj')} />
        <Input label="CPF ou CNPJ" mask="cpf-cnpj" {...field('doc')} />
        <Input label="Telefone" mask="phone" placeholder="(00) 00000-0000" {...field('phone')} />
        <Input label="CEP" mask="cep" placeholder="00000-000" {...field('cep')} />
        <Input label="Valor" mask="currency" placeholder="R$ 0,00" {...field('currency')} />
      </div>
    );
  },
};

/** Valor inicial cru ou formatado: `defaultValue="12345678900"` já aparece como CPF; em moeda, `1234.5` vira R$ 1.234,50. */
export const MaskInitialValue: Story = {
  name: 'Máscaras com valor inicial',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Input label="CPF" mask="cpf" defaultValue="12345678909" />
      <Input label="Telefone" mask="phone" defaultValue="1134567890" helperText="Fixo: 10 dígitos" />
      <Input label="Preço" mask="currency" defaultValue="1234.5" />
    </div>
  ),
};

/** Validação no envio: a máscara garante o formato; o dígito verificador é conferido com `isValidCpf`. */
export const MaskValidation: Story = {
  name: 'Máscara com validação de CPF',
  render: () => {
    const [value, setValue] = useState('');
    const [error, setError] = useState<string>();
    return (
      <Input
        label="CPF" mask="cpf" value={value} error={error} helperText="Conferido ao sair do campo"
        onChange={(e) => { setValue(e.target.value); setError(undefined); }}
        onBlur={() => setError(value && !isValidCpf(value) ? 'CPF inválido. Confira os números.' : undefined)}
      />
    );
  },
};
