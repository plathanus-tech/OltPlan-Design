import { ReactNode, useEffect, useState } from 'react';
import { EditorContent, useEditor, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import {
  ArrowClockwise, ArrowCounterClockwise, Eye, LinkSimple, ListBullets, ListNumbers, PencilSimple, TextB, TextHThree, TextHTwo, TextItalic,
} from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { FormField } from '../FormField/FormField';
import { Input } from '../Input/Input';
import { Tooltip } from '../Tooltip/Tooltip';
import styles from './RichTextEditor.module.css';

export interface RichTextEditorLabels {
  toolbar: string;
  bold: string;
  italic: string;
  heading2: string;
  heading3: string;
  bulletList: string;
  orderedList: string;
  link: string;
  undo: string;
  redo: string;
  preview: string;
  edit: string;
  linkDialogTitle: string;
  linkUrl: string;
  linkUrlHint: string;
  linkInvalid: string;
  linkSave: string;
  linkRemove: string;
  cancel: string;
}

const DEFAULT_LABELS: RichTextEditorLabels = {
  toolbar: 'Formatação do texto',
  bold: 'Negrito',
  italic: 'Itálico',
  heading2: 'Título',
  heading3: 'Subtítulo',
  bulletList: 'Lista com marcadores',
  orderedList: 'Lista numerada',
  link: 'Link',
  undo: 'Desfazer',
  redo: 'Refazer',
  preview: 'Visualizar',
  edit: 'Editar',
  linkDialogTitle: 'Link',
  linkUrl: 'Endereço do link',
  linkUrlHint: 'Comece com https://, mailto: ou tel:',
  linkInvalid: 'Informe um endereço que comece com https://, http://, mailto: ou tel:.',
  linkSave: 'Salvar link',
  linkRemove: 'Remover link',
  cancel: 'Cancelar',
};

export interface RichTextEditorProps {
  /** Rótulo do campo (também nomeia a área de edição). */
  label: string;
  /** Esconde o rótulo visível (quando o título da tela ou da aba já nomeia o campo). Continua como nome acessível. */
  hideLabel?: boolean;
  /** Conteúdo em HTML. Salve exatamente o que `onChange` devolve: ao reabrir, a formatação volta igual. */
  value: string;
  /** Chamado a cada alteração com o HTML do conteúdo (só as marcas suportadas: parágrafo, H2, H3, negrito, itálico, listas e links). */
  onChange: (html: string) => void;
  helperText?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  disabled?: boolean;
  /** Altura mínima da área de edição. `lg` para documentos longos (termos, políticas). */
  size?: 'md' | 'lg';
  /** Começa no modo visualização (para stories e testes). */
  defaultPreview?: boolean;
  labels?: Partial<RichTextEditorLabels>;
  className?: string;
}

/** Endereços aceitos no link: web, e-mail e telefone. Nada de `javascript:` ou caminhos soltos. */
const LINK_OK = /^(https?:\/\/[^\s]+|mailto:[^\s]+|tel:[+\d\s()-]+)$/i;
const normalizar = (url: string) => (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(url) ? `https://${url}` : url);

/**
 * Editor de texto rico simples (Tiptap) para textos institucionais: negrito, itálico, título (H2), subtítulo (H3),
 * listas, links, desfazer e refazer. Guarda e devolve HTML, então a formatação se mantém ao salvar e reabrir.
 * "Visualizar" mostra o texto como o leitor vai ver (mesmo estilo de `RichTextView`). Compõe `FormField`.
 * Sem imagens, vídeos, tabelas ou conteúdo incorporado.
 */
export function RichTextEditor({
  label, hideLabel = false, value, onChange, helperText, error, optional, disabled = false, size = 'lg', defaultPreview = false, labels, className,
}: RichTextEditorProps) {
  const t = { ...DEFAULT_LABELS, ...labels };
  const [preview, setPreview] = useState(defaultPreview);
  const [linkAberto, setLinkAberto] = useState(false);
  const [url, setUrl] = useState('');
  const [urlErro, setUrlErro] = useState('');
  const [, forcar] = useState(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, blockquote: false, code: false, codeBlock: false, horizontalRule: false, strike: false }),
      Link.configure({ openOnClick: false, autolink: true, linkOnPaste: true, protocols: ['mailto', 'tel'], HTMLAttributes: { rel: 'noopener noreferrer', target: '_blank' } }),
    ],
    content: value,
    editorProps: { attributes: { class: styles.prose } },
    editable: !disabled,
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? '' : e.getHTML()),
    // Atualiza o estado ativo dos botões quando o cursor muda de lugar
    onSelectionUpdate: () => forcar((n) => n + 1),
    onTransaction: () => forcar((n) => n + 1),
  });

  // Conteúdo trocado por fora (ex.: outro documento aberto): carrega sem entrar no histórico de desfazer
  useEffect(() => {
    if (editor && value !== editor.getHTML() && !(value === '' && editor.isEmpty)) editor.commands.setContent(value, false);
  }, [editor, value]);
  useEffect(() => { editor?.setEditable(!disabled); }, [editor, disabled]);

  const abrirLink = () => {
    if (!editor) return;
    setUrl(editor.getAttributes('link').href ?? '');
    setUrlErro('');
    setLinkAberto(true);
  };
  const salvarLink = () => {
    if (!editor) return;
    const limpo = normalizar(url.trim());
    if (!LINK_OK.test(limpo)) { setUrlErro(t.linkInvalid); return; }
    const chain = editor.chain().focus().extendMarkRange('link');
    // Sem texto selecionado: insere o próprio endereço como texto do link
    if (editor.state.selection.empty && !editor.isActive('link')) {
      chain.insertContent({ type: 'text', text: limpo, marks: [{ type: 'link', attrs: { href: limpo } }] }).run();
    } else {
      chain.setLink({ href: limpo }).run();
    }
    setLinkAberto(false);
  };
  const removerLink = () => { editor?.chain().focus().extendMarkRange('link').unsetLink().run(); setLinkAberto(false); };

  const ferramentas = (e: Editor) => [
    [
      { id: 'undo', icon: <ArrowCounterClockwise size={18} />, label: t.undo, on: false, can: e.can().undo(), run: () => e.chain().focus().undo().run(), keys: 'Ctrl+Z' },
      { id: 'redo', icon: <ArrowClockwise size={18} />, label: t.redo, on: false, can: e.can().redo(), run: () => e.chain().focus().redo().run(), keys: 'Ctrl+Shift+Z' },
    ],
    [
      { id: 'h2', icon: <TextHTwo size={18} />, label: t.heading2, on: e.isActive('heading', { level: 2 }), can: true, run: () => e.chain().focus().toggleHeading({ level: 2 }).run(), pressed: true },
      { id: 'h3', icon: <TextHThree size={18} />, label: t.heading3, on: e.isActive('heading', { level: 3 }), can: true, run: () => e.chain().focus().toggleHeading({ level: 3 }).run(), pressed: true },
    ],
    [
      { id: 'b', icon: <TextB size={18} />, label: t.bold, on: e.isActive('bold'), can: true, run: () => e.chain().focus().toggleBold().run(), keys: 'Ctrl+B', pressed: true },
      { id: 'i', icon: <TextItalic size={18} />, label: t.italic, on: e.isActive('italic'), can: true, run: () => e.chain().focus().toggleItalic().run(), keys: 'Ctrl+I', pressed: true },
      { id: 'link', icon: <LinkSimple size={18} />, label: t.link, on: e.isActive('link'), can: true, run: abrirLink, pressed: true },
    ],
    [
      { id: 'ul', icon: <ListBullets size={18} />, label: t.bulletList, on: e.isActive('bulletList'), can: true, run: () => e.chain().focus().toggleBulletList().run(), pressed: true },
      { id: 'ol', icon: <ListNumbers size={18} />, label: t.orderedList, on: e.isActive('orderedList'), can: true, run: () => e.chain().focus().toggleOrderedList().run(), pressed: true },
    ],
  ];

  return (
    <FormField label={hideLabel ? undefined : label} optional={hideLabel ? undefined : optional} helperText={helperText} error={error} className={className}>
      {(control) => (
        <div className={cx(styles.box, !!error && styles.invalid, disabled && styles.disabled)}>
          <div className={styles.toolbar} role="toolbar" aria-label={t.toolbar} aria-controls={control.id}>
            <div className={styles.groups}>
              {editor && !preview && ferramentas(editor).map((grupo, gi) => (
                <div key={gi} className={styles.group}>
                  {grupo.map((f) => (
                    <Tooltip key={f.id} content={'keys' in f && f.keys ? `${f.label} (${f.keys})` : f.label} describe={false}>
                      <button
                        type="button" className={cx(styles.tool, f.on && styles.toolOn)} onClick={f.run}
                        disabled={disabled || !f.can} aria-label={f.label} {...('pressed' in f ? { 'aria-pressed': f.on } : {})}
                        onMouseDown={(ev) => ev.preventDefault()}
                      >
                        <span aria-hidden="true">{f.icon}</span>
                      </button>
                    </Tooltip>
                  ))}
                </div>
              ))}
            </div>
            <button type="button" className={cx(styles.modo, preview && styles.modoOn)} aria-pressed={preview} onClick={() => setPreview((p) => !p)}>
              {preview ? <PencilSimple size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              <span>{preview ? t.edit : t.preview}</span>
            </button>
          </div>
          {preview ? (
            <RichTextView html={value} className={cx(styles.area, size === 'lg' && styles.areaLg)} />
          ) : (
            <EditorContent
              editor={editor}
              className={cx(styles.area, size === 'lg' && styles.areaLg)}
            />
          )}
          {editor && <EditorA11y editor={editor} control={control} label={label} />}
          <Dialog
            open={linkAberto} onClose={() => setLinkAberto(false)} title={t.linkDialogTitle} size="sm"
            actions={(
              <>
                <Button variant="secondary" onClick={() => setLinkAberto(false)}>{t.cancel}</Button>
                {editor?.isActive('link') && <Button variant="secondary" onClick={removerLink}>{t.linkRemove}</Button>}
                <Button onClick={() => salvarLink()}>{t.linkSave}</Button>
              </>
            )}
          >
            {/* Sem <form>: o editor costuma estar dentro do formulário da tela. Enter salva o link sem enviar a tela. */}
            <div>
              <Input
                label={t.linkUrl} type="url" inputMode="url" autoComplete="off" placeholder="https://" value={url} autoFocus
                helperText={t.linkUrlHint} error={urlErro || undefined}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); salvarLink(); } }} onChange={(e) => { setUrl(e.target.value); setUrlErro(''); }}
              />
            </div>
          </Dialog>
        </div>
      )}
    </FormField>
  );
}

/** Liga a área editável do Tiptap ao rótulo, à ajuda e ao erro do `FormField`. */
function EditorA11y({ editor, control, label }: { editor: Editor; control: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: true }; label: string }) {
  useEffect(() => {
    const el = editor.view.dom as HTMLElement;
    el.id = control.id;
    el.setAttribute('role', 'textbox');
    el.setAttribute('aria-multiline', 'true');
    el.setAttribute('aria-label', label);
    if (control['aria-describedby']) el.setAttribute('aria-describedby', control['aria-describedby']); else el.removeAttribute('aria-describedby');
    if (control['aria-invalid']) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }, [editor, control, label]);
  return null;
}

export interface RichTextViewProps {
  /** HTML salvo pelo `RichTextEditor`. */
  html: string;
  className?: string;
}

/** Mostra o texto formatado pelo `RichTextEditor`, com a mesma tipografia (ex.: a página de termos no app). */
export function RichTextView({ html, className }: RichTextViewProps) {
  // O HTML vem do próprio editor (só as marcas suportadas). Se vier de outra fonte, sanitize no servidor antes de mostrar.
  return <div className={cx(styles.prose, className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
