import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { Button, ToastProvider } from '../../../../index';
import { Moldura } from '../Moldura';
import type { RotaCtx, Rotas } from '../tipos';
import { ClienteForm, ClientesLista } from './Clientes';
import { OrcamentoNovo } from './OrcamentoNovo';
import { DownloadSimple } from '@phosphor-icons/react';
import { OrcamentoPdf, baixarPdf } from './OrcamentoPdf';
import { OrcamentoPublico } from './OrcamentoPublico';
import { orcamentoPorStatus } from './mock';
import type { Orcamento } from './mock';
import { OrcamentoDetalhe, OrcamentosLista } from './Orcamentos';
import { ServicoForm, ServicosLista } from './Servicos';
import { rotas } from './rotas';

const meta: Meta = {
  title: 'OltPlan/Cliente/Vendas',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Módulo **Vendas** (perfil MEI): clientes, serviços e orçamentos, mais a página pública em que o cliente final aprova ou recusa. ' +
          'Dados fictícios. Editar e duplicar orçamento estão fora do MVP.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** Troca a tela de uma rota para mostrar uma variante (estado) dentro da casca do app. */
const com = (id: string, ativo: string, render: (ctx: RotaCtx) => ReactNode): Rotas => ({ ...rotas, [id]: { ativo, render } });
const Tela = ({ rotas: r, inicial }: { rotas: Rotas; inicial: string }) => <Moldura rotas={r} inicial={inicial} />;

/* ── Clientes ─────────────────────────────────────────────────────────── */
export const Clientes: Story = { name: 'Clientes · lista', render: () => <Tela rotas={rotas} inicial="clientes" /> };
export const ClientesVazio: Story = { name: 'Clientes · lista vazia', render: () => <Tela rotas={com('clientes', 'clientes', (c) => <ClientesLista ctx={c} estado="vazio" />)} inicial="clientes" /> };
export const ClientesSemResultados: Story = { name: 'Clientes · sem resultados', render: () => <Tela rotas={com('clientes', 'clientes', (c) => <ClientesLista ctx={c} estado="sem-resultados" />)} inicial="clientes" /> };
export const ClientesCarregando: Story = { name: 'Clientes · carregando', render: () => <Tela rotas={com('clientes', 'clientes', (c) => <ClientesLista ctx={c} estado="carregando" />)} inicial="clientes" /> };
export const ClientesErro: Story = { name: 'Clientes · erro ao carregar', render: () => <Tela rotas={com('clientes', 'clientes', (c) => <ClientesLista ctx={c} estado="erro" />)} inicial="clientes" /> };

const clienteForm = (modo: 'novo' | 'editar', estado: Parameters<typeof ClienteForm>[0]['estado']) =>
  com(modo === 'novo' ? 'cliente-novo' : 'cliente-editar', 'clientes', (c) => <ClienteForm ctx={c} modo={modo} estado={estado} />);
export const ClienteNovo: Story = { name: 'Novo cliente · escolher tipo', render: () => <Tela rotas={rotas} inicial="cliente-novo" /> };
export const ClienteNovoCnpj: Story = { name: 'Novo cliente · CNPJ preenche sozinho', render: () => <Tela rotas={clienteForm('novo', 'cnpj-preenchido')} inicial="cliente-novo" /> };
export const ClienteNovoManual: Story = { name: 'Novo cliente · consulta falhou (manual)', render: () => <Tela rotas={clienteForm('novo', 'consulta-falhou')} inicial="cliente-novo" /> };
export const ClienteNovoPf: Story = { name: 'Novo cliente · pessoa física', render: () => <Tela rotas={clienteForm('novo', 'pf')} inicial="cliente-novo" /> };
export const ClienteNovoErros: Story = { name: 'Novo cliente · com erros', render: () => <Tela rotas={clienteForm('novo', 'erros')} inicial="cliente-novo" /> };
export const ClienteNovoErroSalvar: Story = { name: 'Novo cliente · erro ao salvar', render: () => <Tela rotas={clienteForm('novo', 'erro-ao-salvar')} inicial="cliente-novo" /> };
export const ClienteEditar: Story = { name: 'Editar cliente', render: () => <Tela rotas={rotas} inicial="cliente-editar" /> };
export const ClienteEditarCarregando: Story = { name: 'Editar cliente · carregando', render: () => <Tela rotas={clienteForm('editar', 'carregando')} inicial="cliente-editar" /> };

/* ── Serviços ─────────────────────────────────────────────────────────── */
export const Servicos: Story = { name: 'Serviços · lista', render: () => <Tela rotas={rotas} inicial="servicos" /> };
export const ServicosVazio: Story = { name: 'Serviços · lista vazia', render: () => <Tela rotas={com('servicos', 'servicos', (c) => <ServicosLista ctx={c} estado="vazio" />)} inicial="servicos" /> };
export const ServicosSemResultados: Story = { name: 'Serviços · sem resultados', render: () => <Tela rotas={com('servicos', 'servicos', (c) => <ServicosLista ctx={c} estado="sem-resultados" />)} inicial="servicos" /> };
export const ServicosCarregando: Story = { name: 'Serviços · carregando', render: () => <Tela rotas={com('servicos', 'servicos', (c) => <ServicosLista ctx={c} estado="carregando" />)} inicial="servicos" /> };
export const ServicosErro: Story = { name: 'Serviços · erro ao carregar', render: () => <Tela rotas={com('servicos', 'servicos', (c) => <ServicosLista ctx={c} estado="erro" />)} inicial="servicos" /> };

const servicoForm = (modo: 'novo' | 'editar', estado: Parameters<typeof ServicoForm>[0]['estado']) =>
  com(modo === 'novo' ? 'servico-novo' : 'servico-editar', 'servicos', (c) => <ServicoForm ctx={c} modo={modo} estado={estado} />);
export const ServicoNovo: Story = { name: 'Novo serviço', render: () => <Tela rotas={rotas} inicial="servico-novo" /> };
export const ServicoNovoErros: Story = { name: 'Novo serviço · com erros', render: () => <Tela rotas={servicoForm('novo', 'erros')} inicial="servico-novo" /> };
export const ServicoNovoErroSalvar: Story = { name: 'Novo serviço · erro ao salvar', render: () => <Tela rotas={servicoForm('novo', 'erro-ao-salvar')} inicial="servico-novo" /> };
export const ServicoEditar: Story = { name: 'Editar serviço', render: () => <Tela rotas={rotas} inicial="servico-editar" /> };
export const ServicoEditarCarregando: Story = { name: 'Editar serviço · carregando', render: () => <Tela rotas={servicoForm('editar', 'carregando')} inicial="servico-editar" /> };

/* ── Orçamentos ───────────────────────────────────────────────────────── */
export const Orcamentos: Story = { name: 'Orçamentos · lista', render: () => <Tela rotas={rotas} inicial="orcamentos" /> };
export const OrcamentosVazio: Story = { name: 'Orçamentos · lista vazia', render: () => <Tela rotas={com('orcamentos', 'orcamentos', (c) => <OrcamentosLista ctx={c} estado="vazio" />)} inicial="orcamentos" /> };
export const OrcamentosSemResultados: Story = { name: 'Orçamentos · sem resultados', render: () => <Tela rotas={com('orcamentos', 'orcamentos', (c) => <OrcamentosLista ctx={c} estado="sem-resultados" />)} inicial="orcamentos" /> };
export const OrcamentosCarregando: Story = { name: 'Orçamentos · carregando', render: () => <Tela rotas={com('orcamentos', 'orcamentos', (c) => <OrcamentosLista ctx={c} estado="carregando" />)} inicial="orcamentos" /> };
export const OrcamentosErro: Story = { name: 'Orçamentos · erro ao carregar', render: () => <Tela rotas={com('orcamentos', 'orcamentos', (c) => <OrcamentosLista ctx={c} estado="erro" />)} inicial="orcamentos" /> };

const novo = (estado: Parameters<typeof OrcamentoNovo>[0]['estado']) => com('orcamento-novo', 'orcamentos', (c) => <OrcamentoNovo ctx={c} estado={estado} />);
export const OrcamentoNovoCliente: Story = { name: 'Novo orçamento · 1. cliente', render: () => <Tela rotas={rotas} inicial="orcamento-novo" /> };
export const OrcamentoNovoClienteErro: Story = { name: 'Novo orçamento · 1. cliente com erro', render: () => <Tela rotas={novo('erros-cliente')} inicial="orcamento-novo" /> };
export const OrcamentoNovoClienteRapido: Story = { name: 'Novo orçamento · cadastrar cliente na hora', render: () => <Tela rotas={novo('cliente-rapido')} inicial="orcamento-novo" /> };
export const OrcamentoNovoServicos: Story = { name: 'Novo orçamento · 2. serviços', render: () => <Tela rotas={novo('servicos')} inicial="orcamento-novo" /> };
export const OrcamentoNovoServicosErros: Story = { name: 'Novo orçamento · 2. serviços com erros', render: () => <Tela rotas={novo('erros-servicos')} inicial="orcamento-novo" /> };
export const OrcamentoNovoSemServicos: Story = { name: 'Novo orçamento · 2. sem serviços no catálogo', render: () => <Tela rotas={novo('sem-servicos')} inicial="orcamento-novo" /> };
export const OrcamentoNovoEnvio: Story = { name: 'Novo orçamento · 3. envio', render: () => <Tela rotas={novo('envio')} inicial="orcamento-novo" /> };
export const OrcamentoNovoEnvioErros: Story = { name: 'Novo orçamento · 3. envio com erros', render: () => <Tela rotas={novo('erros-envio')} inicial="orcamento-novo" /> };
export const OrcamentoNovoErroSalvar: Story = { name: 'Novo orçamento · erro ao salvar', render: () => <Tela rotas={novo('erro-ao-salvar')} inicial="orcamento-novo" /> };

const detalhe = (p: Omit<Parameters<typeof OrcamentoDetalhe>[0], 'ctx'>) => com('orcamento-detalhe', 'orcamentos', (c) => <OrcamentoDetalhe ctx={c} {...p} />);
export const OrcamentoEnviadoOk: Story = { name: 'Detalhe · acabou de enviar por e-mail', render: () => <Tela rotas={detalhe({ aviso: 'enviado' })} inicial="orcamento-detalhe" /> };
export const OrcamentoEnviadoSemEmail: Story = { name: 'Detalhe · e-mail não enviado', render: () => <Tela rotas={detalhe({ aviso: 'email-falhou' })} inicial="orcamento-detalhe" /> };
export const OrcamentoAprovadoDireto: Story = { name: 'Detalhe · acabou de salvar como aprovado', render: () => <Tela rotas={detalhe({ status: 'aprovado', aviso: 'aprovado-direto' })} inicial="orcamento-detalhe" /> };
export const OrcamentoDetalheAguardando: Story = { name: 'Detalhe · aguardando aprovação', render: () => <Tela rotas={rotas} inicial="orcamento-detalhe" /> };
export const OrcamentoDetalheAprovado: Story = { name: 'Detalhe · aprovado com nota fiscal', render: () => <Tela rotas={detalhe({ status: 'aprovado' })} inicial="orcamento-detalhe" /> };
export const OrcamentoDetalheRecusado: Story = { name: 'Detalhe · recusado', render: () => <Tela rotas={detalhe({ status: 'recusado' })} inicial="orcamento-detalhe" /> };
export const OrcamentoDetalheExpirado: Story = { name: 'Detalhe · expirado', render: () => <Tela rotas={detalhe({ status: 'expirado' })} inicial="orcamento-detalhe" /> };
export const OrcamentoDetalheRascunho: Story = { name: 'Detalhe · rascunho', render: () => <Tela rotas={detalhe({ status: 'rascunho' })} inicial="orcamento-detalhe" /> };

/** PDF baixado: folha A4 com a marca de quem emite em destaque e o OltPlan discreto no rodapé. */
const Folha = ({ o, comLogo = true }: { o: Orcamento; comLogo?: boolean }) => (
  <div style={{ padding: 'var(--spacing-lg)', background: 'var(--color-bg-subtle)', minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', alignItems: 'center' }}>
    <Button iconLeft={<DownloadSimple size={20} />} onClick={() => baixarPdf(o, comLogo)}>Baixar PDF</Button>
    <OrcamentoPdf o={o} comLogo={comLogo} />
  </div>
);
export const OrcamentoPdfComLogo: Story = { name: 'PDF · com logotipo do emitente', render: () => <Folha o={orcamentoPorStatus('aguardando')} /> };
export const OrcamentoPdfSemLogo: Story = { name: 'PDF · sem logotipo', render: () => <Folha o={orcamentoPorStatus('aprovado')} comLogo={false} /> };
export const OrcamentoDetalheCarregando: Story = { name: 'Detalhe · carregando', render: () => <Tela rotas={detalhe({ estado: 'carregando' })} inicial="orcamento-detalhe" /> };
export const OrcamentoDetalheErro: Story = { name: 'Detalhe · erro ao carregar', render: () => <Tela rotas={detalhe({ estado: 'erro' })} inicial="orcamento-detalhe" /> };

/* ── Página pública (sem a casca do app) ──────────────────────────────── */
export const PublicoAguardando: Story = { name: 'Página pública · aguardando resposta', render: () => <OrcamentoPublico estado="aguardando" /> };
export const PublicoAprovado: Story = { name: 'Página pública · aprovado', render: () => <OrcamentoPublico estado="aprovado" /> };
export const PublicoSemLogo: Story = { name: 'Página pública · empresa sem logotipo', render: () => <OrcamentoPublico estado="aguardando" comLogo={false} /> };
export const PublicoRecusado: Story = { name: 'Página pública · recusado', render: () => <OrcamentoPublico estado="recusado" /> };
export const PublicoExpirado: Story = { name: 'Página pública · expirado', render: () => <OrcamentoPublico estado="expirado" /> };
export const PublicoCarregando: Story = { name: 'Página pública · carregando', render: () => <OrcamentoPublico estado="carregando" /> };
export const PublicoLinkInvalido: Story = { name: 'Página pública · link inválido', render: () => <OrcamentoPublico estado="link-invalido" /> };
export const PublicoErroResposta: Story = { name: 'Página pública · erro ao responder', render: () => <OrcamentoPublico estado="erro-ao-responder" /> };
