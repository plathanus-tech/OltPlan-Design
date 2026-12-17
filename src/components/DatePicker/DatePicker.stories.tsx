import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { DatePicker, DatePickerRangeProps, DatePickerSingleProps, DateRange } from './DatePicker';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 320, minHeight: 420 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'Seleção de data com campo digitável (máscara) e calendário acessível. Valor em ISO `YYYY-MM-DD`. Teclado no calendário: setas (dia/semana), Home/End (início/fim da semana), PageUp/PageDown (mês; com Shift, ano), Enter/Espaço (escolher), Esc (fechar). O calendário abre em portal com posição fixa: não é cortado dentro de `Dialog`/`Card`, abre para cima quando falta espaço abaixo, fica sempre dentro da viewport e centralizado em telas ≤ 640px. Use no lugar de `<input type="date">`, cujo calendário é do navegador.\n\n**Período** (`mode="range"`): um único campo “de / até”, com dois meses lado a lado no desktop (cada um com seu seletor de mês e ano) e um no celular. 1º clique marca o início, 2º o fim (se vier antes, as pontas se invertem); a faixa entre as datas aparece enquanto escolhe. Valor `{ start, end }` em ISO. `maxRange` limita a quantidade de dias. Para “de / até”, nunca use dois DatePickers.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof DatePicker>;

function Controlled(props: Partial<DatePickerSingleProps>) {
  const [value, setValue] = useState(props.value ?? '');
  return (
    <>
      <DatePicker {...props} value={value} onChange={setValue} />
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Valor: {value || '—'}</p>
    </>
  );
}

export const Default: Story = { name: 'Padrão', render: () => <Controlled label="Data" /> };

export const WithValue: Story = { name: 'Com valor', render: () => <Controlled label="Data da reunião" value="2026-09-18" /> };

export const MinMax: Story = {
  name: 'Com período permitido',
  render: () => <Controlled label="Agendamento" helperText="Somente datas de 1 a 30 de setembro de 2026." min="2026-09-01" max="2026-09-30" value="2026-09-18" />,
};

export const BirthDate: Story = {
  name: 'Data de nascimento',
  render: () => <Controlled label="Data de nascimento" autoComplete="bday" max={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} required showShortcuts={false} />,
};

export const WithError: Story = { name: 'Com erro', render: () => <Controlled label="Prazo" required error="Informe o prazo." /> };

export const Disabled: Story = { name: 'Desabilitado', render: () => <Controlled label="Data" value="2026-09-18" disabled /> };

export const English: Story = {
  name: 'Inglês (en-US)',
  render: () => (
    <Controlled
      label="Date" locale="en-US" placeholder="mm/dd/yyyy" value="2026-09-18"
      labels={{ openCalendar: 'Open calendar', calendar: 'Choose date', previousMonth: 'Previous month', nextMonth: 'Next month', month: 'Month', year: 'Year', today: 'Today', clear: 'Clear', invalid: 'Invalid date.', outOfRange: 'Date out of range.' }}
    />
  ),
};

export const Optional: Story = {
  name: 'Opcional',
  render: () => <Controlled label="Data de retorno" optional helperText="Deixe em branco se ainda não souber." />,
};

/** `size="sm"`: 36px visíveis (área de toque de 44px mantida) com texto Body/S, para filtros de tabela. */
export const Compact: Story = {
  name: 'Compacto (filtros)',
  render: () => <Controlled label="Criado a partir de" size="sm" />,
};

/** Dentro de `Dialog`: o calendário fica acima do diálogo e não é cortado pelo corpo rolável. */
export const InsideDialog: Story = {
  name: 'Dentro de Dialog',
  render: () => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>
        <Dialog open={open} onClose={() => setOpen(false)} title="Reagendar" size="sm">
          <DatePicker label="Nova data" value={value} onChange={setValue} />
        </Dialog>
      </>
    );
  },
};

function ControlledRange(props: Partial<Omit<DatePickerRangeProps, 'mode'>>) {
  const [value, setValue] = useState<DateRange>(props.value ?? { start: '', end: '' });
  return (
    <>
      <DatePicker {...props} mode="range" value={value} onChange={setValue} />
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
        Valor: {value.start ? `${value.start} → ${value.end}` : '—'}
      </p>
    </>
  );
}

/** Período “de / até” num único campo. Digitável (16 números) ou pelo calendário; atalhos no rodapé. */
export const Range: Story = {
  name: 'Período',
  decorators: [(Story) => <div style={{ width: 360, minHeight: 480 }}><Story /></div>],
  render: () => <ControlledRange label="Período" helperText="Escolha a data inicial e a final." />,
};

export const RangeWithValue: Story = {
  name: 'Período com valor',
  decorators: [(Story) => <div style={{ width: 360, minHeight: 480 }}><Story /></div>],
  render: () => <ControlledRange label="Período do relatório" value={{ start: '2026-11-03', end: '2026-11-21' }} />,
};

/** `maxRange`: depois de marcar o início, os dias que passariam do limite ficam desabilitados. Digitando, o erro aparece ao sair do campo. */
export const RangeMax: Story = {
  name: 'Período com limite de dias',
  decorators: [(Story) => <div style={{ width: 360, minHeight: 480 }}><Story /></div>],
  render: () => <ControlledRange label="Período" maxRange={31} helperText="Até 31 dias." />,
};

/** Filtro de tabela: `size="sm"`, como os outros filtros. */
export const RangeCompact: Story = {
  name: 'Período compacto (filtros)',
  decorators: [(Story) => <div style={{ width: 360, minHeight: 480 }}><Story /></div>],
  render: () => <ControlledRange label="Criado entre" size="sm" />,
};
