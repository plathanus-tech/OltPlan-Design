import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ToastProvider } from '../../index';
import { goToStory } from '../../prototype/navigate';
import { CodeScreen, NewPasswordScreen, RecoverScreen, type AcessoDados, type AcessoDestino } from '../telas/acesso/AcessoTelas';
import { Cadastro } from './Cadastro';
import { Complementar, gruposDe, type GrupoId } from './Complementar';
import { Login } from './Login';
import { Splash } from './Splash';
import { Dashboard } from './Dashboard';
import { ClienteShell } from './Shell';
import { Moldura } from './modulos/Moldura';
import { storyDaRota } from './modulos/storyDaRota';
import type { Perfil } from './mock';

const meta: Meta = {
  title: 'OltPlan/Cliente',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Área do cliente (MEI e/ou empregador doméstico), web e celular. **Todos os dados são fictícios** e as ' +
          'consultas (CNPJ na Receita) e o pagamento são **simulações**. A marca ainda não foi aplicada: vale o padrão da Base.\n\n' +
          '**Trocar o perfil:** na aba **Controls** do Storybook, o campo **perfil** alterna entre MEI, Empregador e Os dois.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<{ perfil: 'MEI' | 'Empregador' | 'Os dois' }>;

const PERFIS: Record<'MEI' | 'Empregador' | 'Os dois', Perfil[]> = {
  MEI: ['mei'], Empregador: ['empregador'], 'Os dois': ['mei', 'empregador'],
};


/** Ligações do login e do cadastro no navegador de protótipo: todo botão leva a uma tela. */
const INICIO_ID = 'oltplan-cliente--inicio-mei';
const LOGIN = {
  onEntrar: () => goToStory(INICIO_ID),
  onCriarConta: () => goToStory('oltplan-cliente--cadastro-perfil'),
  onEsqueci: () => goToStory('oltplan-cliente--recuperar-senha'),
};
const CAD = {
  onVoltarLogin: () => goToStory('oltplan-cliente--login-tela'),
  onConcluir: () => goToStory(INICIO_ID),
};

const PADRAO_PERFIL = { MEI: 'mei', Empregador: 'empregador', 'Os dois': 'ambos' } as const;
/** Início dentro da moldura do app: os atalhos, cards e abas levam às telas reais (protótipo navegável). */
function Painel({ perfil }: { perfil: keyof typeof PERFIS }) {
  return <Moldura rotas={{}} inicial="inicio" perfilPadrao={PADRAO_PERFIL[perfil]} />;
}

export const Inicio: Story = {
  name: 'Início',
  args: { perfil: 'MEI' },
  argTypes: {
    perfil: { control: 'inline-radio', options: ['MEI', 'Empregador', 'Os dois'], description: 'Perfil do cliente logado' },
  },
  render: ({ perfil }) => <Painel perfil={perfil} />,
};

/** Splash e, ao terminar, o login na mesma tela (sem recarregar a story). */
function SplashParaLogin() {
  const [fim, setFim] = useState(false);
  return fim ? <Login {...LOGIN} /> : <Splash onFim={() => setFim(true)} />;
}
export const SplashTela: Story = { name: 'Splash (apenas app)', render: () => <SplashParaLogin /> };
export const LoginTela: Story = { name: 'Login (primeira tela)', render: () => <Login {...LOGIN} /> };

/** Um perfil por story, para o Navegador de Protótipo (a árvore do protótipo aponta para estas). */
const fixo = (perfil: keyof typeof PERFIS, nome: string): Story => ({ name: nome, args: { perfil }, render: () => <Painel perfil={perfil} /> });
export const InicioMEI: Story = fixo('MEI', 'Início · MEI');
export const InicioEmpregador: Story = fixo('Empregador', 'Início · Empregador');
export const InicioAmbos: Story = fixo('Os dois', 'Início · MEI e empregador');

/* Variantes de erro e de perfil "ambos" (revisão no navegador de protótipo) */
export const LoginWeb: Story = { name: 'Login · Web (com Lembrar-me)', render: () => <Login {...LOGIN} web /> };
export const LoginErro: Story = { name: 'Login · Erro (credenciais incorretas)', render: () => <Login {...LOGIN} erroInicial /> };

/* Cadastro: confirmação do e-mail (código de 6 dígitos) */
export const CadastroCodigo: Story = { name: 'Cadastro · Código do e-mail', render: () => <Cadastro {...CAD} verificandoInicial /> };
export const CadastroCodigoIncorreto: Story = { name: 'Cadastro · Código · incorreto', render: () => <Cadastro {...CAD} verificandoInicial estadoCodigo="incorreto" /> };
export const CadastroCodigoExpirado: Story = { name: 'Cadastro · Código · expirado', render: () => <Cadastro {...CAD} verificandoInicial estadoCodigo="expirado" /> };
export const CadastroCodigoTentativas: Story = { name: 'Cadastro · Código · muitas tentativas', render: () => <Cadastro {...CAD} verificandoInicial estadoCodigo="tentativas" /> };
export const CadastroCodigoErro: Story = { name: 'Cadastro · Código · erro ao validar', render: () => <Cadastro {...CAD} verificandoInicial estadoCodigo="erro-validacao" /> };

/* Recuperar senha (só no protótipo: cada tela é uma story, o e-mail passa pela sessão) */
const ID: Record<AcessoDestino, string> = {
  login: 'oltplan-cliente--login-tela',
  'login-senha-alterada': 'oltplan-cliente--login-senha-alterada',
  recuperar: 'oltplan-cliente--recuperar-senha',
  codigo: 'oltplan-cliente--recuperar-codigo',
  'nova-senha': 'oltplan-cliente--recuperar-nova-senha',
};
const EMAIL_KEY = 'oltplan-proto-recuperar-email';
const emailSalvo = () => { try { return sessionStorage.getItem(EMAIL_KEY) || undefined; } catch { return undefined; } };
const nav = (to: AcessoDestino, dados?: AcessoDados) => {
  try { if (dados?.email) sessionStorage.setItem(EMAIL_KEY, dados.email); } catch { /* sem armazenamento */ }
  goToStory(ID[to]);
};
export const RecuperarSenha: Story = { name: 'Recuperar senha · E-mail', render: () => <RecoverScreen onNavigate={nav} /> };
export const RecuperarObrigatorio: Story = { name: 'Recuperar senha · E-mail · obrigatório', render: () => <RecoverScreen state="obrigatorio" onNavigate={nav} /> };
export const RecuperarInvalido: Story = { name: 'Recuperar senha · E-mail · inválido', render: () => <RecoverScreen state="invalido" onNavigate={nav} /> };
export const RecuperarErroEnvio: Story = { name: 'Recuperar senha · E-mail · erro ao enviar', render: () => <RecoverScreen state="erro-envio" onNavigate={nav} /> };
export const RecuperarCodigo: Story = { name: 'Recuperar senha · Código', render: () => <CodeScreen email={emailSalvo()} onNavigate={nav} /> };
export const RecuperarCodigoIncorreto: Story = { name: 'Recuperar senha · Código · incorreto', render: () => <CodeScreen state="incorreto" email={emailSalvo()} onNavigate={nav} /> };
export const RecuperarCodigoExpirado: Story = { name: 'Recuperar senha · Código · expirado', render: () => <CodeScreen state="expirado" email={emailSalvo()} onNavigate={nav} /> };
export const RecuperarCodigoTentativas: Story = { name: 'Recuperar senha · Código · muitas tentativas', render: () => <CodeScreen state="tentativas" email={emailSalvo()} onNavigate={nav} /> };
export const RecuperarCodigoErro: Story = { name: 'Recuperar senha · Código · erro ao validar', render: () => <CodeScreen state="erro-validacao" email={emailSalvo()} onNavigate={nav} /> };
export const RecuperarNovaSenha: Story = { name: 'Recuperar senha · Nova senha', render: () => <NewPasswordScreen onNavigate={nav} /> };
export const RecuperarNovaSenhaObrigatorio: Story = { name: 'Recuperar senha · Nova senha · obrigatório', render: () => <NewPasswordScreen state="obrigatorio" onNavigate={nav} /> };
export const RecuperarNovaSenhaCriterios: Story = { name: 'Recuperar senha · Nova senha · critérios', render: () => <NewPasswordScreen state="criterios" onNavigate={nav} /> };
export const RecuperarNovaSenhaDiferentes: Story = { name: 'Recuperar senha · Nova senha · diferentes', render: () => <NewPasswordScreen state="diferentes" onNavigate={nav} /> };
export const RecuperarNovaSenhaErro: Story = { name: 'Recuperar senha · Nova senha · erro ao salvar', render: () => <NewPasswordScreen state="erro-salvar" onNavigate={nav} /> };
export const LoginSenhaAlterada: Story = { name: 'Login · senha alterada', render: () => <Login {...LOGIN} senhaAlterada /> };

/* Novo fluxo: Perfil → Seus dados → Plano → Contratar → código do e-mail. O perfil dos passos seguintes vem do seletor do protótipo. */
const perfilUrl = (padrao: 'mei' | 'empregador' | 'ambos') => {
  const p = new URLSearchParams(window.location.search).get('perfil');
  return p === 'mei' || p === 'empregador' || p === 'ambos' ? p : padrao;
};
export const CadastroPerfil: Story = { name: 'Cadastro · 1 Perfil', render: () => <Cadastro {...CAD} /> };
export const CadastroPerfilErro: Story = { name: 'Cadastro · 1 Perfil · Erro', render: () => <Cadastro {...CAD} mostrarErros /> };
export const CadastroDados: Story = { name: 'Cadastro · 2 Seus dados', render: () => <Cadastro {...CAD} key={perfilUrl('mei')} etapaInicial={1} escolhaInicial={perfilUrl('mei')} /> };
export const CadastroDadosErro: Story = { name: 'Cadastro · 2 Seus dados · Erros', render: () => <Cadastro {...CAD} key={perfilUrl('mei')} etapaInicial={1} escolhaInicial={perfilUrl('mei')} mostrarErros /> };
export const CadastroDadosInvalidos: Story = { name: 'Cadastro · 2 Seus dados · CPF e CNPJ inválidos', render: () => <Cadastro {...CAD} key={perfilUrl('mei')} etapaInicial={1} escolhaInicial={perfilUrl('mei')} documentosInvalidos mostrarErros /> };
export const CadastroPlano: Story = { name: 'Cadastro · 3 Plano', render: () => <Cadastro {...CAD} etapaInicial={2} escolhaInicial={perfilUrl('mei')} /> };
export const CadastroPlanoAnual: Story = { name: 'Cadastro · 3 Plano · Cobrança anual', render: () => <Cadastro {...CAD} etapaInicial={2} escolhaInicial={perfilUrl('mei')} anualInicial /> };
export const CadastroPlanoErro: Story = { name: 'Cadastro · 3 Plano · Erro', render: () => <Cadastro {...CAD} etapaInicial={2} escolhaInicial={perfilUrl('mei')} mostrarErros /> };
export const CadastroContratar: Story = { name: 'Cadastro · 4 Contratar', render: () => <Cadastro {...CAD} key={perfilUrl('mei')} etapaInicial={3} escolhaInicial={perfilUrl('mei')} /> };
export const CadastroContratarErro: Story = { name: 'Cadastro · 4 Contratar · Erros', render: () => <Cadastro {...CAD} key={perfilUrl('mei')} etapaInicial={3} escolhaInicial={perfilUrl('mei')} mostrarErros /> };

/* Depois da compra: início com progresso do cadastro e complementação em grupos */
function AposCompra({ tela, feitos = [], erroEm }: { tela: 'inicio' | 'cadastro'; feitos?: GrupoId[]; erroEm?: GrupoId }) {
  const perfil = perfilUrl('mei');
  const perfis: Perfil[] = perfil === 'ambos' ? ['mei', 'empregador'] : [perfil];
  const [atual, setAtual] = useState(tela);
  const [feitosAgora, setFeitos] = useState<GrupoId[]>(feitos);
  return (
    <ClienteShell key={perfil + atual} ativo={atual} perfis={perfis} onNavigate={(id) => { if (id === 'cadastro' || id === 'inicio') setAtual(id); else { const s = storyDaRota(id); if (s) goToStory(s); } }}>
      {atual === 'cadastro'
        ? <Complementar perfis={perfis} feitos={feitosAgora} erroEm={erroEm} onSalvar={(id) => setFeitos((x) => [...new Set([...x, id])])} onNavigate={() => setAtual('inicio')} />
        : <Dashboard mei={perfis.includes('mei')} grupos={gruposDe(perfis)} feitos={feitosAgora} onNavigate={(id) => id === 'cadastro' && setAtual('cadastro')} />}
    </ClienteShell>
  );
}
export const InicioCadastroIncompleto: Story = { name: 'Início · cadastro incompleto', render: () => <AposCompra tela="inicio" /> };
export const InicioCadastroParcial: Story = { name: 'Início · cadastro parcial', render: () => <AposCompra tela="inicio" feitos={['pessoal']} /> };
export const CompletarCadastro: Story = { name: 'Completar cadastro', render: () => <AposCompra tela="cadastro" /> };
export const CompletarCadastroErro: Story = { name: 'Completar cadastro · Erros', render: () => <AposCompra tela="cadastro" erroEm="pessoal" /> };
export const CompletarCadastroEmpresaErro: Story = { name: 'Completar cadastro · Dados do MEI · Erros', render: () => <AposCompra tela="cadastro" feitos={['pessoal']} erroEm="empresa" /> };
export const CompletarCadastroTrabalhoErro: Story = { name: 'Completar cadastro · Local de trabalho · Erros', render: () => <AposCompra tela="cadastro" feitos={['pessoal']} erroEm="trabalho" /> };
