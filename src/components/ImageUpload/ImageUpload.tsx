import { DragEvent, ReactNode, useRef, useState, useEffect } from 'react';
import { ArrowClockwise, ArrowsClockwise, FilePdf, Warning, Image, ImageSquare, Trash, X } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import { FormField } from '../FormField/FormField';
import { Spinner } from '../Spinner/Spinner';
import { Tooltip } from '../Tooltip/Tooltip';
import styles from './ImageUpload.module.css';

export interface ImageUploadLabels {
  /** Ação do estado vazio. */
  add: string;
  /** Botão de remover a imagem (nome acessível: “<remove>: <label>”). */
  remove: string;
  /** Botão de trocar o arquivo (`replaceable`; nome acessível: “<replace>: <label>”). */
  replace: string;
  /** Botão de cancelar o envio em andamento (nome acessível: “<cancel>: <label>”). */
  cancel: string;
  /** Botão de tentar o envio de novo após falha (nome acessível: “<retry>: <label>”). */
  retry: string;
  /** Prefixo do tamanho do arquivo (“Tamanho: 2,4 MB”). */
  size: string;
  /** Prefixo do formato do arquivo (“Formato: PFX”), usado com `fileFormat`. */
  format: string;
  /** Status de envio concluído. */
  uploaded: string;
  /** Status de envio com falha. */
  failed: string;
  /** Tempo restante; `{n}` é trocado pelos segundos. */
  secondsLeft: string;
  /** Texto exibido e anunciado durante o envio. */
  loading: string;
  /** Mensagem de formato inválido. */
  invalidType: string;
  /** Mensagem de arquivo acima do limite (só usada quando `maxSizeBytes` é informado). */
  tooLarge: string;
  /** `variant="dropzone"`: linha abaixo da ação (ex.: “ou clique para escolher”). Vazio = não aparece. */
  hint: string;
  /** `variant="dropzone"`: texto enquanto o arquivo é arrastado sobre a área. */
  dropHere: string;
}

const DEFAULT_LABELS: ImageUploadLabels = {
  add: 'Adicionar foto',
  remove: 'Remover foto',
  replace: 'Trocar foto',
  cancel: 'Cancelar envio',
  retry: 'Tentar novamente',
  size: 'Tamanho',
  format: 'Formato',
  uploaded: 'Enviado',
  failed: 'Falha no envio',
  secondsLeft: '{n} s restantes',
  loading: 'Enviando foto...',
  invalidType: 'Envie uma imagem JPG ou PNG',
  tooLarge: 'A imagem é maior que o tamanho permitido',
  hint: '',
  dropHere: 'Solte o arquivo para enviar',
};

export interface ImageUploadProps {
  /** Rótulo visível do campo (também nomeia as ações de trocar/remover). */
  label: string;
  /** Campo opcional: mostra “(opcional)” ao lado do rótulo. */
  optional?: boolean;
  /** Esconde o rótulo visível (o título do Card já nomeia o campo). Continua como nome acessível. Diga o que é opcional em `labels.add`/`helperText`. */
  hideLabel?: boolean;
  /** Texto auxiliar no estado vazio (ex.: formatos aceitos). Padrão: “JPG ou PNG”; ajuste junto com `accept`. */
  helperText?: string;
  /** Nome do arquivo atual; vazio = estado vazio. */
  fileName?: string;
  /** URL da miniatura (ex.: `URL.createObjectURL`). Sem ela, mostra um ícone de imagem no lugar. */
  previewUrl?: string;
  /** Chamado com o arquivo válido escolhido (ou solto) e com `null` ao remover. */
  onChange: (file: File | null) => void;
  /** Formato do arquivo, mostrado como “Formato: PFX” antes do tamanho (ex.: certificado, documento). */
  fileFormat?: string;
  /** Ícone do arquivo no lugar do ícone de imagem (ex.: certificado). PDF continua com o ícone de PDF. */
  fileIcon?: ReactNode;
  /** Tamanho do arquivo em bytes; aparece na linha “Tamanho: 2,4 MB”. */
  fileSize?: number;
  /**
   * Situação do envio do arquivo já escolhido (com `fileName`):
   * - `'uploading'`: barra de progresso + porcentagem e botão X para cancelar (`onCancel`).
   * - `'uploaded'` (padrão): “Enviado” e botão de remover (lixeira).
   * - `'failed'`: “Falha no envio”, botão de tentar de novo (`onRetry`) e remover.
   */
  uploadStatus?: 'uploading' | 'uploaded' | 'failed';
  /** Progresso do envio, de 0 a 100 (`uploadStatus="uploading"`). Sem valor, a barra fica indeterminada. */
  progress?: number;
  /** Segundos restantes (`uploadStatus="uploading"`); aparece como “25 s restantes”. */
  secondsLeft?: number;
  /** Cancela o envio em andamento (botão X). Sem ele, o botão não aparece. */
  onCancel?: () => void;
  /** Tenta enviar de novo após falha. Sem ele, o botão não aparece. */
  onRetry?: () => void;
  /** Idioma do formato do tamanho (ex.: 'pt-BR'). */
  locale?: string;
  /** Aguardando o envio/processamento antes de haver um arquivo (mostra “Enviando foto…”). Com arquivo, use `uploadStatus`. */
  loading?: boolean;
  /** Erro vindo de fora (ex.: servidor). Erros de formato/tamanho são tratados pelo componente. */
  error?: string;
  /**
   * Permite trocar o arquivo já enviado sem remover antes: mostra o botão “Trocar” (abre o seletor) e aceita
   * soltar um novo arquivo sobre o cartão. O novo arquivo passa pela mesma validação e chega em `onChange`.
   */
  replaceable?: boolean;
  /** Mostra o botão de remover (lixeira). Use `false` quando o arquivo é obrigatório e só pode ser trocado. Padrão: `true`. */
  removable?: boolean;
  /**
   * `compact` (padrão): faixa de uma linha, para formulários. `dropzone`: área maior e centralizada, com o ícone em destaque,
   * para quando enviar o arquivo é a tarefa principal da tela. O cartão do arquivo escolhido é o mesmo nas duas.
   */
  variant?: 'compact' | 'dropzone';
  /** Ícone do estado vazio no lugar do ícone de imagem (ex.: upload, certificado). */
  emptyIcon?: ReactNode;
  /** Desabilita a escolha, a troca e a remoção da imagem. */
  disabled?: boolean;
  /** Tipos aceitos no seletor e validados ao soltar. Padrão: JPG e PNG. Para aceitar PDF, inclua `application/pdf` (o cartão mostra o ícone de PDF). */
  accept?: string;
  /** Limite de tamanho em bytes. Sem valor, nenhum limite é validado (não invente limite que a regra de negócio não definiu). */
  maxSizeBytes?: number;
  /** Textos visíveis e de acessibilidade (i18n). Padrão em pt-BR. */
  labels?: Partial<ImageUploadLabels>;
  className?: string;
}

/** Tamanho legível (“2,4 MB”). */
function formatSize(bytes: number, locale: string): string {
  const fmt = (n: number, unit: string) => `${n.toLocaleString(locale, { maximumFractionDigits: 1 })} ${unit}`;
  if (bytes < 1024) return fmt(bytes, 'B');
  if (bytes < 1024 * 1024) return fmt(bytes / 1024, 'KB');
  return fmt(bytes / (1024 * 1024), 'MB');
}

/**
 * Upload de uma imagem, compacto: área clicável (e que aceita arrastar e soltar) no estado vazio; com o arquivo
 * escolhido mostra um cartão com miniatura, nome, “Tamanho · status” e, conforme `uploadStatus`, barra de progresso
 * com cancelar (X), lixeira para remover ou tentar de novo após falha. Compõe `FormField`.
 * A cor primária destaca só a ação e o progresso; fundo e borda são neutros.
 */
export function ImageUpload({
  label, optional, hideLabel, helperText = 'JPG ou PNG', fileName, previewUrl, onChange, fileSize, fileFormat, fileIcon, uploadStatus = 'uploaded', progress,
  secondsLeft, onCancel, onRetry, locale = 'pt-BR', loading = false, error, disabled = false, replaceable = false, removable = true,
  accept = 'image/png,image/jpeg', maxSizeBytes, labels, className, variant = 'compact', emptyIcon,
}: ImageUploadProps) {
  const zone = variant === 'dropzone';
  const t = { ...DEFAULT_LABELS, ...labels };
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string>();
  const [dragging, setDragging] = useState(false);
  const shownError = error ?? localError;
  const hasFile = !!fileName;
  const isPdf = !!fileName && /.pdf$/i.test(fileName);
  // Na falha, a ação é tentar de novo (ícone parecido): a troca volta depois do envio concluído.
  const canReplace = replaceable && hasFile && uploadStatus === 'uploaded';
  const types = accept.split(',').map((x) => x.trim());

  // Remoção animada: o cartão sai com fade (com uma cópia do que mostrava) e a área de adicionar volta com fade.
  const { closing: cardClosing } = usePresence(hasFile);
  const last = useRef<{ fileName?: string; previewUrl?: string; isPdf?: boolean }>({});
  if (hasFile) last.current = { fileName, previewUrl, isPdf };
  const appear = useRef(false);
  if (cardClosing) appear.current = true;
  // Removeu pelo botão: o foco vai para a área de adicionar (o botão de remover deixou de existir)
  const dropRef = useRef<HTMLButtonElement>(null);
  const focusDrop = useRef(false);
  const showDrop = !hasFile && !cardClosing && !loading;
  useEffect(() => {
    if (showDrop && focusDrop.current) { focusDrop.current = false; dropRef.current?.focus(); }
  }, [showDrop]);

  const pick = () => { if (!disabled && !loading) inputRef.current?.click(); };
  // `accept` aceita MIME (image/png, image/*) e extensões (.pfx): extensão vale mesmo quando o sistema não informa o MIME.
  const accepts = (file: File) => types.some((tp) => (
    tp.startsWith('.') ? file.name.toLowerCase().endsWith(tp.toLowerCase())
      : tp.endsWith('/*') ? file.type.startsWith(tp.slice(0, -1)) : file.type === tp
  ));
  const take = (file?: File) => {
    if (!file) return;
    if (!accepts(file)) { setLocalError(t.invalidType); return; }
    if (maxSizeBytes && file.size > maxSizeBytes) { setLocalError(t.tooLarge); return; }
    setLocalError(undefined);
    onChange(file);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled && !loading) take(e.dataTransfer.files?.[0]);
  };
  const onDrag = (e: DragEvent, on: boolean) => { e.preventDefault(); if (!disabled && !loading) setDragging(on); };

  return (
    <FormField label={hideLabel ? undefined : label} optional={hideLabel ? undefined : optional} error={shownError} hideErrorIcon={false} className={className}>
      {(control) => (
        <>
          <input
            ref={inputRef} type="file" accept={accept} className={styles.input} tabIndex={-1} aria-hidden="true" disabled={disabled}
            onChange={(e) => { take(e.target.files?.[0]); e.target.value = ''; }}
          />
          {cardClosing ? (
            <div className={cx(styles.box, styles.filled, styles.leaving)} aria-hidden="true">
              <span className={styles.thumb}>
                {last.current.previewUrl && !last.current.isPdf ? <img src={last.current.previewUrl} alt="" />
                  : last.current.isPdf ? <FilePdf size={24} /> : <Image size={24} />}
              </span>
              <span className={styles.meta}><span className={styles.name}>{last.current.fileName}</span></span>
            </div>
          ) : loading && !hasFile ? (
            <div className={cx(styles.box, styles.loading, zone && styles.zone)} aria-busy="true">
              <Spinner size="sm" label={t.loading} />
              <span className={styles.helper} aria-hidden="true">{t.loading}</span>
            </div>
          ) : hasFile ? (
            <div
              className={cx(styles.box, styles.filled, disabled && styles.disabled, canReplace && dragging && styles.dragging)}
              role="group" aria-label={label}
              {...(canReplace && {
                onDragEnter: (e: DragEvent) => onDrag(e, true), onDragOver: (e: DragEvent) => onDrag(e, true),
                onDragLeave: (e: DragEvent) => onDrag(e, false), onDrop,
              })}
            >
              <span className={styles.thumb}>
                {previewUrl && !isPdf ? <img src={previewUrl} alt="" />
                  : isPdf ? <FilePdf size={24} aria-hidden="true" /> : fileIcon ?? <Image size={24} aria-hidden="true" />}
              </span>
              <span className={styles.meta}>
                <span className={styles.name} title={fileName}>{fileName}</span>
                <span className={styles.status}>
                  {fileFormat && <span>{t.format}: {fileFormat}</span>}
                  {fileSize != null && <span>{t.size}: {formatSize(fileSize, locale)}</span>}
                  {uploadStatus === 'uploading' && secondsLeft != null && <span>{t.secondsLeft.replace('{n}', String(secondsLeft))}</span>}
                  {uploadStatus === 'uploaded' && <span role="status">{t.uploaded}</span>}
                  {uploadStatus === 'failed' && <span role="status" className={styles.failed}>{t.failed}</span>}
                </span>
                {uploadStatus === 'uploading' && (
                  <span className={styles.progressRow}>
                    <span
                      className={cx(styles.track, progress == null && styles.indeterminate)}
                      role="progressbar" aria-label={fileName} aria-valuemin={0} aria-valuemax={100}
                      aria-valuenow={progress == null ? undefined : Math.round(progress)}
                    >
                      <span className={styles.fill} style={progress == null ? undefined : { width: `${Math.min(Math.max(progress, 0), 100)}%` }} />
                    </span>
                    {progress != null && <span className={styles.percent} aria-hidden="true">{Math.round(progress)}%</span>}
                  </span>
                )}
              </span>
              <span className={styles.trailing}>
                {uploadStatus === 'uploading' ? (
                  onCancel && (
                    <Tooltip content={t.cancel}>
                      <button type="button" className={styles.iconBtn} disabled={disabled} onClick={onCancel} aria-label={`${t.cancel}: ${label}`}>
                        <X size={18} aria-hidden="true" />
                      </button>
                    </Tooltip>
                  )
                ) : (
                  <>
                    {uploadStatus === 'failed' && onRetry && (
                      <Tooltip content={t.retry}>
                        <button type="button" className={styles.iconBtn} disabled={disabled} onClick={onRetry} aria-label={`${t.retry}: ${label}`}>
                          <ArrowClockwise size={18} aria-hidden="true" />
                        </button>
                      </Tooltip>
                    )}
                    {canReplace && (
                      <Tooltip content={t.replace}>
                        <button type="button" className={styles.iconBtn} disabled={disabled} onClick={pick} aria-label={`${t.replace}: ${label}`}>
                          <ArrowsClockwise size={18} aria-hidden="true" />
                        </button>
                      </Tooltip>
                    )}
                    {removable && (
                      <Tooltip content={t.remove}>
                        <button
                          type="button" className={styles.iconBtn} disabled={disabled}
                          onClick={() => { setLocalError(undefined); focusDrop.current = true; onChange(null); }} aria-label={`${t.remove}: ${label}`}
                        >
                          <Trash size={18} aria-hidden="true" />
                        </button>
                      </Tooltip>
                    )}
                  </>
                )}
              </span>
            </div>
          ) : (
            <button
              {...control}
              ref={dropRef}
              type="button"
              className={cx(styles.box, styles.drop, zone && styles.zone, dragging && styles.dragging, shownError && styles.invalid, appear.current && styles.appear)}
              onAnimationEnd={() => { appear.current = false; }}
              disabled={disabled}
              onClick={pick}
              onDragEnter={(e) => onDrag(e, true)} onDragOver={(e) => onDrag(e, true)} onDragLeave={(e) => onDrag(e, false)} onDrop={onDrop}
            >
              <span className={styles.icon} aria-hidden="true">{shownError ? <Warning size={zone ? 28 : 24} /> : emptyIcon ?? <ImageSquare size={zone ? 28 : 24} />}</span>
              <span className={styles.texts}>
                <span className={styles.action}>{zone && dragging ? t.dropHere : t.add}</span>
                {zone && t.hint && !dragging && <span className={styles.hint}>{t.hint}</span>}
                <span className={styles.helper}>{helperText}</span>
              </span>
            </button>
          )}
        </>
      )}
    </FormField>
  );
}
