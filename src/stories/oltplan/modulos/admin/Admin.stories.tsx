import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { ToastProvider } from '../../../../index';
import { MolduraAdmin } from './MolduraAdmin';
import type { AdminCtx, AdminRotas } from './tipos';
import { SistemaAdmin } from './SistemaAdmin';
import { Painel } from './Painel';
import { ClienteDetalhe, Clientes } from './Clientes';
import { AssinaturaDetalhe, Assinaturas } from './Assinaturas';
import { PlanoForm, Planos } from './Planos';
import { CertificadoAdmin, ParceiroForm } from './Certificado';
import { ParceiroDetalhe } from './ParceiroDetalhe';
import { CategoriasFaq, Faq, FaqForm, TermosAdmin } from './Conteudo';
import { Parametros } from './Parametros';
import { ServicoNotaForm, ServicosNota } from './ServicosNota';
import { SenhaAdmin } from './Senha';
import { Login } from '../../Login';
import { CodeScreen, NewPasswordScreen, RecoverScreen } from '../../../telas/acesso/AcessoTelas';

const meta: Meta = {
  title: 'OltPlan/Admin',
  id: 'oltplan-admin',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
};
export default meta;
type Story = StoryObj;

/** Uma story = uma tela do Painel Admin, aberta na casca. */
const tela = (rota: string, ativo: string, render: (c: AdminCtx) => ReactNode): Story => {
  const r: AdminRotas = { [rota]: { ativo, render } };
  return { render: () => <MolduraAdmin rotas={r} inicial={rota} /> };
};

/* ---- Acesso (sem a casca) ---- */
export const AcessoLogin: Story = { name: 'Entrar', render: () => <Login admin web /> };
export const AcessoLoginErro: Story = { name: 'Entrar · credenciais incorretas', render: () => <Login admin web erroInicial /> };
export const AcessoRecuperar: Story = { name: 'Recuperar senha', render: () => <RecoverScreen /> };
export const AcessoCodigo: Story = { name: 'Recuperar senha · código', render: () => <CodeScreen /> };
export const AcessoNovaSenha: Story = { name: 'Recuperar senha · nova senha', render: () => <NewPasswordScreen /> };
export const ProdutoCompleto: Story = { name: 'Painel completo (navegável)', render: () => <SistemaAdmin /> };

/* ---- Dashboard (indicadores) ---- */
export const PainelPadrao: Story = { name: 'Dashboard', ...tela('admin-dashboard', 'admin-dashboard', (c) => <Painel ctx={c} />) };
export const PainelCarregando: Story = { name: 'Dashboard · carregando', ...tela('admin-dashboard', 'admin-dashboard', (c) => <Painel ctx={c} estado="carregando" />) };
export const PainelErro: Story = { name: 'Dashboard · erro', ...tela('admin-dashboard', 'admin-dashboard', (c) => <Painel ctx={c} estado="erro" />) };

/* ---- Listar e pesquisar clientes ---- */
export const ClientesLista: Story = { name: 'Clientes · lista', ...tela('admin-clientes', 'admin-clientes', (c) => <Clientes ctx={c} />) };
export const ClientesVazia: Story = { name: 'Clientes · vazia', ...tela('admin-clientes', 'admin-clientes', (c) => <Clientes ctx={c} estado="vazio" />) };
export const ClientesSemResultados: Story = { name: 'Clientes · sem resultados', ...tela('admin-clientes', 'admin-clientes', (c) => <Clientes ctx={c} estado="sem-resultados" />) };
export const ClientesCarregando: Story = { name: 'Clientes · carregando', ...tela('admin-clientes', 'admin-clientes', (c) => <Clientes ctx={c} estado="carregando" />) };
export const ClientesErro: Story = { name: 'Clientes · erro', ...tela('admin-clientes', 'admin-clientes', (c) => <Clientes ctx={c} estado="erro" />) };

/* ---- Detalhe do cliente ---- */
export const ClienteDetalhePadrao: Story = { name: 'Cliente · detalhe', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} />) };
export const ClienteAssinaturaAba: Story = { name: 'Cliente · assinatura e pagamentos', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="assinatura" />) };
export const ClienteEmpresaDivisao: Story = { name: 'Cliente · empresa com divisão do CNAE', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="empresa-divisao" />) };
export const ClienteAssinaturaCancelada: Story = { name: 'Cliente · assinatura cancelada', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="cancelada" />) };
export const ClienteAssinaturaCanceladaTextoLongo: Story = { name: 'Cliente · cancelada com texto longo', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="cancelada-texto-longo" />) };
export const ClienteSemAssinatura: Story = { name: 'Cliente · sem assinatura', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="sem-assinatura" />) };
export const ClienteDetalheCarregando: Story = { name: 'Cliente · carregando', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="carregando" />) };
export const ClienteDetalheErro: Story = { name: 'Cliente · erro', ...tela('admin-cliente-detalhe', 'admin-clientes', (c) => <ClienteDetalhe ctx={c} estado="erro" />) };

/* ---- Listar planos (ativar e inativar) ---- */
export const PlanosLista: Story = { name: 'Planos · lista', ...tela('admin-planos', 'admin-planos', (c) => <Planos ctx={c} />) };
export const PlanosVazia: Story = { name: 'Planos · vazia', ...tela('admin-planos', 'admin-planos', (c) => <Planos ctx={c} estado="vazio" />) };
export const PlanosCarregando: Story = { name: 'Planos · carregando', ...tela('admin-planos', 'admin-planos', (c) => <Planos ctx={c} estado="carregando" />) };
export const PlanosErro: Story = { name: 'Planos · erro', ...tela('admin-planos', 'admin-planos', (c) => <Planos ctx={c} estado="erro" />) };

/* ---- Editar plano (sem cadastro de plano novo; módulos só para consulta) ---- */
export const PlanoEditar: Story = { name: 'Plano · editar', ...tela('admin-plano-editar', 'admin-planos', (c) => <PlanoForm ctx={c} />) };
export const PlanoEditarErros: Story = { name: 'Plano · editar com erros', ...tela('admin-plano-editar', 'admin-planos', (c) => <PlanoForm ctx={c} estado="erros" />) };
export const PlanoEditarErroSalvar: Story = { name: 'Plano · erro ao salvar', ...tela('admin-plano-editar', 'admin-planos', (c) => <PlanoForm ctx={c} estado="erro-salvar" />) };
export const PlanoEditarCarregando: Story = { name: 'Plano · carregando', ...tela('admin-plano-editar', 'admin-planos', (c) => <PlanoForm ctx={c} estado="carregando" />) };

/* ---- Listar e filtrar assinaturas ---- */
export const AssinaturasLista: Story = { name: 'Assinaturas · lista', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} />) };
export const AssinaturasPendentes: Story = { name: 'Assinaturas · pagamento pendente', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="pendente" />) };
export const AssinaturasFalhas: Story = { name: 'Assinaturas · pagamento falhou', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="falhou" />) };
export const AssinaturasEstornadas: Story = { name: 'Assinaturas · estornos', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="estornado" />) };
export const AssinaturasCobrancaDetalhe: Story = { name: 'Assinaturas · detalhe da cobrança', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="detalhe" />) };
export const AssinaturasCobrancaEstorno: Story = { name: 'Assinaturas · detalhe de cobrança estornada', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="detalhe-estorno" />) };
export const AssinaturasVazia: Story = { name: 'Assinaturas · vazia', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="vazio" />) };
export const AssinaturasSemResultados: Story = { name: 'Assinaturas · sem resultados', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="sem-resultados" />) };
export const AssinaturasCarregando: Story = { name: 'Assinaturas · carregando', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="carregando" />) };
export const AssinaturasErro: Story = { name: 'Assinaturas · erro', ...tela('admin-assinaturas', 'admin-assinaturas', (c) => <Assinaturas ctx={c} estado="erro" />) };

/* ---- Detalhe da assinatura e cobranças ---- */
export const AssinaturaDetalhePadrao: Story = { name: 'Assinatura · detalhe', ...tela('admin-assinatura-detalhe', 'admin-assinaturas', (c) => <AssinaturaDetalhe ctx={c} />) };
export const AssinaturaDetalheCancelada: Story = { name: 'Assinatura · cancelada', ...tela('admin-assinatura-detalhe', 'admin-assinaturas', (c) => <AssinaturaDetalhe ctx={c} estado="cancelada" />) };
export const AssinaturaGatewayErro: Story = { name: 'Assinatura · erro no gateway', ...tela('admin-assinatura-detalhe', 'admin-assinaturas', (c) => <AssinaturaDetalhe ctx={c} estado="gateway-erro" />) };
export const AssinaturaDetalheCarregando: Story = { name: 'Assinatura · carregando', ...tela('admin-assinatura-detalhe', 'admin-assinaturas', (c) => <AssinaturaDetalhe ctx={c} estado="carregando" />) };
export const AssinaturaDetalheErro: Story = { name: 'Assinatura · erro', ...tela('admin-assinatura-detalhe', 'admin-assinaturas', (c) => <AssinaturaDetalhe ctx={c} estado="erro" />) };

/* ---- Parceiros de certificado ---- */
export const CertificadoParceiros: Story = { name: 'Certificado · parceiros', ...tela('admin-certificado', 'admin-certificado', (c) => <CertificadoAdmin ctx={c} />) };
export const CertificadoVazio: Story = { name: 'Certificado · sem parceiros', ...tela('admin-certificado', 'admin-certificado', (c) => <CertificadoAdmin ctx={c} estado="vazio" />) };
export const CertificadoAcessos: Story = { name: 'Certificado · acessos pelos links', ...tela('admin-certificado', 'admin-certificado', (c) => <CertificadoAdmin ctx={c} estado="acessos" />) };
export const CertificadoAcessosSemResultados: Story = { name: 'Certificado · acessos sem resultados', ...tela('admin-certificado', 'admin-certificado', (c) => <CertificadoAdmin ctx={c} estado="acessos-sem-resultados" />) };
export const CertificadoCarregando: Story = { name: 'Certificado · carregando', ...tela('admin-certificado', 'admin-certificado', (c) => <CertificadoAdmin ctx={c} estado="carregando" />) };
export const CertificadoErro: Story = { name: 'Certificado · erro', ...tela('admin-certificado', 'admin-certificado', (c) => <CertificadoAdmin ctx={c} estado="erro" />) };

/* ---- Detalhe do parceiro (acessos) ---- */
export const ParceiroDetalhePadrao: Story = { name: 'Parceiro · detalhe e acessos', ...tela('admin-parceiro-detalhe', 'admin-certificado', (c) => <ParceiroDetalhe ctx={c} />) };
export const ParceiroTodosAcessos: Story = { name: 'Parceiro · todos os acessos', ...tela('admin-parceiro-detalhe', 'admin-certificado', (c) => <ParceiroDetalhe ctx={c} estado="todos-acessos" />) };
export const ParceiroAcessosSemResultados: Story = { name: 'Parceiro · acessos sem resultados', ...tela('admin-parceiro-detalhe', 'admin-certificado', (c) => <ParceiroDetalhe ctx={c} estado="sem-resultados" />) };
export const ParceiroDetalheCarregando: Story = { name: 'Parceiro · carregando', ...tela('admin-parceiro-detalhe', 'admin-certificado', (c) => <ParceiroDetalhe ctx={c} estado="carregando" />) };
export const ParceiroDetalheErro: Story = { name: 'Parceiro · erro', ...tela('admin-parceiro-detalhe', 'admin-certificado', (c) => <ParceiroDetalhe ctx={c} estado="erro" />) };

/* ---- Cadastrar parceiro ---- */
export const ParceiroNovo: Story = { name: 'Parceiro · novo', ...tela('admin-parceiro-novo', 'admin-certificado', (c) => <ParceiroForm ctx={c} />) };
export const ParceiroNovoErros: Story = { name: 'Parceiro · novo com erros', ...tela('admin-parceiro-novo', 'admin-certificado', (c) => <ParceiroForm ctx={c} estado="erros" />) };
export const ParceiroNovoErroSalvar: Story = { name: 'Parceiro · erro ao salvar', ...tela('admin-parceiro-novo', 'admin-certificado', (c) => <ParceiroForm ctx={c} estado="erro-salvar" />) };

/* ---- Editar parceiro ---- */
export const ParceiroEditar: Story = { name: 'Parceiro · editar', ...tela('admin-parceiro-editar', 'admin-certificado', (c) => <ParceiroForm ctx={c} editar />) };

/* ---- Perguntas frequentes ---- */
/* ---- Parâmetros › Serviços (catálogo da LC 116 para a nota fiscal) ---- */
export const ServicosNotaLista: Story = { name: 'Serviços · lista', ...tela('admin-servicos-nota', 'admin-servicos-nota', (c) => <ServicosNota ctx={c} />) };
export const ServicosNotaCarregando: Story = { name: 'Serviços · carregando', ...tela('admin-servicos-nota', 'admin-servicos-nota', (c) => <ServicosNota ctx={c} estado="carregando" />) };
export const ServicosNotaErro: Story = { name: 'Serviços · erro', ...tela('admin-servicos-nota', 'admin-servicos-nota', (c) => <ServicosNota ctx={c} estado="erro" />) };
export const ServicoNotaNovo: Story = { name: 'Serviço · novo', ...tela('admin-servico-nota-novo', 'admin-servicos-nota', (c) => <ServicoNotaForm ctx={c} />) };
export const ServicoNotaNovoErros: Story = { name: 'Serviço · com erros', ...tela('admin-servico-nota-novo', 'admin-servicos-nota', (c) => <ServicoNotaForm ctx={c} estado="erros" />) };
export const ServicoNotaEditar: Story = { name: 'Serviço · editar', ...tela('admin-servico-nota-editar', 'admin-servicos-nota', (c) => <ServicoNotaForm ctx={c} editar />) };

export const FaqLista: Story = { name: 'Perguntas · lista', ...tela('admin-faq', 'admin-faq', (c) => <Faq ctx={c} />) };
export const FaqVazia: Story = { name: 'Perguntas · vazia', ...tela('admin-faq', 'admin-faq', (c) => <Faq ctx={c} estado="vazio" />) };
export const FaqCarregando: Story = { name: 'Perguntas · carregando', ...tela('admin-faq', 'admin-faq', (c) => <Faq ctx={c} estado="carregando" />) };
export const FaqErro: Story = { name: 'Perguntas · erro', ...tela('admin-faq', 'admin-faq', (c) => <Faq ctx={c} estado="erro" />) };

/* ---- Cadastrar pergunta ---- */
export const FaqNova: Story = { name: 'Pergunta · nova', ...tela('admin-faq-novo', 'admin-faq', (c) => <FaqForm ctx={c} />) };
export const FaqNovaErros: Story = { name: 'Pergunta · nova com erros', ...tela('admin-faq-novo', 'admin-faq', (c) => <FaqForm ctx={c} estado="erros" />) };

/* ---- Editar pergunta ---- */
export const FaqEditar: Story = { name: 'Pergunta · editar', ...tela('admin-faq-editar', 'admin-faq', (c) => <FaqForm ctx={c} editar />) };

/* ---- Parâmetros › Categorias de perguntas ---- */
export const FaqCategorias: Story = { name: 'Categorias de perguntas · lista', ...tela('admin-faq-categorias', 'admin-faq-categorias', (c) => <CategoriasFaq ctx={c} />) };
export const FaqCategoriaNova: Story = { name: 'Categorias de perguntas · nova', ...tela('admin-faq-categorias', 'admin-faq-categorias', (c) => <CategoriasFaq ctx={c} estado="nova" />) };
export const FaqCategoriasVazia: Story = { name: 'Categorias de perguntas · vazia', ...tela('admin-faq-categorias', 'admin-faq-categorias', (c) => <CategoriasFaq ctx={c} estado="vazio" />) };
export const FaqCategoriasCarregando: Story = { name: 'Categorias de perguntas · carregando', ...tela('admin-faq-categorias', 'admin-faq-categorias', (c) => <CategoriasFaq ctx={c} estado="carregando" />) };
export const FaqCategoriasErro: Story = { name: 'Categorias de perguntas · erro', ...tela('admin-faq-categorias', 'admin-faq-categorias', (c) => <CategoriasFaq ctx={c} estado="erro" />) };

/* ---- Termos e privacidade ---- */
export const TermosPadrao: Story = { name: 'Termos · textos', ...tela('admin-termos', 'admin-termos', (c) => <TermosAdmin ctx={c} />) };
export const TermosErroSalvar: Story = { name: 'Termos · erro ao salvar', ...tela('admin-termos', 'admin-termos', (c) => <TermosAdmin ctx={c} estado="erro-salvar" />) };

/* ---- Parâmetros globais ---- */
export const ParametrosPadrao: Story = { name: 'Parâmetros', ...tela('admin-parametros', 'admin-parametros', (c) => <Parametros ctx={c} />) };
export const ParametrosErros: Story = { name: 'Parâmetros · com erros', ...tela('admin-parametros', 'admin-parametros', (c) => <Parametros ctx={c} estado="erros" />) };
export const ParametrosErroSalvar: Story = { name: 'Parâmetros · erro ao salvar', ...tela('admin-parametros', 'admin-parametros', (c) => <Parametros ctx={c} estado="erro-salvar" />) };
export const ParametrosCarregando: Story = { name: 'Parâmetros · carregando', ...tela('admin-parametros', 'admin-parametros', (c) => <Parametros ctx={c} estado="carregando" />) };

/* ---- Alterar minha senha ---- */
export const SenhaPadrao: Story = { name: 'Senha · alterar', ...tela('admin-senha', 'admin-senha', (c) => <SenhaAdmin ctx={c} />) };
export const SenhaErros: Story = { name: 'Senha · com erros', ...tela('admin-senha', 'admin-senha', (c) => <SenhaAdmin ctx={c} estado="erros" />) };
export const SenhaAtualIncorreta: Story = { name: 'Senha · atual incorreta', ...tela('admin-senha', 'admin-senha', (c) => <SenhaAdmin ctx={c} estado="senha-atual-incorreta" />) };
export const SenhaErroSalvar: Story = { name: 'Senha · erro ao salvar', ...tela('admin-senha', 'admin-senha', (c) => <SenhaAdmin ctx={c} estado="erro-salvar" />) };
export const SenhaSucesso: Story = { name: 'Senha · alterada', ...tela('admin-senha', 'admin-senha', (c) => <SenhaAdmin ctx={c} estado="sucesso" />) };
