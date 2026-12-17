import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';
import { AddressFields, Address, EMPTY_ADDRESS } from '../AddressFields/AddressFields';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Input } from '../Input/Input';
import { Stack } from '../Stack/Stack';
import { Stepper } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ width: 720, maxWidth: '100%' }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Progresso de um fluxo em etapas (cadastro longo, assistente). **Só mostra onde a pessoa está**: os botões “Voltar” e “Continuar” ficam no formulário (`Button`).\n\n' +
          '- Estados: concluída (✓), atual (número com halo), pendente (número) e com erro (!). A cor nunca é a única pista.\n' +
          '- Com `onStepClick`, as etapas concluídas viram botões para voltar. Pendentes nunca são clicáveis: avançar é pelo “Continuar”, que valida a etapa.\n' +
          '- **Celular** (Stepper com até 640px de largura): mesmos círculos e linhas, menores, e só o nome da etapa atual, embaixo do círculo dela. Leitores de tela continuam ouvindo a lista completa.\n' +
          '- Ao trocar de etapa, leve o foco ao título da nova etapa (ver “Cadastro em etapas”).',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Stepper>;

const steps = [
  { label: 'Dados pessoais', description: 'Nome e contato' },
  { label: 'Endereço', description: 'Onde entregar' },
  { label: 'Pagamento', description: 'Forma de pagamento' },
  { label: 'Revisão', description: 'Confira e envie' },
];

export const Default: Story = { name: 'Padrão', args: { steps, current: 1 } };

export const WithError: Story = { name: 'Com erro', args: { steps, current: 3, errors: [1] } };

export const Completed: Story = { name: 'Todas concluídas', args: { steps, current: 4 } };

/** Vertical: para assistentes com conteúdo ao lado ou etapas com descrição. */
export const Vertical: Story = {
  name: 'Vertical',
  decorators: [(S) => <div style={{ width: 280 }}><S /></div>],
  args: { steps, current: 2, orientation: 'vertical' },
};

/** Celular: com até 640px de largura, mostra só o nome da etapa atual. */
export const Mobile: Story = {
  name: 'Celular',
  decorators: [(S) => <div style={{ width: 343 }}><S /></div>],
  args: { steps, current: 1 },
};

/** `onStepClick`: clique numa etapa concluída para voltar a ela. */
export const Clickable: Story = {
  name: 'Voltar pelas etapas',
  render: () => {
    const [current, setCurrent] = useState(2);
    return (
      <Stack gap="lg">
        <Stepper steps={steps} current={current} onStepClick={setCurrent} />
        <Stack direction="horizontal" gap="sm" justify="between">
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Voltar</Button>
          <Button disabled={current === steps.length - 1} onClick={() => setCurrent((c) => c + 1)}>Continuar</Button>
        </Stack>
      </Stack>
    );
  },
};

/**
 * Cadastro em etapas: o Stepper mostra o progresso, o formulário tem Voltar/Continuar. “Continuar” valida a etapa
 * atual; ao trocar de etapa, o foco vai para o título da nova etapa (leitor de tela anuncia onde a pessoa está).
 */
export const Wizard: Story = {
  name: 'Cadastro em etapas',
  render: () => {
    const flow = [{ label: 'Dados pessoais' }, { label: 'Endereço' }, { label: 'Revisão' }];
    const [current, setCurrent] = useState(0);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);
    const [error, setError] = useState<string>();
    const [sent, setSent] = useState(false);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const first = useRef(true);

    useEffect(() => {
      if (first.current) { first.current = false; return; }
      titleRef.current?.focus();
    }, [current]);

    const next = () => {
      if (current === 0 && !name.trim()) { setError('Informe o nome completo.'); return; }
      setError(undefined);
      if (current === flow.length - 1) { setSent(true); return; }
      setCurrent((c) => c + 1);
    };

    return (
      <Card>
        <Stack gap="lg">
          <Stepper steps={flow} current={sent ? flow.length : current} onStepClick={sent ? undefined : setCurrent} />
          <h2 ref={titleRef} tabIndex={-1} style={{ margin: 0, font: 'var(--text-heading-5)', outline: 'none' }}>
            {sent ? 'Cadastro enviado' : flow[current].label}
          </h2>
          {!sent && current === 0 && (
            <Stack gap="md">
              <Input label="Nome completo" autoComplete="name" value={name} error={error} onChange={(e) => { setName(e.target.value); setError(undefined); }} />
              <Input label="Celular" mask="phone" optional value={phone} onChange={(e) => setPhone(e.target.value)} />
            </Stack>
          )}
          {!sent && current === 1 && <AddressFields value={address} onChange={setAddress} optional />}
          {!sent && current === 2 && (
            <dl style={{ margin: 0, display: 'grid', gap: 12 }}>
              {[['Nome', name], ['Celular', phone || '—'], ['Endereço', address.street ? `${address.street}, ${address.number} – ${address.city}/${address.state}` : '—']].map(([k, v]) => (
                <div key={k}>
                  <dt style={{ color: 'var(--color-text-tertiary)', font: 'var(--text-body-s)' }}>{k}</dt>
                  <dd style={{ margin: 0, color: 'var(--color-text-primary)' }}>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {!sent && (
            <Stack direction="horizontal" gap="sm" justify="between">
              <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Voltar</Button>
              <Button onClick={next}>{current === flow.length - 1 ? 'Enviar cadastro' : 'Continuar'}</Button>
            </Stack>
          )}
        </Stack>
      </Card>
    );
  },
};
