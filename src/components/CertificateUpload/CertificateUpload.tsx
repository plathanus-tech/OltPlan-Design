import { useEffect, useRef, useState } from 'react';
import { Certificate, Eye, EyeSlash, UploadSimple } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { ImageUpload } from '../ImageUpload/ImageUpload';
import { Input } from '../Input/Input';
import styles from './CertificateUpload.module.css';

export interface CertificateInfo {
  /** Nome do arquivo cadastrado (ex.: certificado_empresa.pfx). */
  fileName: string;
  /** Validade em ISO (AAAA-MM-DD); aparece como DD/MM/AAAA. */
  validUntil: string;
}

/** Falha de validação do certificado: `field` diz onde mostrar a mensagem (no arquivo ou na senha). */
export class CertificateError extends Error {
  field: 'file' | 'password';
  constructor(message: string, field: 'file' | 'password' = 'password') {
    super(message);
    this.field = field;
  }
}

export interface CertificateUploadLabels {
  title: string;
  subtitle: string;
  active: string;
  validUntil: string;
  replace: string;
  chooseFile: string;
  accepted: string;
  invalidType: string;
  removeFile: string;
  replaceFile: string;
  ready: string;
  validating: string;
  /** Variante dropzone: linha abaixo da ação. */
  dropHint: string;
  /** Variante dropzone: ação principal. */
  dropTitle: string;
  /** Variante dropzone em tela de toque (não há arrastar): ação principal. */
  dropTitleTouch: string;
  /** Variante dropzone: enquanto arrasta o arquivo. */
  dropHere: string;
  password: string;
  passwordHint: string;
  passwordRequired: string;
  showPassword: string;
  hidePassword: string;
  submit: string;
  cancel: string;
}

const DEFAULT_LABELS: CertificateUploadLabels = {
  title: 'Certificado digital A1',
  subtitle: 'Envie o certificado digital da empresa para habilitar sua utilização no sistema',
  active: 'Ativo',
  validUntil: 'Válido até',
  replace: 'Substituir certificado',
  chooseFile: 'Escolher arquivo ou arrastar até aqui',
  accepted: 'Formatos aceitos: .pfx e .p12',
  invalidType: 'Envie um arquivo .pfx ou .p12.',
  removeFile: 'Remover arquivo',
  replaceFile: 'Trocar arquivo',
  ready: 'Pronto para enviar',
  validating: 'Validando certificado',
  dropTitle: 'Arraste o arquivo do certificado até aqui',
  dropTitleTouch: 'Toque para escolher o arquivo do certificado',
  dropHint: 'ou clique para escolher no seu dispositivo',
  dropHere: 'Solte o certificado para continuar',
  password: 'Senha do certificado',
  passwordHint: 'Informe a senha do certificado digital',
  passwordRequired: 'Informe a senha do certificado.',
  showPassword: 'Mostrar senha',
  hidePassword: 'Ocultar senha',
  submit: 'Enviar certificado',
  cancel: 'Cancelar',
};

export interface CertificateUploadProps {
  /** Certificado já cadastrado: mostra o cartão compacto no lugar da área de upload. Sem ele, mostra o envio. */
  current?: CertificateInfo;
  /**
   * Valida e cadastra o certificado. Resolva com os dados do certificado cadastrado; rejeite com `CertificateError`
   * (ou `Error`) para mostrar o erro. O certificado atual só é trocado depois que isto resolve.
   */
  onSubmit: (file: File | null, password: string, fileName: string) => Promise<CertificateInfo>;
  /** Chamado depois que o certificado foi validado e cadastrado (ex.: mostrar um aviso). */
  onRegistered?: (info: CertificateInfo) => void;
  /** Esconde o título e o subtítulo do estado sem certificado (quando a página ou o modal já os mostram). */
  hideHeading?: boolean;
  headingLevel?: 2 | 3 | 4;
  /** Para stories e testes: começa com um arquivo já escolhido. */
  defaultFile?: { name: string; size: number };
  /** Para stories e testes: começa com este erro de validação (na senha, ou no arquivo se `defaultErrorField="file"`). */
  defaultError?: string;
  defaultErrorField?: 'file' | 'password';
  /** Para stories e testes: começa validando o arquivo. */
  defaultValidating?: boolean;
  /** Para stories e testes: começa já no fluxo de substituir. */
  defaultReplacing?: boolean;
  labels?: Partial<CertificateUploadLabels>;
  /** Área de envio grande (`ImageUpload variant="dropzone"`), para a página dedicada ao certificado. Padrão: compacta. */
  dropzone?: boolean;
  className?: string;
}

const extension = (name: string) => (/\.([a-z0-9]+)$/i.exec(name)?.[1] ?? '').toUpperCase();

/** DD/MM/AAAA a partir de AAAA-MM-DD, sem deslocar o dia pelo fuso. */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

/**
 * Certificado digital A1 (.pfx/.p12). Sem certificado: título, subtítulo, upload (`ImageUpload`, arrastar e soltar) e,
 * depois de escolher o arquivo, o campo de senha. Com certificado: cartão compacto (arquivo, validade, “Ativo”) e o botão
 * “Substituir certificado”. A troca só vale depois que o novo arquivo é validado com a senha; até lá o atual segue ativo.
 */
export function CertificateUpload({
  current, onSubmit, onRegistered, hideHeading = false, headingLevel = 2, defaultFile, defaultError, defaultErrorField = 'password',
  defaultValidating = false, defaultReplacing = false, labels, dropzone = false, className,
}: CertificateUploadProps) {
  const t = { ...DEFAULT_LABELS, ...labels };
  const [info, setInfo] = useState<CertificateInfo | undefined>(current);
  const [replacing, setReplacing] = useState(defaultReplacing);
  const [file, setFile] = useState<{ name: string; size: number; raw: File | null } | null>(defaultFile ? { ...defaultFile, raw: null } : null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(defaultErrorField === 'password' ? defaultError ?? '' : '');
  const [fileError, setFileError] = useState(defaultErrorField === 'file' ? defaultError ?? '' : '');
  const [validating, setValidating] = useState(defaultValidating);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  useEffect(() => { setInfo(current); }, [current]);

  const reset = () => { setFile(null); setPassword(''); setShowPassword(false); setPasswordError(''); setFileError(''); };
  const choose = (f: File | null) => {
    setPasswordError(''); setFileError('');
    if (!f) { reset(); return; }
    setFile({ name: f.name, size: f.size, raw: f });
  };
  const cancel = () => { reset(); setReplacing(false); };

  const submit = async () => {
    if (!file) return;
    if (!password) { setPasswordError(t.passwordRequired); return; }
    setPasswordError(''); setFileError('');
    setValidating(true);
    try {
      const result = await onSubmit(file.raw, password, file.name);
      if (!alive.current) return;
      setInfo(result);
      setReplacing(false);
      reset();
      onRegistered?.(result);
    } catch (e) {
      if (!alive.current) return;
      const message = e instanceof Error ? e.message : String(e);
      if (e instanceof CertificateError && e.field === 'file') setFileError(message); else setPasswordError(message);
    } finally {
      if (alive.current) setValidating(false);
    }
  };

  const Heading = `h${headingLevel}` as const;
  // Tela de toque não arrasta arquivos: a área diz só para tocar.
  const touch = typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches;

  const flow = (
    <div className={styles.flow}>
      <ImageUpload
        label={t.title} hideLabel
        accept=".pfx,.p12"
        helperText={t.accepted}
        variant={dropzone ? 'dropzone' : 'compact'}
        emptyIcon={dropzone ? <UploadSimple size={28} aria-hidden="true" /> : undefined}
        labels={{ hint: touch ? '' : t.dropHint, dropHere: t.dropHere, add: dropzone ? (touch ? t.dropTitleTouch : t.dropTitle) : t.chooseFile, remove: t.removeFile, replace: t.replaceFile, uploaded: t.ready, loading: t.validating, invalidType: t.invalidType }}
        fileName={file?.name} fileSize={file?.size} fileFormat={file ? extension(file.name) : undefined}
        fileIcon={<Certificate size={24} aria-hidden="true" />}
        uploadStatus={validating ? 'uploading' : 'uploaded'}
        replaceable removable={!validating} disabled={validating && !file}
        error={fileError || undefined}
        onChange={choose}
      />
      {file && (
        <>
          <Input
            label={t.password} type={showPassword ? 'text' : 'password'} autoComplete="off" value={password}
            helperText={t.passwordHint} error={passwordError || undefined} disabled={validating}
            iconRight={showPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
            onIconRightClick={() => setShowPassword((v) => !v)} iconRightLabel={showPassword ? t.hidePassword : t.showPassword} iconRightPressed={showPassword}
            onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
          />
          <div className={styles.actions}>
            {info && <Button type="button" variant="ghost" disabled={validating} onClick={cancel}>{t.cancel}</Button>}
            <Button type="button" loading={validating} loadingLabel={t.validating} onClick={submit}>{t.submit}</Button>
          </div>
        </>
      )}
      {!file && info && (
        <div className={styles.actions}>
          <Button type="button" variant="ghost" onClick={cancel}>{t.cancel}</Button>
        </div>
      )}
    </div>
  );

  // Certificado cadastrado: cartão compacto. Durante a troca, o certificado atual continua à vista e ativo.
  if (info) {
    return (
      <Card
        className={cx(styles.cardInfo, className)} padding="lg" compactHeader headingLevel={headingLevel}
        title={<span className={styles.cardTitle}>{t.title}<Badge status="success" dot>{t.active}</Badge></span>}
      >
        <div className={styles.cardBody}>
          <div className={styles.fileRow}>
            <span className={styles.fileIcon} aria-hidden="true"><Certificate size={24} /></span>
            <span className={styles.fileText}>
              <span className={styles.fileName} title={info.fileName}>{info.fileName}</span>
              <span className={styles.fileMeta}>{t.validUntil} {formatDate(info.validUntil)}</span>
            </span>
          </div>
          {replacing
            ? flow
            : <div className={styles.actions}><Button type="button" variant="secondary" onClick={() => setReplacing(true)}>{t.replace}</Button></div>}
        </div>
      </Card>
    );
  }

  return (
    <section className={cx(styles.root, className)}>
      {!hideHeading && (
        <header className={styles.heading}>
          <Heading className={styles.title}>{t.title}</Heading>
          <p className={styles.subtitle}>{t.subtitle}</p>
        </header>
      )}
      {flow}
    </section>
  );
}
