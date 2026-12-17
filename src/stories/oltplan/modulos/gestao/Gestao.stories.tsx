import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Stack, ToastProvider } from '../../../../index';
import { Dashboard } from '../../Dashboard';
import { Moldura } from '../Moldura';
import type { RotaCtx, Rotas } from '../tipos';
import { rotas } from './rotas';
import { rotas as rotasVendas } from '../vendas/rotas';
import { reiniciarSituacoes, type AutorizacaoFgts, type Situacao, type Vinculo } from './mock';
import { Afastamento, type EstadoAfastamento } from './Afastamento';
import { Desligamento, type EstadoDesligamento } from './Desligamento';
import { FolhaGerar, type EstadoFolhaGerar } from './FolhaGerar';
import { Colaboradores, ColaboradorDetalhe, NovoColaborador, type EstadoDetalhe, type EstadoLista, type EstadoNovo } from './Colaboradores';
import { Folha, type EstadoFolha } from './Folha';
import { FolhaDetalhe, type EstadoFolhaDetalhe } from './FolhaDetalhe';
import { COMPETENCIA_VIGENTE, reiniciarFolha } from './folhaDados';
import { FolhaEncerrar, type EstadoFolhaEncerrar } from './FolhaEncerrar';
import type { Empregador } from './folhaDados';
import { type EstadoGuias } from './Guias';
import { GuiasArea } from './GuiasArea';
import type { EstadoFgts } from './FgtsDigital';
import { GuiasEditar } from './GuiasEditar';
import { Assinatura, AvisoAtraso, CartaoRota, ModalAtraso, type AssinaturaProps } from './Assinatura';
import { AssinaturaPlano, type EstadoPlano } from './AssinaturaPlano';
import { reiniciarEsocial } from './esocialVinculo';
import { VincularEsocial, type InicialVinculo } from './VincularEsocial';
import { Empresa, type EmpresaProps } from './Empresa';
import { Certificado, type EstadoCertificado } from './Certificado';

const meta: Meta = {
  title: 'OltPlan/Cliente/Gestão',
  id: 'oltplan-cliente-gestao',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
};
export default meta;
type Story = StoryObj;

type Perfil = 'mei' | 'empregador' | 'ambos';
/** Uma story = uma tela do módulo, aberta na casca do app. Variantes substituem a rota inicial. */
/** Cada story começa com a situação dos colaboradores que ela declara (por padrão, todos ativos); dentro da story, desligar, afastar e voltar ao trabalho valem até trocar de story. */
const ComSituacoes = ({ inicial, semVinculos, autorizacao, esocial, children }: { inicial: Record<string, Situacao>; semVinculos: Vinculo[]; autorizacao?: AutorizacaoFgts | 'aguardando'; esocial?: Parameters<typeof reiniciarEsocial>[0]; children: ReactNode }) => {
  useState(() => { reiniciarSituacoes(inicial, semVinculos, autorizacao); reiniciarEsocial(esocial); return null; });
  return <>{children}</>;
};
const tela = (inicial: string, ativo: string, render: (ctx: RotaCtx) => ReactNode, perfil: Perfil = 'mei', situacoes: Record<string, Situacao> = {}, semVinculos: Vinculo[] = [], esocial?: Parameters<typeof reiniciarEsocial>[0]): Story => {
  const r: Rotas = { ...rotas, [inicial]: { ativo, render } };
  return { render: () => { reiniciarFolha(); return <ComSituacoes inicial={situacoes} semVinculos={semVinculos} esocial={esocial}><Moldura rotas={r} inicial={inicial} perfilPadrao={perfil} /></ComSituacoes>; } };
};

/* ---- Vínculo com o eSocial (proposta) ---- */
/** Lista de colaboradores com o diálogo de vínculo já aberto (fechar = "fazer depois"). */
const AbertoEsocial = ({ c, vinculo, inicial }: { c: RotaCtx; vinculo: Vinculo; inicial?: InicialVinculo }) => {
  const [aberto, setAberto] = useState(true);
  return <><Colaboradores ctx={c} /><VincularEsocial ctx={c} vinculo={vinculo} open={aberto} onClose={() => setAberto(false)} inicial={inicial} /></>;
};
const vinc = (vinculo: Vinculo, inicial?: InicialVinculo, esocial: Parameters<typeof reiniciarEsocial>[0] = {}) =>
  tela('colaboradores', 'colaboradores', (c) => <AbertoEsocial c={c} vinculo={vinculo} inicial={inicial} />, vinculo === 'mei' ? 'mei' : 'empregador', {}, [], { [vinculo]: 'pendente', ...esocial });
/** Pendente nos dois empregadores: vale seja qual for o perfil escolhido no seletor do protótipo. */
const PENDENTES = { mei: 'pendente', domestico: 'pendente' } as const;
export const EsocialPendenteLista: Story = { name: 'eSocial · pendente (faixa e tag na lista)', ...tela('colaboradores', 'colaboradores', (c) => <Colaboradores ctx={c} />, 'empregador', {}, [], PENDENTES) };
export const EsocialSalvarColaborador: Story = { name: 'eSocial · abre ao salvar o colaborador', ...tela('colaborador-novo', 'colaboradores', (c) => <NovoColaborador ctx={c} estado="dependentes" />, 'empregador', {}, [], PENDENTES) };
export const EsocialPendenteAmbos: Story = { name: 'eSocial · pendente nos dois (MEI e doméstico)', ...tela('colaboradores', 'colaboradores', (c) => <Colaboradores ctx={c} />, 'ambos', {}, [], PENDENTES) };
export const EsocialEnviadoLista: Story = { name: 'eSocial · enviado (tag na lista)', ...tela('colaboradores', 'colaboradores', (c) => <Colaboradores ctx={c} />, 'empregador', {}, [], { mei: 'enviado', domestico: 'enviado' }) };
export const EsocialPasso1Domestico: Story = { name: 'eSocial · passo 1 · empregador doméstico sem certificado', ...vinc('domestico', undefined, { certificado: { domestico: false } }) };
export const EsocialPasso1DomesticoCertificado: Story = { name: 'eSocial · passo 1 · empregador doméstico com certificado enviado', ...vinc('domestico') };
export const EsocialPasso1MeiCertificado: Story = { name: 'eSocial · passo 1 · MEI com certificado enviado', ...vinc('mei') };
export const EsocialPasso1MeiSemCertificado: Story = { name: 'eSocial · passo 1 · MEI sem certificado', ...vinc('mei', undefined, { certificado: { mei: false } }) };
export const EsocialPasso2PrimeiraVez: Story = { name: 'eSocial · passo 2 · já usava o eSocial?', ...vinc('domestico', { passo: 1 }) };
export const EsocialPasso2JaUsava: Story = { name: 'eSocial · passo 2 · já usava (com data)', ...vinc('domestico', { passo: 1, usou: 'sim' }) };
export const EsocialPasso3Domestico: Story = { name: 'eSocial · passo 3 · revisão (empregador doméstico)', ...vinc('domestico', { passo: 2, usou: 'nao' }) };
export const EsocialPasso3Mei: Story = { name: 'eSocial · passo 3 · revisão (MEI)', ...vinc('mei', { passo: 2, usou: 'sim' }) };
export const EsocialRejeitado: Story = { name: 'eSocial · rejeitado pelo eSocial', ...vinc('domestico', { fase: 'rejeitado' }, { domestico: 'rejeitado' }) };

/* ---- 1. Colaboradores (lista) ---- */
const lista = (estado: EstadoLista, perfil: Perfil = 'mei', situacoes: Record<string, Situacao> = {}, esocial?: Parameters<typeof reiniciarEsocial>[0]) => tela('colaboradores', 'colaboradores', (c) => <Colaboradores ctx={c} estado={estado} />, perfil, situacoes, [], esocial);
export const ColaboradorNovoCadastroPendente: Story = { name: 'Novo · cadastro pendente (Local de trabalho)', render: () => <Moldura rotas={rotas} inicial="colaborador-novo" perfilPadrao="empregador" pendentes={['trabalho']} /> };
export const ColaboradoresLista: Story = { name: 'Lista · MEI (limite atingido)', ...lista('padrao') };
export const ColaboradoresEmpregador: Story = { name: 'Lista · empregador', ...lista('padrao', 'empregador') };
/** No empregador: a primeira colaboradora (c2) está afastada e a segunda (c3) foi desligada. */
export const ColaboradoresSituacoes: Story = { name: 'Lista · empregador (afastada e desligada)', ...lista('padrao', 'empregador', { c2: 'afastado', c3: 'inativo' }) };
/** Quem ainda não tem colaborador também ainda não vinculou ao eSocial: a tela vazia traz o prazo da admissão e o botão de vincular. */
export const ColaboradoresVazia: Story = { name: 'Lista · vazia', ...lista('vazio', 'mei', {}, PENDENTES) };
export const ColaboradoresVaziaEmpregador: Story = { name: 'Lista · vazia · empregador', ...lista('vazio', 'empregador', {}, PENDENTES) };
export const ColaboradoresVaziaAmbos: Story = { name: 'Lista · vazia · MEI e empregador', ...lista('vazio', 'ambos', {}, PENDENTES) };
export const ColaboradoresCarregando: Story = { name: 'Lista · carregando', ...lista('carregando') };
export const ColaboradoresErro: Story = { name: 'Lista · erro', ...lista('erro') };

/* ---- 2. Novo colaborador ---- */
/** `vinculo`: de qual cadastro é o colaborador quando a pessoa tem MEI e empregador (por padrão o do perfil da story; `null` deixa para escolher). As stories do vínculo MEI simulam um MEI ainda sem colaborador; nas demais, com os dois perfis, a opção MEI aparece desabilitada porque ele já tem 1. */
const novo = (estado: EstadoNovo, perfil: Perfil = 'mei', vinculo: Vinculo | null = perfil === 'empregador' ? 'domestico' : 'mei') => tela('colaborador-novo', 'colaboradores', (c) => <NovoColaborador ctx={c} estado={estado} vinculoInicial={vinculo ?? undefined} meiComColaborador={vinculo !== 'mei'} />, perfil);
export const ColaboradorNovo: Story = { name: 'Novo · MEI · 1. Pessoais', ...novo('padrao') };
export const ColaboradorNovoEmpregador: Story = { name: 'Novo · Empregador doméstico · 1. Pessoais', ...novo('padrao', 'empregador') };
export const ColaboradorNovoEndereco: Story = { name: 'Novo · MEI · 2. Endereço', ...novo('endereco') };
/** Quem tem MEI e empregador escolhe, logo no início, de qual cadastro é o colaborador (precisa do perfil "MEI e empregador"). */
export const ColaboradorNovoEscolherVinculo: Story = { name: 'Novo · MEI e empregador · escolher o cadastro', ...novo('padrao', 'mei', null) };
export const ColaboradorNovoEnderecoEmpregador: Story = { name: 'Novo · Empregador doméstico · 2. Endereço', ...novo('endereco', 'empregador') };
export const ColaboradorNovoContrato: Story = { name: 'Novo · MEI · 3. Contrato', ...novo('contrato') };
export const ColaboradorNovoContratoEmpregador: Story = { name: 'Novo · Empregador doméstico · 3. Contrato', ...novo('contrato', 'empregador') };
export const ColaboradorNovoHorasParcial: Story = { name: 'Novo · 3. Contrato · horas acima do tempo parcial', ...novo('horas-parcial') };
export const ColaboradorNovoAdmTransferencia: Story = { name: 'Novo · 3. Contrato · admissão por transferência do grupo', ...novo('adm-transferencia') };
export const ColaboradorNovoAdmConsorcio: Story = { name: 'Novo · 3. Contrato · admissão por transferência de consórcio', ...novo('adm-consorcio') };
export const ColaboradorNovoAdmCpf: Story = { name: 'Novo · 3. Contrato · admissão por mudança de CPF', ...novo('adm-cpf') };
export const ColaboradorNovoUnidadeVariavel: Story = { name: 'Novo · 3. Contrato · salário só variável', ...novo('unidade-variavel') };
export const ColaboradorNovoErros: Story = { name: 'Novo · com erros', ...novo('erros') };
export const ColaboradorNovoLimite: Story = { name: 'Novo · limite atingido (MEI)', ...novo('limite') };
export const ColaboradorNovoErroSalvar: Story = { name: 'Novo · erro ao salvar', ...novo('erro-salvar') };
export const ColaboradorNovoDependentes: Story = { name: 'Novo · Empregador doméstico · 4. Dependentes', ...novo('dependentes', 'empregador') };
export const ColaboradorNovoDependentesMei: Story = { name: 'Novo · MEI · 4. Dependentes', ...novo('dependentes') };

/* ---- Afastamento e desligamento ---- */
const afastamento = (estado: EstadoAfastamento, perfil: Perfil = 'mei') => tela('colaborador-afastamento', 'colaboradores', (c) => <Afastamento ctx={c} estado={estado} />, perfil);
export const ColaboradorAfastamento: Story = { name: 'Afastamento temporário', ...afastamento('padrao') };
export const ColaboradorAfastamentoFerias: Story = { name: 'Afastamento · férias (término obrigatório)', ...afastamento('ferias') };
export const ColaboradorAfastamentoErros: Story = { name: 'Afastamento · com erros', ...afastamento('erros') };
export const ColaboradorAfastamentoErroSalvar: Story = { name: 'Afastamento · erro ao salvar', ...afastamento('erro-salvar') };
const desligamento = (estado: EstadoDesligamento, perfil: Perfil = 'mei') => tela('colaborador-desligamento', 'colaboradores', (c) => <Desligamento ctx={c} estado={estado} />, perfil);
export const ColaboradorDesligamento: Story = { name: 'Desligamento', ...desligamento('padrao') };
export const ColaboradorDesligamentoErros: Story = { name: 'Desligamento · com erros', ...desligamento('erros') };
export const ColaboradorDesligamentoConfirmar: Story = { name: 'Desligamento · confirmação', ...desligamento('confirmar') };
export const ColaboradorDesligamentoErroSalvar: Story = { name: 'Desligamento · erro ao desligar', ...desligamento('erro-salvar') };

/* ---- 3. Detalhe ---- */
const detalhe = (estado: EstadoDetalhe, perfil: Perfil = 'mei', aba: 0 | 1 | 2 = 0, situacoes: Record<string, Situacao> = {}) => tela('colaborador-detalhe', 'colaboradores', (c) => <ColaboradorDetalhe ctx={c} estado={estado} aba={aba} />, perfil, situacoes);
export const ColaboradorDetalheTela: Story = { name: 'Detalhe do colaborador', ...detalhe('padrao') };
export const ColaboradorDetalheEmpregador: Story = { name: 'Detalhe · empregador (com dependente)', ...detalhe('padrao', 'empregador') };
export const ColaboradorDetalheDependentes: Story = { name: 'Detalhe · aba Dependentes', ...detalhe('padrao', 'empregador', 1) };
export const ColaboradorDetalheFolha: Story = { name: 'Detalhe · aba Folha', ...detalhe('padrao', 'mei', 2) };
export const ColaboradorFolhaExcluir: Story = { name: 'Detalhe · aba Folha · excluir remuneração', ...tela('colaborador-detalhe', 'colaboradores', (c) => <ColaboradorDetalhe ctx={c} aba={2} excluirFolha />) };
export const ColaboradorDetalheAfastado: Story = { name: 'Detalhe · afastado (MEI)', ...detalhe('padrao', 'mei', 0, { c1: 'afastado' }) };
export const ColaboradorDetalheRetorno: Story = { name: 'Detalhe · registrar retorno ao trabalho', ...detalhe('retorno', 'mei', 0, { c1: 'afastado' }) };
export const ColaboradorDetalheInativo: Story = { name: 'Detalhe · inativo (desligado)', ...detalhe('padrao', 'mei', 0, { c1: 'inativo' }) };
export const ColaboradorDetalheCarregando: Story = { name: 'Detalhe · carregando', ...detalhe('carregando') };
export const ColaboradorDetalheErro: Story = { name: 'Detalhe · erro', ...detalhe('erro') };

/* ---- 4. Folha do mês ---- */
const folha = (estado: EstadoFolha, perfil: Perfil = 'mei') => tela('folha', 'folha', (c) => <Folha ctx={c} estado={estado} />, perfil);
export const FolhaDoMes: Story = { name: 'Folha de pagamento', ...folha('padrao') };
export const FolhaEmpregador: Story = { name: 'Folha · empregador', ...folha('padrao', 'empregador') };
export const FolhaSemFolha: Story = { name: 'Folha · mês sem folha', ...folha('sem-folha') };
export const FolhaVazia: Story = { name: 'Folha · sem colaborador', ...folha('vazio') };
export const FolhaCarregando: Story = { name: 'Folha · carregando', ...folha('carregando') };
export const FolhaErro: Story = { name: 'Folha · erro', ...folha('erro') };
const folhaMes = (competenciaInicial: string, perfil: Perfil = 'mei', estado: EstadoFolha = 'padrao') => tela('folha', 'folha', (c) => <Folha ctx={c} estado={estado} competenciaInicial={competenciaInicial} />, perfil);
export const FolhaAmbos: Story = { name: 'Folha · MEI e doméstico', ...folha('padrao', 'ambos') };
export const FolhaAmbosExcluida: Story = { name: 'Folha · MEI e doméstico · remuneração excluída (MEI)', ...folha('sem-remuneracao', 'ambos') };
export const FolhaAmbosUmEncerrado: Story = { name: 'Folha · MEI e doméstico · só o MEI encerrado', ...folha('mei-encerrada', 'ambos') };
export const FolhaAmbosEncerrados: Story = { name: 'Folha · MEI e doméstico · os dois encerrados', ...folha('encerradas', 'ambos') };
export const FolhaSemRemuneracao: Story = { name: 'Folha · colaborador sem remuneração (excluída)', ...folha('sem-remuneracao', 'empregador') };
export const FolhaExcluirRemuneracao: Story = { name: 'Folha · excluir remuneração (confirmação)', ...folha('excluir') };
export const FolhaExcluirRemuneracaoEncerrada: Story = { name: 'Folha · excluir remuneração de folha encerrada (reabrir)', ...folhaMes('2026-11', 'mei', 'excluir') };
export const FolhaMesConcluido: Story = { name: 'Folha · mês concluído (novembro)', ...folhaMes('2026-11') };
export const Folha13Salario: Story = { name: 'Folha · 13º salário de 2025', ...folhaMes('2025-13', 'empregador') };
const folhaDetalhe = (estado: EstadoFolhaDetalhe, perfil: Perfil = 'mei', extra: Partial<Parameters<typeof FolhaDetalhe>[0]> = {}) =>
  tela('folha-detalhe', 'folha', (c) => <FolhaDetalhe ctx={c} estado={estado} competencia={COMPETENCIA_VIGENTE} {...extra} />, perfil);
export const FolhaDetalheTela: Story = { name: 'Folha · detalhe da remuneração', ...folhaDetalhe('padrao') };
export const FolhaDetalheEmpregador: Story = { name: 'Folha · detalhe · empregador', ...folhaDetalhe('padrao', 'empregador') };
export const FolhaDetalheVencimentos: Story = { name: 'Folha · adicionar outros vencimentos/pagamentos', ...folhaDetalhe('padrao', 'mei', { abrir: 'vencimento' }) };
export const FolhaDetalheVencimentosBusca: Story = { name: 'Folha · adicionar vencimentos (busca "bon")', ...folhaDetalhe('padrao', 'mei', { abrir: 'vencimento', buscaInicial: 'bon' }) };
export const FolhaDetalheDescontos: Story = { name: 'Folha · adicionar outros descontos', ...folhaDetalhe('padrao', 'mei', { abrir: 'desconto' }) };
export const FolhaDetalheRecalcular: Story = { name: 'Folha · recalcular remuneração (sugestão para revisar)', ...folhaDetalhe('padrao', 'mei', { modo: 'recalcular' }) };
export const FolhaDetalheInformarManual: Story = { name: 'Folha · informar remuneração manualmente', ...folhaDetalhe('padrao', 'mei', { modo: 'manual' }) };
export const FolhaDetalheConcluida: Story = { name: 'Folha · detalhe de folha concluída', ...folhaDetalhe('padrao', 'mei', { competencia: '2026-11' }) };
export const FolhaDetalheCarregando: Story = { name: 'Folha · detalhe · carregando', ...folhaDetalhe('carregando') };
export const FolhaDetalheSalvando: Story = { name: 'Folha · detalhe · salvando', ...folhaDetalhe('salvando') };
export const FolhaDetalheErroSalvar: Story = { name: 'Folha · detalhe · erro ao salvar', ...folhaDetalhe('erro-salvar') };
const folhaEncerrar = (estado: EstadoFolhaEncerrar, perfil: Perfil = 'empregador', empregador?: Empregador) => tela('folha-encerrar', 'folha', (c) => <FolhaEncerrar ctx={c} estado={estado} competencia={COMPETENCIA_VIGENTE} empregador={empregador} />, perfil);
export const FolhaEncerrarPrevia: Story = { name: 'Folha · encerrar (prévia do DAE)', ...folhaEncerrar('previa') };
export const FolhaEncerrarPreviaMei: Story = { name: 'Folha · encerrar (prévia do DAE só MEI)', ...folhaEncerrar('previa', 'mei') };
export const FolhaEncerrarPreviaAmbosMei: Story = { name: 'Folha · encerrar (prévia do DAE · MEI e doméstico, folha do MEI)', ...folhaEncerrar('previa', 'ambos', 'mei') };
export const FolhaEncerrarPreviaAmbosDomestico: Story = { name: 'Folha · encerrar (prévia do DAE · MEI e doméstico, folha da pessoa física)', ...folhaEncerrar('previa', 'ambos', 'domestico') };
export const FolhaEncerradaAmbosMei: Story = { name: 'Folha · encerrada · MEI e doméstico (guia do MEI)', ...folhaEncerrar('encerrada', 'ambos', 'mei') };
export const FolhaEncerrada: Story = { name: 'Folha · encerrada com sucesso', ...folhaEncerrar('encerrada') };
export const FolhaEncerrarErro: Story = { name: 'Folha · erro ao encerrar', ...folhaEncerrar('erro-confirmar') };
const folhaGerar = (estado: EstadoFolhaGerar, perfil: Perfil = 'mei') => tela('folha-gerar', 'folha', (c) => <FolhaGerar ctx={c} estado={estado} />, perfil);
export const FolhaGerarTela: Story = { name: 'Gerar folha', ...folhaGerar('padrao') };
export const FolhaGerarErro: Story = { name: 'Gerar folha · erro ao gerar', ...folhaGerar('erro-salvar') };
export const FolhaErroRecibo: Story = { name: 'Folha · erro ao baixar recibo', ...folha('erro-recibo') };

/* ---- 5. Equipe → Guias: abas DAE e FGTS Digital (conforme perfil e cadastro de colaboradores) ---- */
// DAE: a consulta de guias que já existia, incorporada sem mudanças (ids das stories mantidos)
/**
 * O estado de demonstração (janela aberta, erro…) vale só na primeira vez que a tela abre: ao ir para a folha e voltar, a tela volta ao normal,
 * como no produto (sem isso a janela reabria sozinha ao voltar).
 */
const UmaVez = ({ vez, children }: { vez: { usado: boolean }; children: (primeira: boolean) => ReactNode }) => {
  const [primeira] = useState(() => !vez.usado);
  useEffect(() => () => { vez.usado = true; }, [vez]);
  return <>{children(primeira)}</>;
};
const telaGuias = (render: (ctx: RotaCtx, primeira: boolean) => ReactNode, perfil: Perfil = 'mei', situacoes: Record<string, Situacao> = {}, autorizacao?: AutorizacaoFgts | 'aguardando'): Story => ({
  render: () => {
    reiniciarFolha();
    const vez = { usado: false };
    const r: Rotas = { ...rotas, guias: { ativo: 'guias', render: (c) => <UmaVez vez={vez}>{(p) => render(c, p)}</UmaVez> } };
    return <ComSituacoes inicial={situacoes} semVinculos={[]} autorizacao={autorizacao}><Moldura rotas={r} inicial="guias" perfilPadrao={perfil} /></ComSituacoes>;
  },
});
const guias = (estado: EstadoGuias, perfil: Perfil = 'mei') => telaGuias((c, p) => <GuiasArea ctx={c} estadoDae={p ? estado : 'padrao'} />, perfil);
export const ConsultarGuias: Story = { name: 'Guias · DAE · MEI com funcionário', ...guias('padrao') };
export const ConsultarGuiasEmpregador: Story = { name: 'Guias · DAE · empregador doméstico com empregado (só DAE)', ...guias('padrao', 'empregador') };
export const ConsultarGuiasAmbos: Story = { name: 'Guias · DAE · MEI e doméstico', ...guias('padrao', 'ambos') };
export const ConsultarGuiasDetalhar: Story = { name: 'Guias · DAE · detalhar guia', ...guias('detalhar', 'ambos') };
export const ConsultarGuiasEmitir: Story = { name: 'Guias · DAE · emitir guia', ...guias('emitir') };
export const ConsultarGuiasVazio: Story = { name: 'Guias · DAE · vazio', ...guias('vazio') };
export const ConsultarGuiasCarregando: Story = { name: 'Guias · DAE · carregando', ...guias('carregando') };
export const ConsultarGuiasErro: Story = { name: 'Guias · DAE · erro', ...guias('erro') };
// Sem colaborador cadastrado: a área explica e leva ao cadastro (cadastrar um colaborador libera as abas sem configurar nada)
export const GuiasMeiSemFuncionario: Story = { name: 'Guias · MEI sem funcionário (estado informativo)', ...tela('guias', 'guias', (c) => <GuiasArea ctx={c} />, 'mei', {}, ['mei', 'domestico']) };
export const GuiasEmpregadorSemEmpregado: Story = { name: 'Guias · empregador doméstico sem empregado (estado informativo)', ...tela('guias', 'guias', (c) => <GuiasArea ctx={c} />, 'empregador', {}, ['mei', 'domestico']) };
// Fluxo para conferir a atualização automática: o formulário de colaborador já vem preenchido (último passo); ao salvar e voltar para Guias, as abas aparecem
const fluxoCadastro = (perfil: Perfil, vinculo: Vinculo): Story => {
  const r: Rotas = {
    ...rotas,
    guias: { ativo: 'guias', render: (c) => <GuiasArea ctx={c} /> },
    'colaborador-novo': { ativo: 'colaboradores', render: (c) => <NovoColaborador ctx={c} estado="dependentes" vinculoInicial={vinculo} /> },
  };
  return { render: () => { reiniciarFolha(); return <ComSituacoes inicial={{}} semVinculos={[vinculo]}><Moldura rotas={r} inicial="guias" perfilPadrao={perfil} /></ComSituacoes>; } };
};
export const GuiasFluxoCadastroMei: Story = { name: 'Guias · fluxo MEI: cadastrar funcionário libera DAE e FGTS Digital', ...fluxoCadastro('mei', 'mei') };
export const GuiasFluxoCadastroEmpregador: Story = { name: 'Guias · fluxo doméstico: cadastrar empregado libera o DAE', ...fluxoCadastro('empregador', 'domestico') };
// FGTS Digital (só MEI com funcionário): estrutura demonstrativa, a emissão real depende da integração
// Autorização do FGTS Digital: nas stories de débito ela já está concedida; as de autorização mostram cada momento (nunca autorizou, aguardando o gov.br, vencendo, vencida)
const fgts = (estado: EstadoFgts, situacoes: Record<string, Situacao> = {}, autorizacao: AutorizacaoFgts | 'aguardando' = 'ativa') =>
  telaGuias((c, p) => <GuiasArea ctx={c} abaInicial="fgts" fgts={p ? estado : 'auto'} />, 'mei', situacoes, autorizacao);
export const GuiasFgtsNaoAutorizado: Story = { name: 'Guias · FGTS Digital · autorizar acesso (nunca autorizou)', ...fgts('auto', {}, 'nunca') };
export const GuiasFgtsNaoAutorizadoDesligado: Story = { name: 'Guias · FGTS Digital · autorizar acesso (já há colaborador desligado)', ...fgts('auto', { c1: 'inativo' }, 'nunca') };
export const GuiasFgtsAguardandoGov: Story = { name: 'Guias · FGTS Digital · aguardando concluir no gov.br', ...fgts('auto', {}, 'aguardando') };
export const GuiasFgtsNenhum: Story = { name: 'Guias · FGTS Digital · autorizado, nenhum débito disponível', ...fgts('auto') };
export const GuiasFgtsAutorizacaoVencendo: Story = { name: 'Guias · FGTS Digital · autorização perto de vencer (renovar)', ...fgts('disponivel', {}, 'vencendo') };
export const GuiasFgtsAutorizacaoRevogada: Story = { name: 'Guias · FGTS Digital · autorização revogada (consulta e emissão pausadas)', ...fgts('disponivel', {}, 'revogada') };
export const GuiasFgtsAutorizacaoVencida: Story = { name: 'Guias · FGTS Digital · autorização vencida (consulta e emissão pausadas)', ...fgts('disponivel', {}, 'vencida') };
export const GuiasFgtsDesligado: Story = { name: 'Guias · FGTS Digital · colaborador desligado (aguardando processamento)', ...fgts('auto', { c1: 'inativo' }) };
export const GuiasFgtsDisponivel: Story = { name: 'Guias · FGTS Digital · débito disponível (demonstrativo)', ...fgts('disponivel') };
export const GuiasFgtsEmitindo: Story = { name: 'Guias · FGTS Digital · emissão em andamento (demonstrativo)', ...fgts('emitindo') };
export const GuiasFgtsEmitida: Story = { name: 'Guias · FGTS Digital · guia emitida, pagamento pendente (demonstrativo)', ...fgts('emitida') };
export const GuiasFgtsConfirmado: Story = { name: 'Guias · FGTS Digital · pagamento confirmado (demonstrativo)', ...fgts('confirmado') };
export const GuiasFgtsCarregando: Story = { name: 'Guias · FGTS Digital · carregando', ...fgts('carregando') };
export const GuiasFgtsErroConsulta: Story = { name: 'Guias · FGTS Digital · erro na consulta', ...fgts('erro-consulta') };
export const GuiasFgtsErroEmissao: Story = { name: 'Guias · FGTS Digital · erro na emissão (demonstrativo)', ...fgts('erro-emissao') };
const guiasEditar = (competencia: string, perfil: Perfil, empregador: Empregador) => tela('guias-editar', 'guias', (c) => <GuiasEditar ctx={c} competencia={competencia} empregador={empregador} />, perfil);
export const GuiasAbaterEditar: Story = { name: 'Abater ou editar guia · MEI (pago em parte)', ...guiasEditar('2026-10', 'mei', 'mei') };
export const GuiasAbaterEditarEmpregador: Story = { name: 'Abater ou editar guia · empregador doméstico (pago em parte)', ...guiasEditar('2026-10', 'empregador', 'domestico') };
export const GuiasAbaterEditarPendente: Story = { name: 'Abater ou editar guia · sem pagamento processado', ...guiasEditar('2026-11', 'mei', 'mei') };

/* ---- 6. Assinatura ---- */
const assinatura = (props: Omit<AssinaturaProps, 'ctx'> = {}, perfil: Perfil = 'mei') =>
  tela('assinatura', 'assinatura', (c) => <Assinatura ctx={c} {...props} />, perfil);
export const AssinaturaTela: Story = { name: 'Assinatura', ...assinatura() };
export const AssinaturaEmpregador: Story = { name: 'Assinatura · empregador', ...assinatura({}, 'empregador') };
export const AssinaturaAtraso: Story = { name: 'Assinatura · em atraso (dentro do prazo)', ...assinatura({ estado: 'atraso' }) };
export const AssinaturaAtrasoRecusada: Story = { name: 'Assinatura · em atraso (nova tentativa recusada)', ...assinatura({ estado: 'atraso', retentativa: 'recusada' }) };
export const AssinaturaCancelarPlanoMaisBaixo: Story = { name: 'Assinatura · cancelar (plano mais baixo, sem downgrade)', ...assinatura({ abrir: 'cancelar', planoAtual: 'plano-1' }) };
export const AssinaturaCancelada: Story = { name: 'Assinatura · cancelada', ...assinatura({ estado: 'cancelada' }) };
export const AssinaturaCancelar: Story = { name: 'Assinatura · cancelar (confirmação)', ...assinatura({ abrir: 'cancelar' }) };
const cartao = (recusado: boolean) => tela('assinatura-cartao', 'assinatura', (c) => <CartaoRota ctx={c} recusado={recusado} />);
export const AssinaturaCartao: Story = { name: 'Assinatura · atualizar cartão', ...cartao(false) };
export const AssinaturaCartaoRecusado: Story = { name: 'Assinatura · cartão recusado', ...cartao(true) };
export const AssinaturaReativar: Story = { name: 'Assinatura · reativar (escolher o plano)', ...tela('assinatura-reativar', 'assinatura', (c) => <AssinaturaPlano ctx={c} modo="reativar" />) };
export const AssinaturaCarregando: Story = { name: 'Assinatura · carregando', ...assinatura({ estado: 'carregando' }) };
export const AssinaturaErro: Story = { name: 'Assinatura · erro', ...assinatura({ estado: 'erro' }) };

/** Enquanto o prazo corre: na home o aviso é um modal; nas outras telas do app é a faixa no topo (aqui, em Orçamentos). */
const rotasAviso: Rotas = {
  inicio: {
    ativo: 'inicio',
    render: (c) => (
      <>
        <Dashboard mei={c.perfis.includes('mei')} onNavigate={c.ir} />
        <ModalAtraso ctx={c} />
      </>
    ),
  },
  orcamentos: {
    ativo: 'orcamentos',
    render: (c) => (
      <Stack gap="lg">
        <AvisoAtraso onAtualizar={() => c.ir('assinatura-cartao')} />
        {rotasVendas.orcamentos.render(c)}
      </Stack>
    ),
  },
  assinatura: { ativo: 'assinatura', render: (c) => <Assinatura ctx={c} estado="atraso" /> },
  'assinatura-cartao': { ativo: 'assinatura', render: (c) => <CartaoRota ctx={c} situacao="atraso" /> },
};
export const AssinaturaAvisoNaHome: Story = { name: 'Aviso de atraso · modal na home', render: () => <Moldura rotas={rotasAviso} inicial="inicio" /> };
export const AssinaturaAvisoEmOutraTela: Story = { name: 'Aviso de atraso · faixa em outra tela', render: () => <Moldura rotas={rotasAviso} inicial="orcamentos" /> };

/* ---- 7. Mudar de plano ---- */
const plano = (estado: EstadoPlano) => tela('assinatura-plano', 'assinatura', (c) => <AssinaturaPlano ctx={c} estado={estado} />);
export const AssinaturaPlanoTela: Story = { name: 'Mudar de plano', ...plano('padrao') };
export const AssinaturaPlanoUpgrade: Story = { name: 'Mudar de plano · upgrade', ...plano('upgrade') };
export const AssinaturaPlanoDowngrade: Story = { name: 'Mudar de plano · downgrade', ...plano('downgrade') };
export const AssinaturaPlanoErroPagamento: Story = { name: 'Mudar de plano · cartão recusado', ...plano('erro-pagamento') };
export const AssinaturaPlanoSucesso: Story = { name: 'Mudar de plano · upgrade concluído', ...plano('sucesso') };
export const AssinaturaPlanoAgendado: Story = { name: 'Mudar de plano · downgrade agendado', ...plano('agendado') };
/** Vem de Meu perfil › Alterar meus perfis: quem é só MEI adiciona o empregador doméstico e precisa do plano que atende os dois. */
export const AssinaturaPlanoPerfil: Story = { name: 'Mudar de plano · para adicionar perfil', ...tela('assinatura-plano-perfil', 'perfil', (c) => <AssinaturaPlano ctx={c} modo="perfil" alvo={['mei', 'empregador']} />) };
export const AssinaturaPlanoPerfilErro: Story = { name: 'Mudar de plano · para adicionar perfil · cartão recusado', ...tela('assinatura-plano-perfil', 'perfil', (c) => <AssinaturaPlano ctx={c} modo="perfil" alvo={['mei', 'empregador']} estado="erro-pagamento" />) };
export const AssinaturaPlanoCarregando: Story = { name: 'Mudar de plano · carregando', ...plano('carregando') };

/* ---- 8. Acesso bloqueado por inadimplência (só "Assinatura" acessível) ---- */
const rotasBloqueio: Rotas = {
  'assinatura-bloqueada': { ativo: 'assinatura', render: (c) => <Assinatura ctx={c} estado="bloqueada" modalBloqueio /> },
  assinatura: { ativo: 'assinatura', render: (c) => <Assinatura ctx={c} estado="bloqueada" /> },
};
export const AssinaturaBloqueada: Story = { name: 'Acesso bloqueado · modal', render: () => <Moldura rotas={rotasBloqueio} inicial="assinatura-bloqueada" /> };
export const AssinaturaBloqueadaPagina: Story = { name: 'Acesso bloqueado · tela de Assinatura', render: () => <Moldura rotas={rotasBloqueio} inicial="assinatura" /> };

/* ---- 9. Minha empresa ---- */
const empresa = (props: Omit<EmpresaProps, 'ctx'> = {}) => tela('empresa', 'empresa', (c) => <Empresa ctx={c} {...props} />);
export const EmpresaTela: Story = { name: 'Minha empresa', ...empresa() };
export const EmpresaReceitaBuscando: Story = { name: 'Empresa · atualizando com a Receita', ...empresa({ receita: 'buscando' }) };
export const EmpresaReceitaOk: Story = { name: 'Empresa · dados atualizados', ...empresa({ receita: 'ok' }) };
export const EmpresaReceitaFalha: Story = { name: 'Empresa · falha na Receita', ...empresa({ receita: 'falha' }) };
export const EmpresaErros: Story = { name: 'Empresa · com erros', ...empresa({ estado: 'erros' }) };
export const EmpresaLogo: Story = { name: 'Empresa · logotipo enviado', ...empresa({ logo: true }) };
export const EmpresaCertEnviando: Story = { name: 'Empresa · certificado enviando', ...empresa({ certificado: 'enviando' }) };
export const EmpresaCertValido: Story = { name: 'Empresa · certificado válido', ...empresa({ certificado: 'valido' }) };
export const EmpresaCertErroSenha: Story = { name: 'Empresa · certificado com senha incorreta', ...empresa({ certificado: 'erro-senha' }) };
export const EmpresaCertErroArquivo: Story = { name: 'Empresa · certificado com arquivo inválido', ...empresa({ certificado: 'erro-arquivo' }) };
export const EmpresaCarregando: Story = { name: 'Empresa · carregando', ...empresa({ estado: 'carregando' }) };
export const EmpresaErro: Story = { name: 'Empresa · erro', ...empresa({ estado: 'erro' }) };

/* ---- 10. Certificado digital (parceiros) ---- */
const cert = (estado: EstadoCertificado) => tela('certificado', 'certificado', (c) => <Certificado ctx={c} estado={estado} />);
export const CertificadoParceiros: Story = { name: 'Certificado digital', ...cert('padrao') };
export const CertificadoAjuda: Story = { name: 'Certificado · ajuda (o que é)', ...cert('ajuda') };
export const CertificadoComCertificado: Story = { name: 'Certificado · já enviado', ...cert('com-certificado') };
export const CertificadoVazio: Story = { name: 'Certificado · sem parceiros', ...cert('vazio') };
export const CertificadoCarregando: Story = { name: 'Certificado · carregando', ...cert('carregando') };
export const CertificadoErro: Story = { name: 'Certificado · erro', ...cert('erro') };
export const CertificadoValidando: Story = { name: 'Certificado · validando o arquivo', ...cert('enviando') };
export const CertificadoErroSenha: Story = { name: 'Certificado · senha incorreta', ...cert('erro-senha') };
export const CertificadoErroArquivo: Story = { name: 'Certificado · arquivo inválido', ...cert('erro-arquivo') };
export const CertificadoSubstituindo: Story = { name: 'Certificado · substituindo', ...cert('substituindo') };
export const CertificadoSubstituindoArquivo: Story = { name: 'Certificado · substituindo com arquivo escolhido', ...cert('substituindo-arquivo') };
