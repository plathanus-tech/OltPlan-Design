import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { ToastProvider } from '../../../../index';
import { Moldura } from '../Moldura';
import type { RotaCtx, Rotas } from '../tipos';
import { Assistente, EstadoAssistente } from './Assistente';
import { EstadoPerfil, Perfil } from './Perfil';
import { EstadoSenha, Senha } from './Senha';
import { EstadoTermos, Termos } from './Termos';
import { rotas } from './rotas';

const meta: Meta = {
  id: 'oltplan-cliente-conta',
  title: 'OltPlan/Cliente/Conta e assistente',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

/** Monta uma story que abre `id` com a variante pedida (as demais rotas continuam navegáveis). */
const tela = (nome: string, id: string, ativo: string, render: (c: RotaCtx) => ReactNode, perfil: 'mei' | 'empregador' | 'ambos' = 'mei'): Story => {
  const r: Rotas = { ...rotas, [id]: { ativo, render } };
  return { name: nome, render: () => <Moldura rotas={r} inicial={id} perfilPadrao={perfil} /> };
};
const assistente = (nome: string, e: EstadoAssistente, perfil: 'mei' | 'empregador' = 'mei') => tela(nome, 'assistente', 'assistente', (c) => <Assistente ctx={c} estado={e} />, perfil);
const perfil = (nome: string, e: EstadoPerfil, p: 'mei' | 'empregador' | 'ambos' = 'mei') => tela(nome, 'perfil', 'perfil', (c) => <Perfil ctx={c} estado={e} />, p);
const senha = (nome: string, e: EstadoSenha) => tela(nome, 'perfil-senha', 'perfil-senha', (c) => <Senha ctx={c} estado={e} />);
const termos = (nome: string, e: EstadoTermos, aba: 0 | 1 = 0) => tela(nome, 'termos', 'termos', (c) => <Termos ctx={c} estado={e} aba={aba} />);

export const AssistenteBoasVindas: Story = assistente('Assistente', 'vazio');
export const AssistenteConversa: Story = assistente('Assistente · conversa', 'conversa');
export const AssistenteDigitando: Story = assistente('Assistente · respondendo', 'digitando');
/** Demonstração que se joga sozinha (pergunta, resposta, recomeça). É a tela que aparece no celular da página inicial do site. */
export const AssistenteAnimado: Story = assistente('Assistente · demonstração animada', 'animado');
export const AssistenteFora: Story = assistente('Assistente · fora do assunto', 'fora');
export const AssistenteErro: Story = assistente('Assistente · erro', 'erro');
export const AssistenteCarregando: Story = assistente('Assistente · carregando', 'carregando');
export const AssistenteHistorico: Story = assistente('Assistente · histórico', 'historico');
/** Só empregador doméstico: dicas e respostas próprias. No navegador de protótipo, escolha o perfil "Empregador" para ver só este. */
export const AssistenteEmpregador: Story = assistente('Assistente · empregador doméstico', 'vazio', 'empregador');


export const PerfilPadrao: Story = perfil('Minha conta', 'padrao');
export const PerfilEmpregador: Story = perfil('Minha conta · empregador (local de trabalho)', 'padrao', 'ambos');
export const PerfilCarregando: Story = perfil('Minha conta · carregando', 'carregando');
export const PerfilComErros: Story = perfil('Minha conta · com erros', 'erros');
export const PerfilSalvo: Story = perfil('Minha conta · salvo', 'salvo');
export const PerfilErroAoSalvar: Story = perfil('Minha conta · erro ao salvar', 'erroSalvar');
/** Quem é só MEI escolhe "MEI e empregador": o plano atual não atende, então o fluxo segue para a mudança de plano. */
export const PerfilAlterarAdicionar: Story = perfil('Meu perfil · alterar perfis (adicionar, exige upgrade)', 'perfis', 'mei');
/** Quem tem os dois escolhe "Somente MEI": sem downgrade, com aviso do que deixa de estar disponível. */
export const PerfilAlterarRemover: Story = perfil('Meu perfil · alterar perfis (remover)', 'perfis-remover', 'ambos');
export const ContaExcluir: Story = perfil('Excluir conta · confirmação', 'excluir');
export const ContaExcluindo: Story = perfil('Excluir conta · excluindo', 'excluindo');
export const ContaExcluirErro: Story = perfil('Excluir conta · erro', 'excluirErro');
export const ContaExcluida: Story = perfil('Excluir conta · concluída', 'excluida');

export const SenhaPadrao: Story = senha('Alterar senha', 'padrao');
export const SenhaComErros: Story = senha('Alterar senha · com erros', 'erros');
export const SenhaErroAoSalvar: Story = senha('Alterar senha · erro ao salvar', 'erroSalvar');
export const SenhaSucesso: Story = senha('Alterar senha · sucesso', 'sucesso');

export const TermosPadrao: Story = termos('Termos de uso', 'padrao');
export const TermosPrivacidade: Story = termos('Política de privacidade', 'padrao', 1);
export const TermosCarregando: Story = termos('Termos · carregando', 'carregando');
export const TermosErro: Story = termos('Termos · erro', 'erro');
