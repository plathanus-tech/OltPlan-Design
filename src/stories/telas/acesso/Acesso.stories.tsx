import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from '../../../components/Toast/Toast';
import { goToStory } from '../../../prototype/navigate';
import { AcessoDados, AcessoDestino, CodeScreen, LoginScreen, NewPasswordScreen, RecoverScreen } from './AcessoTelas';

const meta: Meta = {
  title: 'Patterns/Telas/Acesso',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Jornada de acesso que existe em quase todo produto: **login → recuperar senha → código de verificação → criar nova senha → login** ' +
          '(com o aviso "Senha alterada com sucesso"). Telas-modelo feitas só com componentes da Base: copie, ajuste textos e visual ao ' +
          'projeto e ligue `onNavigate` ao roteador do produto. Cada tela recebe `state` para abrir num estado específico.\n\n' +
          '- **Segurança:** erro de login genérico (não revela se o e-mail existe); ' +
          'e-mail mascarado na tela do código, com a mesma mensagem exista ou não a conta; senha nunca visível por padrão.\n' +
          '- **Código:** 6 caixas, colar preenche todas, setas e Backspace navegam; a primeira caixa tem `autoComplete="one-time-code"`. ' +
          'Contador de validade, reenvio após 30 s e validação automática quando o código correto é completado.\n' +
          '- **Nova senha:** critérios atualizam enquanto a pessoa digita (ícone + texto, não só cor).\n' +
          '- **Para testar:** senha `Senha@123` entra; código `111111` é o único aceito.\n\n' +
          'Nestas stories, a navegação entre telas usa o **Navegador de Protótipo** (seção Protótipo · Validação). No produto, isso é o roteador.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** Story de cada destino (para o protótipo navegar entre as telas). */
const STORY: Record<AcessoDestino, string> = {
  login: 'patterns-telas-acesso--login',
  'login-senha-alterada': 'patterns-telas-acesso--login-senha-alterada',
  recuperar: 'patterns-telas-acesso--recuperar-senha',
  codigo: 'patterns-telas-acesso--codigo-verificacao',
  'nova-senha': 'patterns-telas-acesso--nova-senha',
};
/**
 * Só no protótipo: cada tela é uma story separada, então o e-mail digitado em "Recuperar senha" fica guardado na
 * sessão do navegador para a tela do código mostrá-lo. No produto, o roteador passa o dado de uma tela para a outra.
 */
const EMAIL_KEY = 'ds-prototipo-acesso-email';
const savedEmail = () => { try { return sessionStorage.getItem(EMAIL_KEY) || undefined; } catch { return undefined; } };
/** Marca que o login com o aviso veio do fluxo (aviso some sozinho, como no produto) e não da variante aberta direto. */
const FROM_FLOW_KEY = 'ds-prototipo-acesso-veio-do-fluxo';
// Guarda o horário da navegação (sem apagar na leitura: a story pode renderizar mais de uma vez)
const cameFromFlow = () => {
  try { return Date.now() - Number(sessionStorage.getItem(FROM_FLOW_KEY) ?? 0) < 5000; } catch { return false; }
};
const nav = (to: AcessoDestino, dados?: AcessoDados) => {
  try {
    if (dados?.email) sessionStorage.setItem(EMAIL_KEY, dados.email);
    if (to === 'login-senha-alterada') sessionStorage.setItem(FROM_FLOW_KEY, String(Date.now()));
  } catch { /* sem armazenamento */ }
  goToStory(STORY[to]);
};

// Login
export const Login: Story = { name: 'Login', render: () => <LoginScreen onNavigate={nav} /> };
export const LoginObrigatorio: Story = { name: 'Login · campos obrigatórios', render: () => <LoginScreen state="obrigatorio" onNavigate={nav} /> };
export const LoginInvalido: Story = { name: 'Login · e-mail ou senha incorretos', render: () => <LoginScreen state="invalido" onNavigate={nav} /> };
export const LoginSenhaAlterada: Story = { name: 'Login · senha alterada', render: () => <LoginScreen state="senha-alterada" persistentNotice={!cameFromFlow()} onNavigate={nav} /> };

// Recuperar senha
export const RecuperarSenha: Story = { name: 'Recuperar senha', render: () => <RecoverScreen onNavigate={nav} /> };
export const RecuperarObrigatorio: Story = { name: 'Recuperar senha · campo obrigatório', render: () => <RecoverScreen state="obrigatorio" onNavigate={nav} /> };
export const RecuperarInvalido: Story = { name: 'Recuperar senha · e-mail inválido', render: () => <RecoverScreen state="invalido" onNavigate={nav} /> };
export const RecuperarErroEnvio: Story = { name: 'Recuperar senha · erro ao enviar', render: () => <RecoverScreen state="erro-envio" onNavigate={nav} /> };

// Código de verificação
export const CodigoVerificacao: Story = { name: 'Código de verificação', render: () => <CodeScreen email={savedEmail()} onNavigate={nav} /> };
export const CodigoIncorreto: Story = { name: 'Código · incorreto', render: () => <CodeScreen state="incorreto" email={savedEmail()} onNavigate={nav} /> };
export const CodigoExpirado: Story = { name: 'Código · expirado', render: () => <CodeScreen state="expirado" email={savedEmail()} onNavigate={nav} /> };
export const CodigoTentativas: Story = { name: 'Código · muitas tentativas', render: () => <CodeScreen state="tentativas" email={savedEmail()} onNavigate={nav} /> };
export const CodigoErroValidacao: Story = { name: 'Código · erro ao validar', render: () => <CodeScreen state="erro-validacao" email={savedEmail()} onNavigate={nav} /> };

// Criar nova senha
export const NovaSenha: Story = { name: 'Criar nova senha', render: () => <NewPasswordScreen onNavigate={nav} /> };
export const NovaSenhaObrigatorio: Story = { name: 'Nova senha · campos obrigatórios', render: () => <NewPasswordScreen state="obrigatorio" onNavigate={nav} /> };
export const NovaSenhaCriterios: Story = { name: 'Nova senha · critérios não atendidos', render: () => <NewPasswordScreen state="criterios" onNavigate={nav} /> };
export const NovaSenhaDiferentes: Story = { name: 'Nova senha · senhas diferentes', render: () => <NewPasswordScreen state="diferentes" onNavigate={nav} /> };
export const NovaSenhaErroSalvar: Story = { name: 'Nova senha · erro ao salvar', render: () => <NewPasswordScreen state="erro-salvar" onNavigate={nav} /> };
