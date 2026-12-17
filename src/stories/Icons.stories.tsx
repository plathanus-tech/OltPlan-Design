import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  House, MagnifyingGlass, Bell, Gear, User, Envelope, Phone, Camera, Heart, Star, Trash, PencilSimple, Plus, Minus, X, Check, CaretDown, CaretUp, CaretLeft, CaretRight, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, UploadSimple, DownloadSimple, ShareNetwork, Copy, Eye, EyeSlash, Lock, LockOpen, Key, Shield, WarningCircle, Warning, Info, CheckCircle, XCircle, Question, CircleNotch, ArrowsClockwise, ArrowClockwise, FileText, Folder, FolderOpen, Image, MusicNote, VideoCamera, File, CalendarBlank, Clock, MapPin, Globe, WifiHigh, BatteryFull, Bluetooth, Sun, Moon, Cloud, Wind, Lightning, Flame, ShoppingCart, CreditCard, CurrencyDollar, Package, Tag, Bookmark, ChatCircle, Chat, PaperPlaneTilt, Tray, Archive, List, SquaresFour, ListBullets, Layout, SidebarSimple, Stack, TextB, TextItalic, TextUnderline, TextAlignLeft, TextAlignCenter, TextAlignRight,
  type Icon, type IconWeight,
} from '@phosphor-icons/react';

const iconList: { name: string; Icon: Icon }[] = [
  { name: 'House', Icon: House }, { name: 'MagnifyingGlass', Icon: MagnifyingGlass }, { name: 'Bell', Icon: Bell },
  { name: 'Gear', Icon: Gear }, { name: 'User', Icon: User }, { name: 'Envelope', Icon: Envelope },
  { name: 'Phone', Icon: Phone }, { name: 'Camera', Icon: Camera }, { name: 'Heart', Icon: Heart },
  { name: 'Star', Icon: Star }, { name: 'Trash', Icon: Trash }, { name: 'PencilSimple', Icon: PencilSimple },
  { name: 'Plus', Icon: Plus }, { name: 'Minus', Icon: Minus }, { name: 'X', Icon: X },
  { name: 'Check', Icon: Check }, { name: 'CaretDown', Icon: CaretDown }, { name: 'CaretUp', Icon: CaretUp },
  { name: 'CaretLeft', Icon: CaretLeft }, { name: 'CaretRight', Icon: CaretRight },
  { name: 'ArrowLeft', Icon: ArrowLeft }, { name: 'ArrowRight', Icon: ArrowRight },
  { name: 'ArrowUp', Icon: ArrowUp }, { name: 'ArrowDown', Icon: ArrowDown },
  { name: 'UploadSimple', Icon: UploadSimple }, { name: 'DownloadSimple', Icon: DownloadSimple }, { name: 'ShareNetwork', Icon: ShareNetwork },
  { name: 'Copy', Icon: Copy }, { name: 'Eye', Icon: Eye }, { name: 'EyeSlash', Icon: EyeSlash },
  { name: 'Lock', Icon: Lock }, { name: 'LockOpen', Icon: LockOpen }, { name: 'Key', Icon: Key },
  { name: 'Shield', Icon: Shield }, { name: 'WarningCircle', Icon: WarningCircle }, { name: 'Warning', Icon: Warning },
  { name: 'Info', Icon: Info }, { name: 'CheckCircle', Icon: CheckCircle }, { name: 'XCircle', Icon: XCircle },
  { name: 'Question', Icon: Question }, { name: 'CircleNotch', Icon: CircleNotch }, { name: 'ArrowsClockwise', Icon: ArrowsClockwise },
  { name: 'ArrowClockwise', Icon: ArrowClockwise }, { name: 'FileText', Icon: FileText }, { name: 'Folder', Icon: Folder },
  { name: 'FolderOpen', Icon: FolderOpen }, { name: 'Image', Icon: Image }, { name: 'MusicNote', Icon: MusicNote },
  { name: 'VideoCamera', Icon: VideoCamera }, { name: 'File', Icon: File }, { name: 'CalendarBlank', Icon: CalendarBlank },
  { name: 'Clock', Icon: Clock }, { name: 'MapPin', Icon: MapPin }, { name: 'Globe', Icon: Globe },
  { name: 'WifiHigh', Icon: WifiHigh }, { name: 'BatteryFull', Icon: BatteryFull }, { name: 'Bluetooth', Icon: Bluetooth },
  { name: 'Sun', Icon: Sun }, { name: 'Moon', Icon: Moon }, { name: 'Cloud', Icon: Cloud },
  { name: 'Wind', Icon: Wind }, { name: 'Lightning', Icon: Lightning }, { name: 'Flame', Icon: Flame },
  { name: 'ShoppingCart', Icon: ShoppingCart }, { name: 'CreditCard', Icon: CreditCard },
  { name: 'CurrencyDollar', Icon: CurrencyDollar }, { name: 'Package', Icon: Package }, { name: 'Tag', Icon: Tag },
  { name: 'Bookmark', Icon: Bookmark }, { name: 'ChatCircle', Icon: ChatCircle },
  { name: 'Chat', Icon: Chat }, { name: 'PaperPlaneTilt', Icon: PaperPlaneTilt }, { name: 'Tray', Icon: Tray },
  { name: 'Archive', Icon: Archive }, { name: 'List', Icon: List }, { name: 'SquaresFour', Icon: SquaresFour },
  { name: 'ListBullets', Icon: ListBullets }, { name: 'Layout', Icon: Layout }, { name: 'SidebarSimple', Icon: SidebarSimple },
  { name: 'Stack', Icon: Stack }, { name: 'TextB', Icon: TextB }, { name: 'TextItalic', Icon: TextItalic },
  { name: 'TextUnderline', Icon: TextUnderline }, { name: 'TextAlignLeft', Icon: TextAlignLeft },
  { name: 'TextAlignCenter', Icon: TextAlignCenter }, { name: 'TextAlignRight', Icon: TextAlignRight },
];

const sizes = [16, 20, 24, 32];

/** Espessuras do Phosphor, da mais fina à mais pesada (fill = preenchido, duotone = dois tons). */
const weights: { value: IconWeight; use: string }[] = [
  { value: 'thin', use: 'decorativo / ilustrações' },
  { value: 'light', use: 'áreas amplas, texto leve' },
  { value: 'regular', use: 'padrão do sistema' },
  { value: 'bold', use: 'ênfase, ícones pequenos (ex.: marca de Checkbox)' },
  { value: 'fill', use: 'estado ativo / selecionado' },
  { value: 'duotone', use: 'destaque visual, empty states' },
];
const DEFAULT_WEIGHT: IconWeight = 'regular';

const mono = { fontSize: 11, fontFamily: 'monospace', color: 'var(--color-text-tertiary)' } as const;
const h3Style = { fontSize: 16, fontWeight: 600, marginBottom: 16, color: 'var(--color-text-primary)' } as const;

const IconsStory = () => {
  const [weight, setWeight] = useState<IconWeight>(DEFAULT_WEIGHT);
  return (
  <div style={{ padding: 32, fontFamily: 'var(--font-body)' }}>
    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, marginBottom: 8, color: 'var(--color-text-primary)' }}>Icons</h2>
    <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
      Biblioteca de ícones via <strong>Phosphor</strong>. Todos os ícones do projeto devem ser importados de <code style={{ background: 'var(--color-bg-subtle)', padding: '2px 6px', borderRadius: 4 }}>@phosphor-icons/react</code>. Use <code>weight</code> (thin, light, regular, bold, fill, duotone) para variar ênfase/estado.
    </p>
    <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
      Espessura padrão do sistema: <strong>{DEFAULT_WEIGHT}</strong>. Espessura exibida abaixo: <strong>{weight}</strong>.
    </p>
    <a href="https://phosphoricons.com/" target="_blank" rel="noreferrer" style={{ fontSize: 13, color: 'var(--color-text-link)', display: 'inline-block', marginBottom: 40 }}>
      Ver todos os ícones em phosphoricons.com →
    </a>

    <h3 style={h3Style}>Espessuras</h3>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 8, marginBottom: 16 }}>
      {weights.map(w => (
        <button
          key={w.value} type="button" aria-pressed={weight === w.value} onClick={() => setWeight(w.value)}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '16px 8px', cursor: 'pointer',
            borderRadius: 8, fontFamily: 'inherit', color: 'var(--color-text-primary)',
            border: weight === w.value ? '2px solid var(--color-action-primary)' : '1px solid var(--color-border-subtle)',
            background: weight === w.value ? 'var(--color-bg-brand)' : 'var(--color-bg-surface)',
          }}
        >
          <Heart size={32} weight={w.value} color="var(--color-text-primary)" />
          <span style={{ fontSize: 13, fontWeight: 600 }}>{w.value}{w.value === DEFAULT_WEIGHT ? ' (padrão)' : ''}</span>
          <span style={{ ...mono, textAlign: 'center' }}>{w.use}</span>
        </button>
      ))}
    </div>
    <p style={{ ...mono, marginBottom: 40 }}>Clique numa espessura para aplicá-la à seção Tamanhos e à Biblioteca. Uso no código: &lt;House weight="{weight}" /&gt;</p>

    <h3 style={h3Style}>Tamanhos — espessura: {weight}</h3>
    <div style={{ display: 'flex', alignItems: 'center', gap: 32, marginBottom: 48, padding: 24, background: 'var(--color-bg-subtle)', borderRadius: 12 }}>
      {sizes.map(size => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <House size={size} weight={weight} color="var(--color-text-primary)" />
          <span style={mono}>{size}px · {weight}</span>
        </div>
      ))}
    </div>

    <h3 style={h3Style}>Biblioteca ({iconList.length} ícones) — espessura: {weight}</h3>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 8 }}>
      {iconList.map(({ name, Icon }) => (
        <div key={name} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          padding: '16px 8px', borderRadius: 8, border: '1px solid var(--color-border-subtle)',
          background: 'var(--color-bg-surface)', cursor: 'default',
          transition: 'var(--transition-fast)',
        }}
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg-subtle)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--color-bg-surface)')}
        >
          <Icon size={24} weight={weight} color="var(--color-text-primary)" />
          <span style={{ fontSize: 10, fontFamily: 'monospace', color: 'var(--color-text-tertiary)', textAlign: 'center', wordBreak: 'break-word' }}>
            {name}
          </span>
          <span style={{ ...mono, fontSize: 9 }}>{weight}</span>
        </div>
      ))}
    </div>
  </div>
  );
};

const meta: Meta = { title: 'Foundations/Icons', component: IconsStory, parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;
export const AllIcons: Story = { name: 'Todos os ícones', render: () => <IconsStory /> };
export const Sizes: Story = { name: 'Tamanhos',
  render: () => (
    <div style={{ padding: 32, fontFamily: 'var(--font-body)' }}>
      <h3 style={{ marginBottom: 24, color: 'var(--color-text-primary)' }}>Tamanhos de ícone</h3>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 32 }}>
        {sizes.map(size => (
          <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <Bell size={size} weight={DEFAULT_WEIGHT} color="var(--color-brand-600)" />
            <span style={mono}>{size}px · {DEFAULT_WEIGHT}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};
