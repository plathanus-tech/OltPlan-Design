import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { TimePicker } from './TimePicker';

const meta: Meta<typeof TimePicker> = {
  title: 'Components/TimePicker',
  component: TimePicker,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 320, minHeight: 320 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Seleção de horário com campo digitável (máscara `HH:mm`, 24h) e lista de horários. Valor em `HH:mm`. Teclado: dígitos para digitar; ↓/↑ abrem e navegam a lista; Home/End (início/fim); Enter (escolher); Esc (fechar). A lista abre em portal com posição fixa (não é cortada dentro de `Dialog`/`Card`), abaixo do campo ou acima se faltar espaço, e como folha inferior em telas ≤ 640px. `step` define o intervalo da lista, mas qualquer horário válido pode ser digitado. Use no lugar de `<input type="time">`, cujo seletor é do navegador e não segue a identidade.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof TimePicker>;

function Controlled(props: Partial<React.ComponentProps<typeof TimePicker>>) {
  const [value, setValue] = useState(props.value ?? '');
  return (
    <>
      <TimePicker {...props} value={value} onChange={setValue} />
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Valor: {value || '—'}</p>
    </>
  );
}

export const Default: Story = { name: 'Padrão', render: () => <Controlled label="Horário" /> };

export const WithValue: Story = { name: 'Com valor', render: () => <Controlled label="Início da reunião" value="09:30" /> };

export const Step: Story = {
  name: 'Intervalo de 30 minutos',
  render: () => <Controlled label="Agendamento" helperText="Lista de 30 em 30 minutos; você também pode digitar outro horário." step={30} value="14:00" />,
};

export const MinMax: Story = {
  name: 'Com período permitido',
  render: () => <Controlled label="Atendimento" helperText="Somente das 08:00 às 18:00." min="08:00" max="18:00" value="10:00" />,
};

export const Optional: Story = { name: 'Opcional', render: () => <Controlled label="Horário de saída" optional /> };

export const WithError: Story = { name: 'Com erro', render: () => <Controlled label="Horário" error="Informe o horário." /> };

export const Disabled: Story = { name: 'Desabilitado', render: () => <Controlled label="Horário" value="12:00" disabled /> };

export const Compact: Story = {
  name: 'Compacto (filtros)',
  render: () => <Controlled label="Horário" size="sm" />,
};

export const InDialog: Story = {
  name: 'Dentro de um Dialog',
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, iframeHeight: 520 } } },
  decorators: [],
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 24 }}>
        <Button onClick={() => setOpen(true)}>Agendar</Button>
        <Dialog
          open={open} onClose={() => setOpen(false)} title="Agendar horário"
          actions={<>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={() => setOpen(false)}>Confirmar</Button>
          </>}
        >
          <Controlled label="Horário" helperText="A lista não é cortada pelo diálogo." />
        </Dialog>
      </div>
    );
  },
};
