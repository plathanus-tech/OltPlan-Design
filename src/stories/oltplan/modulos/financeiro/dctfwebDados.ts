/**
 * Dados de exemplo da DCTFWeb (só para o protótipo; nada daqui é oficial).
 * REGRA (contabilidade): o MEI com empregado NÃO emite DARF. A DCTFWeb é gerada e transmitida automaticamente a partir do eSocial,
 * quando a folha é encerrada (S-1299), e o pagamento é só pelo DAE mensal, em Guias. A tela é de acompanhamento.
 * No produto, declarações e débitos vêm das integrações com a Receita Federal (a confirmar quais operações existem).
 * O OltPlan não recalcula nenhum valor. Os códigos de receita abaixo são ILUSTRATIVOS.
 */
export type Variante = 'mei-com' | 'mei-sem' | 'domestico';
/** aguardando: a folha foi enviada ao eSocial, mas a DCTFWeb ainda não processou · ativa: gerada e transmitida automaticamente · retificada: substituída por outra. */
export type SituacaoDecl = 'aguardando' | 'ativa' | 'retificada';

export interface LinhaDebito {
  codigo: string; descricao: string; original: number;
}
export interface Declaracao {
  id: string; periodo: string; categoria: 'Original' | 'Retificadora';
  situacao: SituacaoDecl;
  /** Datas ISO; vazias quando ainda não existem. A transmissão é automática, junto com a geração. */
  geradaEm: string; transmitidaEm: string;
  /** Data em que a folha foi enviada ao eSocial, quando ainda aguarda processamento. */
  enviadaEsocialEm?: string;
  /** Declaração que substituiu esta (quando retificada). */
  substituidaPor?: string;
  linhas: LinhaDebito[];
}

export const selecaoDctfweb: { id: string } = { id: 'd2' };
/** Aba de Guias a abrir ao voltar do detalhe da declaração (a DCTFWeb é uma aba de Equipe → Guias). */
export const memoriaGuias: { aba: 'dae' | 'dctfweb' | 'fgts' | null } = { aba: null };

const L = (codigo: string, descricao: string, original: number): LinhaDebito => ({ codigo, descricao, original });
const PATRONAL = (v: number) => L('1600', 'Contribuição previdenciária do empregador', v);
const SEGURADO = (v: number) => L('1601', 'Contribuição previdenciária do segurado', v);

const DECLARACOES_MEI: Declaracao[] = [
  { id: 'd1', periodo: '2026-12', categoria: 'Original', situacao: 'aguardando', geradaEm: '', transmitidaEm: '', enviadaEsocialEm: '2026-12-14', linhas: [] },
  { id: 'd2', periodo: '2026-11', categoria: 'Original', situacao: 'ativa', geradaEm: '2026-12-03', transmitidaEm: '2026-12-03', linhas: [PATRONAL(49.5), SEGURADO(123.75)] },
  { id: 'd3', periodo: '2026-10', categoria: 'Original', situacao: 'ativa', geradaEm: '2026-11-10', transmitidaEm: '2026-11-10', linhas: [PATRONAL(49.5), SEGURADO(123.75)] },
  { id: 'd4', periodo: '2026-09', categoria: 'Original', situacao: 'ativa', geradaEm: '2026-10-09', transmitidaEm: '2026-10-09', linhas: [PATRONAL(49.5), SEGURADO(123.75)] },
  { id: 'd5', periodo: '2026-08', categoria: 'Original', situacao: 'ativa', geradaEm: '2026-09-08', transmitidaEm: '2026-09-08', linhas: [PATRONAL(49.5), SEGURADO(123.75)] },
  { id: 'd6', periodo: '2026-07', categoria: 'Retificadora', situacao: 'ativa', geradaEm: '2026-08-14', transmitidaEm: '2026-08-14', linhas: [PATRONAL(52.5), SEGURADO(131.25)] },
  { id: 'd7', periodo: '2026-07', categoria: 'Original', situacao: 'retificada', geradaEm: '2026-08-07', transmitidaEm: '2026-08-07', substituidaPor: 'd6', linhas: [PATRONAL(49.5), SEGURADO(123.75)] },
];

const DECLARACOES_DOMESTICO: Declaracao[] = [
  {
    id: 'e1', periodo: '2026-11', categoria: 'Original', situacao: 'ativa', geradaEm: '2026-12-02', transmitidaEm: '2026-12-02',
    linhas: [L('1620', 'Contribuição previdenciária do empregador doméstico', 132), SEGURADO(123.75)],
  },
];

export const declaracoesDe = (v: Variante): Declaracao[] => (v === 'mei-com' ? DECLARACOES_MEI : v === 'domestico' ? DECLARACOES_DOMESTICO : []);
export const declaracaoPorId = (id: string): Declaracao | undefined => [...DECLARACOES_MEI, ...DECLARACOES_DOMESTICO].find((d) => d.id === id);

const arred = (n: number) => Math.round(n * 100) / 100;
export const totalDebitos = (d: Declaracao) => arred(d.linhas.reduce((t, l) => t + l.original, 0));
export const temValores = (d: Declaracao) => d.situacao !== 'aguardando';

/** Mês e ano por extenso, como no restante do produto ("Outubro de 2026"). */
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
export const periodoTexto = (p: string) => `${MESES[Number(p.slice(5, 7)) - 1]} de ${p.slice(0, 4)}`;

export const ANOS_DCTFWEB = [2026, 2025];
export const SITUACAO_DECL: Record<SituacaoDecl, { texto: string; status: 'success' | 'warning' | 'info' | 'neutral' }> = {
  aguardando: { texto: 'Aguardando processamento', status: 'info' },
  ativa: { texto: 'Ativa', status: 'success' },
  retificada: { texto: 'Retificada', status: 'neutral' },
};
