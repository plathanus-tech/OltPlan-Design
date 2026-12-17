import { DragEvent, useRef, useState, useEffect, useLayoutEffect } from 'react';
import { FilePdf, Image, Plus, Warning, X } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import { motion, prefersReducedMotion } from '../../tokens/motion';
import { FormField } from '../FormField/FormField';
import { Tooltip } from '../Tooltip/Tooltip';
import styles from './MultiImageUpload.module.css';

/** Uma imagem (ou PDF) já adicionada ao campo. */
export interface MultiImageUploadItem {
  /** Identificador estável (ex.: id do servidor ou gerado no cliente). */
  id: string;
  /** Nome do arquivo: nome acessível do quadrado e detecção de PDF (`.pdf`). */
  fileName: string;
  /** URL da miniatura. Sem ela (ou em PDF), mostra um ícone no lugar. */
  previewUrl?: string;
  /** Situação do envio. `'uploading'` mostra a barra de progresso; `'failed'` marca o quadrado com erro. Padrão: `'uploaded'`. */
  uploadStatus?: 'uploading' | 'uploaded' | 'failed';
  /** Progresso do envio, de 0 a 100 (`uploadStatus="uploading"`). Sem valor, a barra fica indeterminada. */
  progress?: number;
}

export interface MultiImageUploadLabels {
  /** Texto do quadrado de adicionar. */
  add: string;
  /** Tooltip/nome acessível de trocar (clique no quadrado): “<replace>: <arquivo>”. */
  replace: string;
  /** Tooltip/nome acessível do X: “<remove>: <arquivo>”. */
  remove: string;
  /** Tooltip/nome acessível do X durante o envio: “<cancel>: <arquivo>”. */
  cancel: string;
  /** Texto do quadrado com falha (junto com o ícone; a cor não é a única pista). */
  failed: string;
  /** Mensagem de formato inválido. */
  invalidType: string;
  /** Mensagem de arquivo acima do limite (só com `maxSizeBytes`). */
  tooLarge: string;
  /** Mensagem quando passa do limite de arquivos; `{n}` é trocado por `maxFiles`. */
  tooMany: string;
  /** Contador “3 de 6” (só com `maxFiles`); `{count}` e `{max}` são trocados. */
  counter: string;
}

const DEFAULT_LABELS: MultiImageUploadLabels = {
  add: 'Adicionar',
  replace: 'Trocar foto',
  remove: 'Remover foto',
  cancel: 'Cancelar envio',
  failed: 'Falha',
  invalidType: 'Envie imagens JPG ou PNG',
  tooLarge: 'Uma das imagens é maior que o tamanho permitido',
  tooMany: 'Você pode adicionar até {n} arquivos',
  counter: '{count} de {max}',
};

export interface MultiImageUploadProps {
  /** Rótulo visível do campo (um rótulo para todas as imagens). */
  label: string;
  /** Campo opcional: mostra “(opcional)” ao lado do rótulo. */
  optional?: boolean;
  /** Texto auxiliar abaixo dos quadrados (ex.: formatos aceitos). */
  helperText?: string;
  /** Arquivos já adicionados, na ordem de exibição. */
  items: MultiImageUploadItem[];
  /** Arquivos válidos escolhidos (ou soltos) no quadrado de adicionar. */
  onAdd: (files: File[]) => void;
  /** Arquivo válido escolhido para trocar o item `id` (clique no quadrado ou soltar sobre ele). */
  onReplace: (id: string, file: File) => void;
  /** Remove o item `id` (X). Durante o envio, o X cancela e também chama esta função. */
  onRemove: (id: string) => void;
  /** Limite de arquivos. Ao atingir, o quadrado de adicionar some e aparece o contador. */
  maxFiles?: number;
  /** Tipos aceitos no seletor e validados ao soltar. Padrão: JPG e PNG. Inclua `application/pdf` para PDF. */
  accept?: string;
  /** Limite de tamanho por arquivo, em bytes. Sem valor, nenhum limite é validado. */
  maxSizeBytes?: number;
  /** Erro vindo de fora (ex.: servidor). Erros de formato, tamanho e quantidade são tratados pelo componente. */
  error?: string;
  /** Desabilita adicionar, trocar e remover. */
  disabled?: boolean;
  /** Textos visíveis e de acessibilidade (i18n). Padrão em pt-BR. */
  labels?: Partial<MultiImageUploadLabels>;
  className?: string;
}

/**
 * Várias imagens (ou PDFs) sob um mesmo rótulo, em quadrados. Clicar no quadrado troca o arquivo; o X exclui
 * (ou cancela o envio). O último quadrado adiciona novos arquivos e aceita arrastar e soltar. Para um único
 * arquivo, use `ImageUpload`.
 */
export function MultiImageUpload({
  label, optional, helperText = 'JPG ou PNG', items, onAdd, onReplace, onRemove, maxFiles,
  accept = 'image/png,image/jpeg', maxSizeBytes, error, disabled = false, labels, className,
}: MultiImageUploadProps) {
  const t = { ...DEFAULT_LABELS, ...labels };
  const addRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const replacing = useRef<string | null>(null);
  const [localError, setLocalError] = useState<string>();
  const [dragOver, setDragOver] = useState<string | null>(null); // id do quadrado ou 'add'
  const types = accept.split(',').map((x) => x.trim());
  const full = maxFiles != null && items.length >= maxFiles;
  const shownError = error ?? localError;

  const accepts = (file: File) => types.some((tp) => (tp.endsWith('/*') ? file.type.startsWith(tp.slice(0, -1)) : file.type === tp));
  /** Valida e devolve só os arquivos aceitos; mostra o primeiro erro encontrado. */
  const validate = (files: File[]) => {
    let err: string | undefined;
    const ok = files.filter((f) => {
      if (!accepts(f)) { err ??= t.invalidType; return false; }
      if (maxSizeBytes && f.size > maxSizeBytes) { err ??= t.tooLarge; return false; }
      return true;
    });
    setLocalError(err);
    return ok;
  };

  const add = (list: FileList | null | undefined) => {
    if (!list?.length || disabled) return;
    let ok = validate(Array.from(list));
    if (maxFiles != null && items.length + ok.length > maxFiles) {
      ok = ok.slice(0, Math.max(0, maxFiles - items.length));
      setLocalError(t.tooMany.replace('{n}', String(maxFiles)));
    }
    if (ok.length) onAdd(ok);
  };
  const replace = (id: string, list: FileList | null | undefined) => {
    if (!list?.length || disabled) return;
    const [file] = validate([list[0]]);
    if (file) onReplace(id, file);
  };

  const pickReplace = (id: string) => { if (disabled) return; replacing.current = id; replaceRef.current?.click(); };
  const dragProps = (key: string, onDrop: (files: FileList) => void) => ({
    onDragEnter: (e: DragEvent) => { e.preventDefault(); if (!disabled) setDragOver(key); },
    onDragOver: (e: DragEvent) => { e.preventDefault(); if (!disabled) setDragOver(key); },
    onDragLeave: (e: DragEvent) => { e.preventDefault(); setDragOver(null); },
    onDrop: (e: DragEvent) => { e.preventDefault(); setDragOver(null); if (!disabled) onDrop(e.dataTransfer.files); },
  });

  // Remoção animada: o quadro removido fica no lugar sumindo (fade + encolhe) e depois os demais deslizam
  // para ocupar o espaço (FLIP: mede a posição antes e depois e anima a diferença).
  // Os removidos viram "fantasmas" na mesma renderização em que saem de `items`: ficam flutuando no lugar
  // (fora do fluxo) enquanto somem, e os demais já deslizam para o espaço ao mesmo tempo.
  const ghostsRef = useRef<Array<{ item: MultiImageUploadItem; index: number }>>([]);
  const prevItems = useRef(items);
  if (prevItems.current !== items) {
    const ids = new Set(items.map((i) => i.id));
    const removed = prevItems.current
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !ids.has(item.id));
    const reduce = prefersReducedMotion();
    if (removed.length && !reduce) ghostsRef.current = [...ghostsRef.current, ...removed];
    prevItems.current = items;
  }
  const ghosts = ghostsRef.current;
  const [, rerender] = useState(0);
  useEffect(() => {
    if (!ghostsRef.current.length) return;
    const t = window.setTimeout(() => { ghostsRef.current = []; rerender((n) => n + 1); }, motion.durationNormal + 10);
    return () => window.clearTimeout(t);
  }, [items]);

  const gridRef = useRef<HTMLUListElement>(null);
  const positions = useRef(new Map<string, { x: number; y: number }>());
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const reduce = prefersReducedMotion();
    const base = grid.getBoundingClientRect();
    const next = new Map<string, { x: number; y: number }>();
    grid.querySelectorAll<HTMLElement>('[data-flip]:not([data-leaving])').forEach((el) => {
      const r = el.getBoundingClientRect();
      const pos = { x: r.left - base.left, y: r.top - base.top };
      const key = el.dataset.flip as string;
      next.set(key, pos);
      const prev = positions.current.get(key);
      if (!prev || reduce || (prev.x === pos.x && prev.y === pos.y)) return;
      el.style.transition = 'none';
      el.style.transform = `translate(${prev.x - pos.x}px, ${prev.y - pos.y}px)`;
      requestAnimationFrame(() => {
        el.style.transition = `transform ${motion.durationNormal}ms ${motion.easeEnter}`;
        el.style.transform = '';
      });
    });
    positions.current = next;
  });

  // Lista exibida: itens atuais + os que estão saindo, cada um na posição que ocupava
  const shown: Array<{ item: MultiImageUploadItem; leaving: boolean }> = items.map((item) => ({ item, leaving: false }));
  [...ghosts].sort((a, b) => a.index - b.index).forEach(({ item, index }) => {
    shown.splice(Math.min(index, shown.length), 0, { item, leaving: true });
  });
  // Removeu pelo X: o foco vai para o quadro de adicionar (o X deixou de existir)
  const focusAdd = useRef(false);
  const addBtnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (focusAdd.current && !ghosts.length) { focusAdd.current = false; addBtnRef.current?.focus(); }
  }, [ghosts.length, items.length]);

  const helper = maxFiles != null ? `${helperText} · ${t.counter.replace('{count}', String(items.length)).replace('{max}', String(maxFiles))}` : helperText;

  return (
    <FormField label={label} optional={optional} helperText={helper} error={shownError} hideErrorIcon={false} className={className}>
      {(control) => (
        <>
          <input
            ref={addRef} type="file" multiple accept={accept} className={styles.input} tabIndex={-1} aria-hidden="true" disabled={disabled}
            onChange={(e) => { add(e.target.files); e.target.value = ''; }}
          />
          <input
            ref={replaceRef} type="file" accept={accept} className={styles.input} tabIndex={-1} aria-hidden="true" disabled={disabled}
            onChange={(e) => { if (replacing.current) replace(replacing.current, e.target.files); replacing.current = null; e.target.value = ''; }}
          />
          <ul ref={gridRef} className={styles.grid} aria-label={label}>
            {shown.map(({ item, leaving }) => {
              const status = item.uploadStatus ?? 'uploaded';
              const isPdf = /\.pdf$/i.test(item.fileName);
              const uploading = status === 'uploading';
              if (leaving) {
                return (
                  <li
                    key={item.id} className={cx(styles.cell, styles.cellLeaving)} aria-hidden="true"
                    data-flip={item.id} data-leaving=""
                    // Fora do fluxo, no ponto em que estava: os demais já ocupam o espaço enquanto ele some
                    style={{ position: 'absolute', left: positions.current.get(item.id)?.x ?? 0, top: positions.current.get(item.id)?.y ?? 0 }}
                  >
                    <span className={styles.tile}>
                      {item.previewUrl && !isPdf
                        ? <img src={item.previewUrl} alt="" className={styles.img} />
                        : <span className={styles.placeholder}>{isPdf ? <FilePdf size={28} /> : <Image size={28} />}</span>}
                    </span>
                  </li>
                );
              }
              return (
                <li key={item.id} className={styles.cell} data-flip={item.id}>
                  <Tooltip content={t.replace}>
                    <button
                      type="button"
                      className={cx(styles.tile, status === 'failed' && styles.tileFailed, dragOver === item.id && styles.dragging)}
                      disabled={disabled || uploading}
                      onClick={() => pickReplace(item.id)}
                      aria-label={`${t.replace}: ${item.fileName}`}
                      {...dragProps(item.id, (files) => replace(item.id, files))}
                    >
                      {item.previewUrl && !isPdf
                        ? <img src={item.previewUrl} alt="" className={styles.img} />
                        : <span className={styles.placeholder} aria-hidden="true">{isPdf ? <FilePdf size={28} /> : <Image size={28} />}</span>}
                      {uploading && (
                        <span
                          className={cx(styles.track, item.progress == null && styles.indeterminate)}
                          role="progressbar" aria-label={item.fileName} aria-valuemin={0} aria-valuemax={100}
                          aria-valuenow={item.progress == null ? undefined : Math.round(item.progress)}
                        >
                          <span className={styles.fill} style={item.progress == null ? undefined : { width: `${Math.min(Math.max(item.progress, 0), 100)}%` }} />
                        </span>
                      )}
                      {status === 'failed' && (
                        <span className={styles.failedBadge}><Warning size={14} aria-hidden="true" />{t.failed}</span>
                      )}
                    </button>
                  </Tooltip>
                  <span className={styles.removeWrap}>
                    <Tooltip content={uploading ? t.cancel : t.remove}>
                      <button
                        type="button" className={styles.remove} disabled={disabled}
                        onClick={() => { setLocalError(undefined); focusAdd.current = true; onRemove(item.id); }}
                        aria-label={`${uploading ? t.cancel : t.remove}: ${item.fileName}`}
                      >
                        <X size={14} weight="bold" aria-hidden="true" />
                      </button>
                    </Tooltip>
                  </span>
                </li>
              );
            })}
            {!full && (
              <li className={styles.cell} data-flip="add">
                <button
                  {...control}
                  ref={addBtnRef}
                  // Nome inclui o texto visível (WCAG 2.5.3) e o rótulo do campo
                  aria-label={`${t.add}: ${label}`}
                  type="button"
                  className={cx(styles.tile, styles.addTile, dragOver === 'add' && styles.dragging, shownError && styles.invalid)}
                  disabled={disabled}
                  onClick={() => addRef.current?.click()}
                  {...dragProps('add', add)}
                >
                  <Plus size={24} aria-hidden="true" />
                  <span className={styles.addText}>{t.add}</span>
                </button>
              </li>
            )}
          </ul>
        </>
      )}
    </FormField>
  );
}
