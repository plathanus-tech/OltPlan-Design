import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider } from '../../../../index';
import { Moldura } from '../Moldura';
import type { Rotas, RotaCtx } from '../tipos';
import { DctfwebDetalhe, type EstadoDctfweb, type EstadoDetalheDctfweb } from './Dctfweb';
import { GuiasArea } from '../gestao/GuiasArea';
import type { Variante } from './dctfwebDados';
import { Debitos, type EstadoDebitos } from './Debitos';
import { Faturamento, type EstadoFaturamento } from './Faturamento';
import { NotaDetalhe, Notas, type EstadoNotaDetalhe, type EstadoNotas } from './NotasTelas';
import { NotaNova, type EstadoNotaNova } from './NotaNova';
import { rotas } from './rotas';

const meta: Meta = {
  title: 'OltPlan/Cliente/Financeiro',
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

const com = (id: string, ativo: string, render: (c: RotaCtx) => ReactNode): Rotas => ({ ...rotas, [id]: { ativo, render } });
const tela = (id: string, r: Rotas, perfilPadrao: 'mei' | 'empregador' | 'ambos' = 'mei') => () => <Moldura rotas={r} inicial={id} perfilPadrao={perfilPadrao} />;

const notas = (e: EstadoNotas) => tela('notas', com('notas', 'notas', (c) => <Notas ctx={c} estado={e} />));
const nova = (e: EstadoNotaNova) => tela('nota-nova', com('nota-nova', 'notas', (c) => <NotaNova ctx={c} estado={e} />));
const detalhe = (e: EstadoNotaDetalhe) => tela('nota-detalhe', com('nota-detalhe', 'notas', (c) => <NotaDetalhe ctx={c} estado={e} />));
const fat = (e: EstadoFaturamento) => tela('faturamento', com('faturamento', 'faturamento', (c) => <Faturamento ctx={c} estado={e} />));
const deb = (e: EstadoDebitos, perfil: 'mei' | 'empregador' = 'mei') => tela('debitos', com('debitos', 'debitos', (c) => <Debitos ctx={c} estado={e} />), perfil);

const dctf = (e: EstadoDctfweb, perfil: 'mei' | 'empregador' = 'mei', variante?: Variante) => tela('guias', com('guias', 'guias', (c) => <GuiasArea ctx={c} abaInicial="dctfweb" dctf={{ estado: e, variante }} />), perfil);
const dctfDet = (id: string, o: { estado?: EstadoDetalheDctfweb; perfil?: 'mei' | 'empregador'; variante?: Variante } = {}) => tela('dctfweb-detalhe', com('dctfweb-detalhe', 'guias', (c) => <DctfwebDetalhe ctx={c} id={id} estado={o.estado} variante={o.variante} />), o.perfil ?? 'mei');

export const NotasLista: Story = { name: 'Notas · Lista', render: notas('padrao') };
export const NotasVazia: Story = { name: 'Notas · Lista vazia', render: notas('vazio') };
export const NotasCarregando: Story = { name: 'Notas · Lista carregando', render: notas('carregando') };
export const NotasSemResultado: Story = { name: 'Notas · Lista sem resultado', render: notas('sem-resultado') };
export const NotasErro: Story = { name: 'Notas · Lista com erro', render: notas('erro') };

export const NotaNovaPadrao: Story = { name: 'Nota nova · Fluxo', render: tela('nota-nova', rotas) };
export const NotaNovaCadastroPendente: Story = { name: 'Nota nova · Cadastro pendente (Dados do MEI)', render: () => <Moldura rotas={rotas} inicial="nota-nova" pendentes={['empresa']} /> };
export const NotaNovaServico: Story = { name: 'Nota nova · 2. Serviço', render: nova('servico') };
export const NotaNovaFiscal: Story = { name: 'Nota nova · 3. Fiscal (emissão simples)', render: nova('fiscal') };
export const NotaNovaRevisao: Story = { name: 'Nota nova · 4. Revisão', render: nova('revisao') };
export const NotaNovaCompletaRevisao: Story = { name: 'Nota nova · 4. Revisão (emissão completa)', render: nova('completa-revisao') };
export const NotaNovaErros: Story = { name: 'Nota nova · Com erros', render: nova('erros') };
export const NotaNovaOrcamento: Story = { name: 'Nota nova · Do orçamento aprovado', render: nova('orcamento') };
export const NotaNovaEmitindo: Story = { name: 'Nota nova · Emitindo', render: nova('emitindo') };
export const NotaNovaSucesso: Story = { name: 'Nota nova · Autorizada', render: nova('sucesso') };
export const NotaNovaErro: Story = { name: 'Nota nova · Erro de emissão', render: nova('erro') };
export const NotaNovaCompleta: Story = { name: 'Nota nova · Emissão completa', render: nova('completa') };
export const NotaNovaCompletaObra: Story = { name: 'Nota nova · Completa com obra', render: nova('completa-obra') };
export const NotaNovaCompletaFora: Story = { name: 'Nota nova · Completa em outra cidade', render: nova('completa-fora') };
export const NotaNovaCompletaErros: Story = { name: 'Nota nova · Completa com erros', render: nova('completa-erros') };
export const NotaNovaCorrigir: Story = { name: 'Nota nova · Corrigir nota rejeitada (tudo numa página)', render: nova('corrigir') };
export const NotaNovaBloqueio: Story = { name: 'Nota nova · Sem certificado', render: nova('sem-certificado') };

export const NotaDetalhePadrao: Story = { name: 'Nota · Detalhe', render: detalhe('padrao') };
export const NotaDetalheCancelar: Story = { name: 'Nota · Confirmar cancelamento', render: detalhe('confirmar') };
export const NotaDetalheSemApi: Story = { name: 'Nota · Município não permite cancelar', render: detalhe('sem-api') };
export const NotaDetalheVariosServicos: Story = { name: 'Nota · Com vários serviços', render: detalhe('varios-servicos') };
export const NotaDetalheCancelada: Story = { name: 'Nota · Cancelada', render: detalhe('cancelada') };
export const NotaDetalheProcessando: Story = { name: 'Nota · Em processamento', render: detalhe('processando') };
export const NotaDetalheRejeitada: Story = { name: 'Nota · Rejeitada', render: detalhe('rejeitada') };
export const NotaDetalheCarregando: Story = { name: 'Nota · Detalhe carregando', render: detalhe('carregando') };

export const FaturamentoPadrao: Story = { name: 'Faturamento · Atenção 70% (previsão passa do limite)', render: fat('padrao') };
export const FaturamentoBaixo: Story = { name: 'Faturamento · Abaixo de 70%', render: fat('abaixo-70') };
export const FaturamentoCritico: Story = { name: 'Faturamento · Acima de 90%', render: fat('acima-90') };
export const FaturamentoAcima100: Story = { name: 'Faturamento · Acima de 100% (até 120%)', render: fat('acima-100') };
export const FaturamentoAcima120: Story = { name: 'Faturamento · Acima de 120%', render: fat('acima-120') };
export const FaturamentoVazio: Story = { name: 'Faturamento · Vazio', render: fat('vazio') };
export const FaturamentoCarregando: Story = { name: 'Faturamento · Carregando', render: fat('carregando') };
export const FaturamentoErro: Story = { name: 'Faturamento · Erro', render: fat('erro') };

export const DebitosConsultando: Story = { name: 'Débitos · Consultando', render: deb('consultando') };
export const DebitosSem: Story = { name: 'Débitos · Sem débito', render: deb('sem-debito') };
export const DebitosReceita: Story = { name: 'Débitos · Receita Federal', render: deb('receita') };
export const DebitosPgfn: Story = { name: 'Débitos · PGFN', render: deb('pgfn') };
export const DebitosAmbos: Story = { name: 'Débitos · Nos dois órgãos', render: deb('ambos') };
export const DebitosErro: Story = { name: 'Débitos · Erro na consulta', render: deb('erro') };
export const DebitosEmpregador: Story = { name: 'Débitos · Empregador (CPF)', render: deb('receita', 'empregador') };


export const DctfwebLista: Story = { name: 'DCTFWeb · Declarações (MEI com funcionário)', render: dctf('padrao', 'mei', 'mei-com') };
export const DctfwebCarregando: Story = { name: 'DCTFWeb · Carregando declarações', render: dctf('carregando', 'mei', 'mei-com') };
export const DctfwebVazia: Story = { name: 'DCTFWeb · Nenhuma declaração disponível', render: dctf('vazio', 'mei', 'mei-com') };
export const DctfwebErro: Story = { name: 'DCTFWeb · Falha ao consultar a Receita Federal', render: dctf('erro', 'mei', 'mei-com') };
export const DctfwebSemAutorizacao: Story = { name: 'DCTFWeb · Autorização insuficiente (acessar a Receita Federal)', render: dctf('sem-autorizacao', 'mei', 'mei-com') };

export const DctfwebDetalheAguardando: Story = { name: 'DCTFWeb · Detalhe · Aguardando processamento', render: dctfDet('d1', { variante: 'mei-com' }) };
export const DctfwebDetalheAtiva: Story = { name: 'DCTFWeb · Detalhe · Ativa, paga pelo DAE', render: dctfDet('d3', { variante: 'mei-com' }) };
export const DctfwebDetalheRetificada: Story = { name: 'DCTFWeb · Detalhe · Retificada', render: dctfDet('d7', { variante: 'mei-com' }) };
export const DctfwebDetalheCarregando: Story = { name: 'DCTFWeb · Detalhe · Carregando', render: dctfDet('d3', { estado: 'carregando', variante: 'mei-com' }) };
export const DctfwebDetalheErro: Story = { name: 'DCTFWeb · Detalhe · Falha na consulta', render: dctfDet('d3', { estado: 'erro', variante: 'mei-com' }) };
