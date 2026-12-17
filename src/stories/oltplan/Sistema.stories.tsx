import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from '../../index';
import { PrototypeNav } from '../../prototype/PrototypeNav';
import type { ProtoConfig } from '../../prototype/types';
import { Sistema } from './Sistema';
import { jornadas as jConta } from './modulos/conta/jornadas';
import { jornadas as jFin } from './modulos/financeiro/jornadas';
import { jornadas as jGestao } from './modulos/gestao/jornadas';
import { jornadas as jVendas } from './modulos/vendas/jornadas';
import { notas as nConta } from './modulos/conta/notas';
import { notas as nFin } from './modulos/financeiro/notas';
import { notas as nGestao } from './modulos/gestao/notas';
import { notas as nVendas } from './modulos/vendas/notas';
import { jornadas as jNotif } from './modulos/notificacoes/jornadas';
import { notas as nNotif } from './modulos/notificacoes/notas';
import { notasAcesso } from './modulos/notasAcesso';
import { jornadas as jNav } from './modulos/hubs/jornadas';
import { notas as nNav } from './modulos/hubs/notas';
import { jornadas as jAdmin } from './modulos/admin/jornadas';
import { jornadas as jSite } from './modulos/site/jornadas';
import { notas as nSite } from './modulos/site/notas';
import { comEpicos } from './modulos/epicos';
import { notas as nAdmin } from './modulos/admin/notas';

const meta: Meta = {
  title: 'OltPlan/Sistema',
  id: 'oltplan-sistema',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: { layout: 'fullscreen' },
};

const c = (nome: string) => `oltplan-cliente--${nome}`;

const oltplanConfig: ProtoConfig = {
  title: 'OltPlan',
  defaultDevice: 'mobile',
  audiences: [{ id: 'cliente', label: 'Cliente' }, { id: 'admin', label: 'Admin' }, { id: 'site', label: 'Site' }],
  profiles: {
    for: 'cliente', label: 'Perfil do cliente', default: 'ambos',
    options: [{ id: 'mei', label: 'MEI' }, { id: 'empregador', label: 'Só empregador' }, { id: 'ambos', label: 'MEI e empregador' }],
  },
  notes: [...notasAcesso, ...nVendas, ...nFin, ...nGestao, ...nConta, ...nNotif, ...nNav, ...nAdmin, ...nSite] as unknown as ProtoConfig['notes'],
  journeys: [
    {
      id: 'cadastro', audience: 'cliente',
      label: 'Cliente · Login e cadastro',
      items: [
        { id: 'splash', label: 'Splash (apenas app)', storyId: c('splash-tela') },
        {
          id: 'epico-login', label: 'Login', type: 'flow',
          screens: [
            { id: 'login', label: 'Login', storyId: c('login-tela'), variants: [{ id: 'web', label: 'Web (com Lembrar-me)', storyId: c('login-web') }, { id: 'erro', label: 'Erro de credenciais', storyId: c('login-erro') }] },
          ],
        },
        {
          id: 'epico-cadastro', label: 'Cadastro do usuário', type: 'flow',
          screens: [
            { id: 'cad-perfil', label: 'Escolha do perfil', storyId: c('cadastro-perfil'), variants: [{ id: 'erro', label: 'Sem escolha', storyId: c('cadastro-perfil-erro') }] },
            { id: 'cad-dados', label: 'Dados pessoais e da empresa', storyId: c('cadastro-dados'), variants: [{ id: 'erros', label: 'Com erros', storyId: c('cadastro-dados-erro') }, { id: 'invalidos', label: 'CPF e CNPJ inválidos', storyId: c('cadastro-dados-invalidos') }] },
            { id: 'cad-codigo', label: 'Confirmação do e-mail', storyId: c('cadastro-codigo'), variants: [{ id: 'incorreto', label: 'Código incorreto', storyId: c('cadastro-codigo-incorreto') }, { id: 'expirado', label: 'Código expirado', storyId: c('cadastro-codigo-expirado') }, { id: 'tentativas', label: 'Muitas tentativas', storyId: c('cadastro-codigo-tentativas') }, { id: 'erro', label: 'Erro ao validar', storyId: c('cadastro-codigo-erro') }] },
            { id: 'cad-plano', label: 'Seleção de planos', storyId: c('cadastro-plano'), variants: [{ id: 'anual', label: 'Cobrança anual', storyId: c('cadastro-plano-anual') }, { id: 'erro', label: 'Sem plano escolhido', storyId: c('cadastro-plano-erro') }] },
            { id: 'cad-contratar', label: 'Resumo e pagamento', storyId: c('cadastro-contratar'), variants: [{ id: 'erros', label: 'Com erros', storyId: c('cadastro-contratar-erro') }] },
          ],
        },
        {
          id: 'epico-recuperar', label: 'Recuperar senha', type: 'flow',
          screens: [
            { id: 'rec-email', label: 'Informar e-mail', storyId: c('recuperar-senha'), variants: [{ id: 'obrigatorio', label: 'Campo obrigatório', storyId: c('recuperar-obrigatorio') }, { id: 'invalido', label: 'E-mail inválido', storyId: c('recuperar-invalido') }, { id: 'erro', label: 'Erro ao enviar', storyId: c('recuperar-erro-envio') }] },
            { id: 'rec-codigo', label: 'Código de verificação', storyId: c('recuperar-codigo'), variants: [{ id: 'incorreto', label: 'Código incorreto', storyId: c('recuperar-codigo-incorreto') }, { id: 'expirado', label: 'Código expirado', storyId: c('recuperar-codigo-expirado') }, { id: 'tentativas', label: 'Muitas tentativas', storyId: c('recuperar-codigo-tentativas') }, { id: 'erro', label: 'Erro ao validar', storyId: c('recuperar-codigo-erro') }] },
            { id: 'rec-nova', label: 'Criar nova senha', storyId: c('recuperar-nova-senha'), variants: [{ id: 'obrigatorio', label: 'Campos obrigatórios', storyId: c('recuperar-nova-senha-obrigatorio') }, { id: 'criterios', label: 'Critérios não atendidos', storyId: c('recuperar-nova-senha-criterios') }, { id: 'diferentes', label: 'Senhas diferentes', storyId: c('recuperar-nova-senha-diferentes') }, { id: 'erro', label: 'Erro ao salvar', storyId: c('recuperar-nova-senha-erro') }] },
            { id: 'rec-login', label: 'Login com aviso de senha alterada', storyId: c('login-senha-alterada') },
          ],
        },
      ],
    },
    {
      id: 'inicio', audience: 'cliente',
      label: 'Cliente · Início',
      items: [
        {
          id: 'inicio-mei', label: 'Indicadores da empresa', storyId: c('inicio-mei'),
          variants: [{ id: 'cad-incompleto', label: 'Cadastro a completar', storyId: c('inicio-cadastro-incompleto') }, { id: 'cad-parcial', label: 'Cadastro parcialmente completo', storyId: c('inicio-cadastro-parcial') }, { id: 'pos-completar', label: 'Completar cadastro (por grupos)', storyId: c('completar-cadastro') }, { id: 'erros', label: 'Completar · dados pessoais com erros', storyId: c('completar-cadastro-erro') }, { id: 'mei', label: 'Completar · dados do MEI com erros', storyId: c('completar-cadastro-empresa-erro') }, { id: 'trab', label: 'Completar · local de trabalho com erros', storyId: c('completar-cadastro-trabalho-erro') }],
        },
      ],
    },
    ...(jNotif as unknown as ProtoConfig['journeys']),
    ...(jNav as unknown as ProtoConfig['journeys']),
    ...(comEpicos(jVendas) as unknown as ProtoConfig['journeys']),
    ...(comEpicos(jFin) as unknown as ProtoConfig['journeys']),
    ...(comEpicos(jGestao) as unknown as ProtoConfig['journeys']),
    ...(comEpicos(jConta) as unknown as ProtoConfig['journeys']),
    ...(comEpicos(jAdmin) as unknown as ProtoConfig['journeys']),
    ...jSite,
  ],
};

export default meta;
type Story = StoryObj;

/** O produto sozinho: começa no login (com cadastro e recuperação de senha) e abre a área logada. Dados fictícios. */
export const ProdutoCompleto: Story = { name: 'Produto (do login ao início)', render: () => <Sistema /> };
export const ProdutoLogadoMEI: Story = { name: 'Produto logado · MEI', render: () => <Sistema comecarLogado perfisIniciais={['mei']} /> };
export const ProdutoLogadoEmpregador: Story = { name: 'Produto logado · Empregador', render: () => <Sistema comecarLogado perfisIniciais={['empregador']} /> };
export const ProdutoLogadoAmbos: Story = { name: 'Produto logado · MEI e empregador', render: () => <Sistema comecarLogado perfisIniciais={['mei', 'empregador']} /> };

/** Navegador de Protótipo do OltPlan (kit de validação, não faz parte do produto). */
export const Prototipo: Story = { name: 'Navegador de protótipo', render: () => <PrototypeNav config={oltplanConfig} /> };
