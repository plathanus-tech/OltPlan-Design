import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../components/Button/Button';

const durations = [
  { token: '--duration-exit', value: '100ms', use: 'Saídas: menu, popover, modal, drawer, toast, item removido. Sai rápido para não atrasar a próxima ação.' },
  { token: '--duration-fast', value: '150ms', use: 'Mudanças de estado (hover, foco, cor, pressionado) e entrada de menus, popovers e calendário.' },
  { token: '--duration-normal', value: '250ms', use: 'Entrada de modais, drawer, folhas e toast; expandir/recolher (Accordion, Sidebar); deslizes (Tab, Toggle, listas).' },
  { token: '--duration-slow', value: '400ms', use: 'Reservado para movimentos grandes. Hoje sem uso: prefira os anteriores.' },
];
const easings = [
  { token: '--ease-standard', value: 'ease', use: 'Mudanças de estado (cor, borda, sombra) e expandir/recolher.' },
  { token: '--ease-enter', value: 'cubic-bezier(0.2, 0.8, 0.3, 1)', use: 'Entradas: começa rápido e desacelera até parar.' },
  { token: '--ease-exit', value: 'cubic-bezier(0.4, 0, 1, 1)', use: 'Saídas: começa devagar e acelera para fora.' },
  { token: '--ease-spring', value: 'cubic-bezier(0.3, 1.35, 0.5, 1)', use: 'Leve balanço no fim. Só controles de liga/marca (Checkbox, Toggle).' },
];
const shared = [
  { name: 'ds-fade-in / ds-fade-out', use: 'Fundos escurecidos (Dialog, Drawer, folha do Dropdown) e saída do Toast.' },
  { name: 'ds-pop-in / ds-pop-out', use: 'Menus, Popover, calendário do DatePicker, Dialog, ImageUpload.' },
  { name: 'ds-slide-up-in / ds-slide-down-out', use: 'Folhas inferiores no celular (Dialog sheet, Drawer, menus).' },
  { name: 'ds-spin', use: 'Spinner e Button loading (ritmo contínuo de 0,8s, valor do componente).' },
  { name: 'ds-indeterminate', use: 'Barra de progresso sem porcentagem (ImageUpload, MultiImageUpload).' },
];

const text = { fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.5 } as const;
const mono = { fontFamily: 'monospace', fontSize: 12, color: 'var(--color-text-primary)' } as const;
const h3 = { fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, margin: '40px 0 12px', color: 'var(--color-text-primary)' } as const;
const cell = { padding: '10px 12px', borderBottom: '1px solid var(--color-border-subtle)', verticalAlign: 'top' } as const;

function Table({ rows }: { rows: { token?: string; name?: string; value?: string; use: string }[] }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
      <tbody>
        {rows.map((r) => (
          <tr key={r.token ?? r.name}>
            <td style={{ ...cell, ...mono, whiteSpace: 'nowrap' }}>{r.token ?? r.name}</td>
            {r.value && <td style={{ ...cell, ...mono, whiteSpace: 'nowrap', color: 'var(--color-text-secondary)' }}>{r.value}</td>}
            <td style={{ ...cell, ...text }}>{r.use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Bolinha que atravessa a pista com a duração e a curva escolhidas (clique em "Repetir"). */
function Track({ duration, ease, label }: { duration: string; ease: string; label: string }) {
  const [on, setOn] = useState(false);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <span style={{ ...mono, width: 150 }}>{label}</span>
      <div style={{ position: 'relative', flex: 1, height: 28, borderRadius: 14, background: 'var(--color-bg-subtle)' }}>
        <span style={{
          position: 'absolute', top: 4, left: 4, width: 20, height: 20, borderRadius: '50%', background: 'var(--color-action-primary)',
          transform: on ? 'translateX(calc(min(420px, 60vw) - 28px))' : 'none',
          transition: `transform var(${duration}) var(${ease})`,
        }} />
      </div>
      <Button size="sm" variant="outline" onClick={() => setOn((v) => !v)}>Repetir</Button>
    </div>
  );
}

const MotionStory = () => (
  <div style={{ padding: 32, maxWidth: 840, fontFamily: 'var(--font-body)' }}>
    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, marginBottom: 8, color: 'var(--color-text-primary)' }}>Motion</h2>
    <p style={{ ...text, marginBottom: 8 }}>
      Durações e curvas separadas: cada animação combina uma duração e uma curva conforme a finalidade. Animação existe para
      explicar o que aconteceu (de onde algo veio, para onde foi, o que mudou), nunca só para enfeitar.
    </p>
    <p style={text}>
      <strong>Regra:</strong> toda animação usa estes tokens (<code>var(--duration-*)</code>, <code>var(--ease-*)</code>). Em JS,
      use <code>motion</code> (<code>src/tokens/motion.ts</code>) e, para saída animada, <code>usePresence</code>.
      Os atalhos <code>--transition-fast/normal/slow</code> continuam valendo (duração + <code>--ease-standard</code>).
    </p>

    <h3 style={h3}>Durações</h3>
    <Table rows={durations} />

    <h3 style={h3}>Curvas</h3>
    <Table rows={easings} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
      <Track label="standard · normal" duration="--duration-normal" ease="--ease-standard" />
      <Track label="enter · normal" duration="--duration-normal" ease="--ease-enter" />
      <Track label="exit · exit" duration="--duration-exit" ease="--ease-exit" />
      <Track label="spring · normal" duration="--duration-normal" ease="--ease-spring" />
    </div>

    <h3 style={h3}>Espera</h3>
    <Table rows={[{ token: '--delay-content', value: '60ms', use: 'Conteúdo que entra logo depois do contêiner abrir (texto do Accordion, subitens da Sidebar, ✓ do Checkbox).' }]} />

    <h3 style={h3}>Animações compartilhadas</h3>
    <p style={{ ...text, marginBottom: 12 }}>
      Definidas uma vez em <code>tokens.css</code>. Nos componentes: <code>animation: global(ds-pop-in) var(--duration-fast) var(--ease-enter);</code>.
      Animações exclusivas de um componente (deslize lateral do Drawer, ✓ do Checkbox, brilho do Skeleton) ficam no próprio componente.
    </p>
    <Table rows={shared} />

    <h3 style={h3}>Padrões</h3>
    <ul style={{ ...text, paddingLeft: 20, margin: 0 }}>
      <li><strong>Entrar e sair:</strong> entrada com <code>--ease-enter</code> (fast para menus, normal para modais/painéis); saída sempre com <code>--duration-exit</code> + <code>--ease-exit</code>.</li>
      <li><strong>Overlay e janela saem juntos:</strong> mesma duração de saída.</li>
      <li><strong>Expandir/recolher:</strong> altura com <code>--transition-normal</code>; o conteúdo entra com <code>--delay-content</code>.</li>
      <li><strong>Estados (hover, foco, pressionado):</strong> <code>--transition-fast</code>. Pressionar o Button reduz a escala para 0,96.</li>
      <li><strong>Animações contínuas</strong> (spinner, skeleton, barra indeterminada) têm ritmo próprio do componente, não usam tokens de duração.</li>
      <li><strong>Movimento reduzido:</strong> o global zera durações e esperas; animações por JS consultam <code>prefersReducedMotion()</code>; o spinner gira mais devagar em vez de parar (indica que algo está acontecendo).</li>
    </ul>
  </div>
);

const meta: Meta = { title: 'Foundations/Motion', component: MotionStory, parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;
export const Tokens: Story = { name: 'Tokens e padrões', render: () => <MotionStory /> };
