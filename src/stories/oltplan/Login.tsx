/**
 * Login do OltPlan: primeira tela do app. Entrada por e-mail e senha. Sem conta, vai para o cadastro.
 * Estrutura do card como na Nivelo: título e apoio, campos, "Lembrar-me" + "Esqueci minha senha", botão e,
 * no mesmo card, "Ainda não possui uma conta? Criar conta".
 * SIMULAÇÃO: qualquer e-mail válido com a senha de demonstração entra. Nada é enviado.
 */
import { FormEvent, useEffect, useState } from 'react';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import { Button, Card, Checkbox, Feedback, Input, Stack, useToast } from '../../index';
import { SENHA_EXEMPLO } from '../telas/acesso/AcessoTelas';
import { Logo } from './Logo';
import styles from './Acesso.module.css';

export interface LoginProps {
  onEntrar?: () => void;
  onCriarConta?: () => void;
  onEsqueci?: () => void;
  /** Abre já com o aviso de credenciais incorretas (revisão da tela de erro). */
  erroInicial?: boolean;
  /** Volta da recuperação de senha: mostra o aviso de sucesso. */
  senhaAlterada?: boolean;
  /** Mostra o layout da web (com “Lembrar-me”) mesmo em tela estreita: variante de revisão. */
  web?: boolean;
  /** Painel Admin: sem “Criar conta” e com texto próprio. */
  admin?: boolean;
}

export function Login({ onEntrar, onCriarConta, onEsqueci, erroInicial = false, senhaAlterada = false, web = false, admin = false }: LoginProps) {
  const toast = useToast();
  // Volta da recuperação de senha: aviso temporário no alto da tela, some sozinho
  useEffect(() => {
    if (senhaAlterada) toast.show({ type: 'success', title: 'Senha alterada com sucesso', message: 'Entre com a sua nova senha.' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [ver, setVer] = useState(false);
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState(erroInicial ? 'E-mail ou senha incorretos. Se esqueceu a senha, toque em “Esqueci minha senha”.' : '');
  const [carregando, setCarregando] = useState(false);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    if (!email.trim() || !senha) { setErro('Informe o e-mail e a senha.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(email) || senha !== SENHA_EXEMPLO) {
      setErro('E-mail ou senha incorretos. Se esqueceu a senha, toque em “Esqueci minha senha”.');
      return;
    }
    setErro('');
    setCarregando(true);
    window.setTimeout(() => { setCarregando(false); onEntrar?.(); }, 700);
  };

  return (
    <main className={`${styles.fundo} ${styles.login}`}>
      <div className={styles.coluna}>
        <Logo fundo="escuro" />
        <Card padding="lg">
          <Stack gap="lg">
            <div>
              <h1 className={styles.titulo}>{admin ? "Entrar no painel" : "Entrar"}</h1>
              <p className={styles.apoio}>{admin ? "Acesso da equipe do OltPlan." : "Acesse sua conta com seu e-mail e sua senha."}</p>
            </div>
                        {erro && <Feedback type="error" title="Não foi possível entrar" message={erro} />}
            <Stack gap="md">
            <form onSubmit={enviar} noValidate>
              <Stack gap="lg">
                <Stack gap="md">
                  <Input
                    label="E-mail" type="email" inputMode="email" autoComplete="username" placeholder="nome@exemplo.com"
                    value={email} onChange={(e) => { setEmail(e.target.value); setErro(''); }}
                  />
                  <Input
                    label="Senha" type={ver ? 'text' : 'password'} autoComplete="current-password" placeholder="Digite sua senha"
                    value={senha} onChange={(e) => { setSenha(e.target.value); setErro(''); }}
                    iconRight={ver ? <EyeSlash size={20} /> : <Eye size={20} />}
                    onIconRightClick={() => setVer((v) => !v)} iconRightLabel={ver ? 'Ocultar senha' : 'Mostrar senha'} iconRightPressed={ver}
                  />
                  <div className={`${styles.opcoes} ${web ? styles.web : ''}`}>
                    <div className={styles.lembrar}><Checkbox label="Lembrar-me" checked={lembrar} onChange={(e) => setLembrar(e.target.checked)} /></div>
                    <div className={styles.esqueci}>
                      <Button type="button" variant="ghost" size="sm" onClick={onEsqueci}>Esqueci minha senha</Button>
                    </div>
                  </div>
                </Stack>
                <Button type="submit" loading={carregando} loadingLabel="Entrando">Entrar</Button>
              </Stack>
            </form>
            {!admin && <p className={styles.criar}>
              <span>Ainda não possui uma conta?</span>
              <Button type="button" variant="ghost" size="sm" className={styles.criarLink} onClick={onCriarConta}>Criar conta</Button>
            </p>}
            </Stack>
          </Stack>
        </Card>
      </div>
    </main>
  );
}
