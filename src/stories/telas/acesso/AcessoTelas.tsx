/**
 * Telas-modelo da jornada de ACESSO: login → recuperar senha → código de verificação → criar nova senha → login
 * (com o aviso "Senha alterada com sucesso"). Existe em quase todo produto: copie, ajuste textos e visual ao
 * projeto e ligue `onNavigate` ao roteador. Só usam componentes da Base. Não dependem do kit de protótipo.
 *
 * Cada tela recebe `state` para abrir direto num estado (o protótipo mostra cada um como variante).
 * Regras de negócio (validade do código, tentativas, política de senha) ficam nas notas do protótipo, não aqui.
 */
import { ClipboardEvent, FormEvent, KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import { PasswordStrength } from '../../../components/PasswordStrength/PasswordStrength';
import { Badge } from '../../../components/Badge/Badge';
import { Button } from '../../../components/Button/Button';
import { Card } from '../../../components/Card/Card';
import { Feedback } from '../../../components/Feedback/Feedback';
import { readingDuration } from '../../../components/Toast/Toast';
import { FormField, fieldControlClass } from '../../../components/FormField/FormField';
import { Input } from '../../../components/Input/Input';
import { Stack } from '../../../components/Stack/Stack';
import { useToast } from '../../../components/Toast/Toast';
import { cx } from '../../../utils/cx';
import { Logo } from '../../oltplan/Logo';
import marca from '../../oltplan/Acesso.module.css';
import styles from './Acesso.module.css';

export type AcessoDestino = 'login' | 'login-senha-alterada' | 'recuperar' | 'codigo' | 'nova-senha';
/** Dados que uma tela passa para a próxima (ex.: o e-mail informado na recuperação vai para a tela do código). */
export interface AcessoDados { email?: string }
interface TelaProps { onNavigate?: (to: AcessoDestino, dados?: AcessoDados) => void }

// ── Valores de exemplo (só para testar as telas) ────────────────────────
/** Senha aceita no login. */
export const SENHA_EXEMPLO = 'Senha@123';
/** Único código aceito na verificação. */
export const CODIGO_EXEMPLO = '111111';

const EMAIL_PADRAO = 'maria.souza@exemplo.com';
const CODE_LENGTH = 6;
const CODE_EXPIRY_SECONDS = 300;      // validade do código: 5 min
const RESEND_COOLDOWN_SECONDS = 30;   // intervalo mínimo entre reenvios
const MAX_ATTEMPTS = 5;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const required = (field: string) => `O campo ${field} é obrigatório`;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const mmss = (total: number) => {
  const s = Math.max(total, 0);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

/**
 * Mascara o e-mail para exibição, reconhecível para quem o digitou: 3 primeiros e último caractere do usuário e
 * 2 primeiros do domínio, com quantidade fixa de asteriscos (maria.souza@exemplo.com → mar****a@ex****.com).
 */
export function maskEmail(email: string) {
  const [user = '', domain = ''] = email.trim().split('@');
  const [host = '', ...ext] = domain.split('.');
  const maskedUser = user.length > 4 ? `${user.slice(0, 3)}****${user.slice(-1)}` : `${user.slice(0, 1)}****`;
  if (!host) return maskedUser;
  return `${maskedUser}@${host.slice(0, 2)}****${ext.length ? `.${ext.join('.')}` : ''}`;
}

/** Política de senha de exemplo: ajuste por projeto. */
export const PASSWORD_CRITERIA = [
  { id: 'length', label: 'Pelo menos 8 caracteres', test: (v: string) => v.length >= 8 },
  { id: 'upper', label: 'Uma letra maiúscula', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'Uma letra minúscula', test: (v: string) => /[a-z]/.test(v) },
  { id: 'number', label: 'Um número', test: (v: string) => /\d/.test(v) },
];

/** Erro de envio/validação do servidor: aparece como toast por um tempo de leitura confortável e some sozinho. */
function useErroToast(ativo: boolean, title: string, message: string) {
  const { show } = useToast();
  useEffect(() => {
    if (ativo) show({ type: 'error', title, message, duration: readingDuration(title, message) });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Mensagem de erro que diz só o que ainda falta na senha (ex.: “Ainda falta: uma letra maiúscula e um número.”). Vazia se atende a tudo. */
export function criteriosFaltando(v: string): string {
  const falta = PASSWORD_CRITERIA.filter((c) => !c.test(v)).map((c) => c.label.charAt(0).toLowerCase() + c.label.slice(1));
  if (falta.length === 0) return '';
  const lista = falta.length === 1 ? falta[0] : `${falta.slice(0, -1).join(', ')} e ${falta[falta.length - 1]}`;
  return `Ainda falta: ${lista}.`;
}

// ── Estrutura comum ─────────────────────────────────────────────────────
/**
 * Logo fora do cartão; cartão centralizado com título e subtítulo. Ao abrir a tela, o foco vai para o título,
 * a não ser que a tela já tenha posto o foco num campo (ex.: primeiro dígito do código).
 */
function AuthLayout({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!mainRef.current?.contains(document.activeElement)) titleRef.current?.focus();
  }, []);
  return (
    <main ref={mainRef} className={cx(styles.page, marca.fundo)}>
      <div className={styles.column}>
        <Stack gap="md" align="stretch">
          <div className={styles.logo}><Logo fundo="escuro" /></div>
          <Card padding="lg">
            <Stack gap="lg">
              <header>
                <h1 ref={titleRef} tabIndex={-1} className={styles.title}>{title}</h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
              </header>
              {children}
            </Stack>
          </Card>
        </Stack>
      </div>
    </main>
  );
}

/** Ícone de mostrar/ocultar senha (a senha nunca aparece por padrão). */
function eye(visible: boolean, toggle: () => void, name: string) {
  return {
    iconRight: visible ? <EyeSlash size={20} /> : <Eye size={20} />,
    onIconRightClick: toggle,
    iconRightLabel: visible ? `Ocultar ${name}` : `Mostrar ${name}`,
    iconRightPressed: visible,
  };
}

// ── 1. Login ────────────────────────────────────────────────────────────
export type LoginState = 'padrao' | 'obrigatorio' | 'invalido' | 'senha-alterada';
const INVALID_MESSAGE = 'E-mail ou senha incorretos. Esqueceu a sua senha? Clique em “Esqueci minha senha” para recuperá-la.';

export function LoginScreen({ state = 'padrao', persistentNotice = false, onNavigate }: TelaProps & {
  state?: LoginState;
  /**
   * Mantém o aviso "Senha alterada com sucesso" até a pessoa fechar. No produto fica `false` (o aviso some sozinho);
   * o protótipo usa `true` quando a variante é aberta direto, para o estado poder ser visto e validado.
   */
  persistentNotice?: boolean;
}) {
  const toast = useToast();
  const [mode, setMode] = useState<LoginState>(state);
  const [email, setEmail] = useState(state === 'invalido' ? EMAIL_PADRAO : '');
  const [password, setPassword] = useState(state === 'invalido' ? 'senha-exemplo' : '');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [entered, setEntered] = useState(false);
  const focusAfterSubmit = useRef(false);

  // Volta da recuperação de senha: aviso temporário, some sozinho
  useEffect(() => {
    if (state === 'senha-alterada') toast.show({ type: 'success', title: 'Senha alterada com sucesso', message: 'Faça login com sua nova senha.', ...(persistentNotice ? { duration: 0 } : {}) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Depois de enviar, o foco vai para o primeiro campo com erro
  useEffect(() => {
    if (!focusAfterSubmit.current) return;
    focusAfterSubmit.current = false;
    if (mode === 'obrigatorio' || mode === 'invalido') {
      document.getElementById(mode === 'obrigatorio' && email.trim() ? 'login-password' : 'login-email')?.focus();
    }
  }, [mode, email]);

  const invalid = mode === 'invalido';
  const emailError = mode === 'obrigatorio' && !email.trim() ? required('E-mail') : undefined;
  const passwordError = mode === 'obrigatorio' && !password ? required('Senha') : invalid ? INVALID_MESSAGE : undefined;
  const clearErrors = () => { if (mode !== 'padrao' && mode !== 'senha-alterada') setMode('padrao'); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setEntered(false);
    focusAfterSubmit.current = true;
    if (!email.trim() || !password) return setMode('obrigatorio');
    if (!isEmail(email) || password !== SENHA_EXEMPLO) return setMode('invalido');
    focusAfterSubmit.current = false;
    setMode('padrao');
    setLoading(true);
    await wait(900);
    setLoading(false);
    setEntered(true);
  };

  return (
    <AuthLayout title="Acesse sua conta" subtitle="Entre com seu e-mail e senha">
      {entered && <Feedback type="success" message="Exemplo: aqui o produto abriria a tela inicial." />}

      <form onSubmit={submit} noValidate>
        <Stack gap="lg">
          <Stack gap="md">
            <Input
              id="login-email" label="E-mail" type="email" name="email" inputMode="email" autoComplete="username"
              placeholder="nome@empresa.com" value={email} error={emailError}
              onChange={(e) => { setEmail(e.target.value); clearErrors(); }}
              {...(invalid ? { 'aria-invalid': true, 'aria-describedby': 'login-password-message' } : {})}
            />
            <Input
              id="login-password" label="Senha" type={showPassword ? 'text' : 'password'} name="password"
              autoComplete="current-password" value={password} error={passwordError}
              onChange={(e) => { setPassword(e.target.value); clearErrors(); }}
              {...eye(showPassword, () => setShowPassword((v) => !v), 'senha')}
            />
          </Stack>
          <Stack gap="md" align="stretch">
            <Button type="submit" loading={loading} loadingLabel="Entrando">Entrar</Button>
            <Button variant="ghost" onClick={() => onNavigate?.('recuperar')}>Esqueci minha senha</Button>
          </Stack>
        </Stack>
      </form>
    </AuthLayout>
  );
}

// ── 2. Recuperar senha (informar e-mail) ────────────────────────────────
export type RecoverState = 'padrao' | 'obrigatorio' | 'invalido' | 'erro-envio';

export function RecoverScreen({ state = 'padrao', onNavigate }: TelaProps & { state?: RecoverState }) {
  const [mode, setMode] = useState<RecoverState>(state);
  const [email, setEmail] = useState(state === 'invalido' ? 'maria@exemplo' : state === 'erro-envio' ? EMAIL_PADRAO : '');
  const [loading, setLoading] = useState(false);
  useErroToast(state === 'erro-envio', 'Não foi possível enviar o código de verificação', 'Tente novamente.');

  const error =
    mode === 'obrigatorio' && !email.trim() ? required('E-mail')
    : mode === 'invalido' && !isEmail(email) ? 'Informe um e-mail válido'
    : undefined;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setMode('obrigatorio'); document.getElementById('recover-email')?.focus(); return; }
    if (!isEmail(email)) { setMode('invalido'); document.getElementById('recover-email')?.focus(); return; }
    setMode('padrao');
    setLoading(true);
    await wait(900);
    setLoading(false);
    onNavigate?.('codigo', { email: email.trim() });
  };

  return (
    <AuthLayout title="Recuperar senha" subtitle="Informe seu e-mail para receber um código de verificação">
      <form onSubmit={submit} noValidate>
        <Stack gap="lg">
          <Input
            id="recover-email" label="E-mail" type="email" name="email" inputMode="email" autoComplete="username"
            placeholder="nome@empresa.com" value={email} error={error} disabled={loading}
            onChange={(e) => { setEmail(e.target.value); if (mode === 'obrigatorio' || mode === 'invalido') setMode('padrao'); }}
          />
          <Stack gap="md" align="stretch">
            <Button type="submit" loading={loading} loadingLabel="Enviando código">
              {mode === 'erro-envio' ? 'Tentar novamente' : 'Enviar código'}
            </Button>
            <Button variant="secondary" disabled={loading} onClick={() => onNavigate?.('login')}>Voltar para o login</Button>
          </Stack>
        </Stack>
      </form>
    </AuthLayout>
  );
}

// ── 3. Código de verificação (OTP) ──────────────────────────────────────
export type CodeState = 'padrao' | 'incorreto' | 'expirado' | 'tentativas' | 'erro-validacao';

/**
 * Seis caixas de um dígito, num grupo com nome acessível. A primeira recebe `autoComplete="one-time-code"`
 * (preenchimento automático do SMS/e-mail); colar o código inteiro em qualquer caixa preenche todas.
 * Setas movem entre as caixas; Backspace numa caixa vazia volta para a anterior.
 */
function CodeDigits({ digits, onChange, disabled, error }: {
  digits: string[]; onChange: (next: string[]) => void; disabled?: boolean; error?: string;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const focusDigit = (i: number) => refs.current[Math.min(Math.max(i, 0), CODE_LENGTH - 1)]?.focus();

  useEffect(() => { focusDigit(0); }, []);

  const setDigit = (i: number, raw: string) => {
    const v = raw.replace(/\D/g, '').slice(-1);
    onChange(digits.map((x, idx) => (idx === i ? v : x)));
    if (v) focusDigit(i + 1);
  };
  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Redigitar o mesmo número não dispara onChange: avança o foco mesmo assim
    if (/^\d$/.test(e.key) && digits[i] === e.key) { e.preventDefault(); focusDigit(i + 1); return; }
    if (e.key === 'Backspace' && !digits[i] && i > 0) { onChange(digits.map((x, idx) => (idx === i - 1 ? '' : x))); focusDigit(i - 1); }
    if (e.key === 'ArrowLeft') focusDigit(i - 1);
    if (e.key === 'ArrowRight') focusDigit(i + 1);
  };
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    onChange(Array.from({ length: CODE_LENGTH }, (_, i) => pasted[i] ?? ''));
    focusDigit(pasted.length);
  };

  return (
    <FormField id="otp" error={error}>
      {({ id, ...aria }) => (
        <div className={styles.otp} role="group" aria-label={`Código de verificação de ${CODE_LENGTH} dígitos`}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              id={i === 0 ? id : undefined}
              className={cx(fieldControlClass, styles.otpDigit)}
              type="text" inputMode="numeric" pattern="[0-9]*" maxLength={1}
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              aria-label={`Dígito ${i + 1} de ${CODE_LENGTH}`}
              value={d} disabled={disabled}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={onPaste}
              onFocus={(e) => e.target.select()}
              {...aria}
            />
          ))}
        </div>
      )}
    </FormField>
  );
}

/** `email`: o informado na tela anterior (o roteador do produto repassa). Aparece mascarado. */
export function CodeScreen({ state = 'padrao', email = EMAIL_PADRAO, onNavigate, contexto = 'recuperar', onVerificado, onVoltar }: TelaProps & {
  state?: CodeState; email?: string;
  /** `cadastro`: confirma o e-mail da conta nova; `recuperar`: segue para criar a nova senha. */
  contexto?: 'recuperar' | 'cadastro';
  /** Código correto (no cadastro, volta ao fluxo; sem isso, vai para “criar nova senha”). */
  onVerificado?: () => void;
  onVoltar?: () => void;
}) {
  const empty = () => Array<string>(CODE_LENGTH).fill('');
  const [mode, setMode] = useState<CodeState>(state);
  const [digits, setDigits] = useState<string[]>(
    state === 'incorreto' ? Array(CODE_LENGTH).fill('9') : state === 'erro-validacao' ? '123456'.split('') : empty(),
  );
  const [expiresIn, setExpiresIn] = useState(state === 'expirado' ? 0 : CODE_EXPIRY_SECONDS);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [justResent, setJustResent] = useState(false);
  const [loading, setLoading] = useState(false);
  const attempts = useRef(state === 'tentativas' ? MAX_ATTEMPTS : 0);
  useErroToast(state === 'expirado', 'Seu código expirou', 'Solicite um novo código para continuar.');
  useErroToast(state === 'tentativas', 'Você excedeu o número de tentativas', 'Solicite um novo código.');
  useErroToast(state === 'erro-validacao', 'Não foi possível validar o código no momento', 'Tente novamente.');

  const locked = mode === 'expirado' || mode === 'tentativas';
  const code = digits.join('');
  const complete = code.length === CODE_LENGTH;

  // Contagens regressivas: validade do código e intervalo de reenvio
  useEffect(() => {
    const id = window.setInterval(() => {
      setExpiresIn((s) => Math.max(s - 1, 0));
      setCooldown((s) => Math.max(s - 1, 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    if (expiresIn === 0 && !locked) setMode('expirado');
  }, [expiresIn, locked]);

  const reset = () => {
    attempts.current = 0;
    setDigits(empty());
    setExpiresIn(CODE_EXPIRY_SECONDS);
    setCooldown(RESEND_COOLDOWN_SECONDS);
    setMode('padrao');
    window.setTimeout(() => document.getElementById('otp')?.focus(), 0);
  };
  const resend = () => {
    if (cooldown > 0) return;
    reset();
    setJustResent(true);
    window.setTimeout(() => setJustResent(false), 2500);
  };
  const proceed = async () => {
    setLoading(true);
    await wait(600);
    if (onVerificado) onVerificado(); else onNavigate?.('nova-senha');
  };

  // Código correto completo (digitado ou colado): valida e avança sem precisar clicar
  useEffect(() => {
    if (code === CODIGO_EXEMPLO && !locked && !loading && mode !== 'erro-validacao') proceed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (locked) return reset();
    if (!complete) return;
    if (code === CODIGO_EXEMPLO) { proceed(); return; }
    attempts.current += 1;
    if (attempts.current >= MAX_ATTEMPTS) return setMode('tentativas');
    // Mantém o que foi digitado (marcado como erro); o foco volta ao primeiro dígito para corrigir
    setMode('incorreto');
    document.getElementById('otp')?.focus();
  };

  const onDigits = (next: string[]) => {
    setDigits(next);
    if (mode === 'incorreto' || mode === 'erro-validacao') setMode('padrao');
  };

  return (
    <AuthLayout
      title="Código de verificação"
      subtitle={contexto === 'cadastro'
        ? <>Enviamos um código de 6 dígitos para <strong>{maskEmail(email)}</strong> para confirmar que o e-mail é seu.</>
        : <>Se o e-mail estiver cadastrado, o código será enviado para <strong>{maskEmail(email)}</strong></>}
    >

      <form onSubmit={submit} noValidate>
        <Stack gap="lg">
          <Stack gap="md">
            <CodeDigits
              digits={digits} onChange={onDigits} disabled={locked || loading}
              error={mode === 'incorreto' ? 'Código incorreto. Verifique e tente novamente.' : undefined}
            />
            <Stack gap="xs" align="center">
              <p className={styles.text} role="timer">
                {expiresIn > 0
                  ? <>O código expira em {expiresIn <= 30 ? <Badge status="warning">{mmss(expiresIn)}</Badge> : <strong>{mmss(expiresIn)}</strong>}</>
                  : 'O código expirou'}
              </p>
              {/* Texto fixo, sem contagem visível: o intervalo segue controlado por `cooldown` */}
              {!justResent && cooldown > 0 && !locked && (
                <p className={styles.text}>Reenvio disponível após {RESEND_COOLDOWN_SECONDS} segundos</p>
              )}
              <div aria-live="polite">
                {justResent
                  ? <Badge status="success" dot>Código reenviado!</Badge>
                  : cooldown === 0 && !locked && <Button variant="ghost" size="sm" onClick={resend}>Não recebeu o código? Reenviar código</Button>}
              </div>
            </Stack>
          </Stack>

          <Stack gap="md" align="stretch">
            <Button type="submit" loading={loading} loadingLabel="Validando" disabled={!locked && !complete}>
              {locked ? 'Enviar novo código' : 'Continuar'}
            </Button>
            <Button variant="secondary" disabled={loading} onClick={() => (onVoltar ? onVoltar() : onNavigate?.('recuperar'))}>Voltar e alterar o e-mail</Button>
          </Stack>
        </Stack>
      </form>
    </AuthLayout>
  );
}

// ── 4. Criar nova senha ─────────────────────────────────────────────────
export type NewPasswordState = 'padrao' | 'obrigatorio' | 'criterios' | 'diferentes' | 'erro-salvar';

export function NewPasswordScreen({ state = 'padrao', onNavigate }: TelaProps & { state?: NewPasswordState }) {
  const [mode, setMode] = useState<NewPasswordState>(state);
  const [password, setPassword] = useState(
    state === 'criterios' ? 'abc' : state === 'diferentes' || state === 'erro-salvar' ? 'Segura@123' : '',
  );
  const [confirm, setConfirm] = useState(state === 'diferentes' ? 'Diferente@456' : state === 'erro-salvar' ? 'Segura@123' : '');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  useErroToast(state === 'erro-salvar', 'Não foi possível atualizar sua senha', 'Tente novamente.');

  const met = PASSWORD_CRITERIA.map((c) => c.test(password));
  const allMet = met.every(Boolean);
  const nivel = (!password ? 0 : Math.max(1, [met[0], met[1] && met[2], met[3], /[^A-Za-z0-9s]/.test(password) || password.length >= 12].filter(Boolean).length)) as 0 | 1 | 2 | 3 | 4;
  const showCriteriaErrors = mode === 'criterios';

  const passwordError =
    mode === 'obrigatorio' && !password ? required('Nova senha')
    : showCriteriaErrors && !allMet ? criteriosFaltando(password)
    : undefined;
  const confirmError =
    mode === 'obrigatorio' && !confirm ? required('Confirmar nova senha')
    : mode === 'diferentes' && password !== confirm ? 'As senhas informadas não coincidem'
    : undefined;

  const clearErrors = () => { if (mode === 'obrigatorio' || mode === 'criterios' || mode === 'diferentes') setMode('padrao'); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password || !confirm) {
      setMode('obrigatorio');
      document.getElementById(password ? 'confirm-password' : 'new-password')?.focus();
      return;
    }
    if (!allMet) { setMode('criterios'); document.getElementById('new-password')?.focus(); return; }
    if (password !== confirm) { setMode('diferentes'); document.getElementById('confirm-password')?.focus(); return; }
    setMode('padrao');
    setLoading(true);
    await wait(900);
    setLoading(false);
    // O sucesso aparece no login ("Senha alterada com sucesso"), sem tela extra
    onNavigate?.('login-senha-alterada');
  };

  return (
    <AuthLayout title="Criar nova senha" subtitle="Escolha uma senha segura para proteger sua conta">
      <form onSubmit={submit} noValidate>
        <Stack gap="lg">
          <Stack gap="md">
              <Input
                id="new-password" label="Nova senha" type={showPassword ? 'text' : 'password'} name="password"
                autoComplete="new-password" placeholder="Digite sua nova senha" helperText="Use 8 ou mais caracteres, com letra maiúscula, minúscula e número." value={password} disabled={loading}
                error={passwordError} onChange={(e) => { setPassword(e.target.value); clearErrors(); }}
                {...eye(showPassword, () => setShowPassword((v) => !v), 'senha')}
                {...(mode === 'diferentes' ? { 'aria-invalid': true, 'aria-describedby': 'confirm-password-message' } : {})}
              />
              <PasswordStrength level={nivel} />
            <Input
              id="confirm-password" label="Confirmar nova senha" type={showConfirm ? 'text' : 'password'} name="confirmPassword"
              autoComplete="new-password" placeholder="Digite a senha novamente" value={confirm} disabled={loading}
              error={confirmError} onChange={(e) => { setConfirm(e.target.value); clearErrors(); }}
              {...eye(showConfirm, () => setShowConfirm((v) => !v), 'confirmação de senha')}
            />
          </Stack>
          <Stack align="stretch">
            <Button type="submit" loading={loading} loadingLabel="Salvando">
              {mode === 'erro-salvar' ? 'Tentar novamente' : 'Criar nova senha'}
            </Button>
          </Stack>
        </Stack>
      </form>
    </AuthLayout>
  );
}
