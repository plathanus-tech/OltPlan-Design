/** Dados de exemplo do módulo Gestão (colaboradores, folha, guias, assinatura, parceiros). Nada aqui é real. */
import { useSyncExternalStore } from 'react';
import { PLANOS } from '../../cadastroUtil';

/** Dependente (campos do eSocial). Sim/Não guardados como 'sim' | 'nao' | '' (não respondido). */
export type Dependente = {
  nome: string; cpf: string; nascimento: string; parentesco: string; tipo: string; ir: string; salarioFamilia: string; incapacidade: string;
};
/** A quem o colaborador pertence: ao MEI (CNPJ) ou ao empregador doméstico (CPF). Só aparece quando a pessoa tem os dois perfis. */
export type Vinculo = 'mei' | 'domestico';
export const ROTULO_VINCULO: Record<Vinculo, string> = { mei: 'MEI Marina Duarte', domestico: 'Pessoa física' };

export type Colaborador = {
  vinculo: Vinculo;
  id: string; nome: string; cpf: string; nascimento: string; celular: string; funcao: string; admissao: string;
  jornada: string; salario: number; status: 'ativo';
  /** Códigos das tabelas do eSocial (ver esocial.ts). */
  sexo: string; raca: string; instrucao: string; categoria: string; cbo: string; regimeJornada: string; tipoJornada: string;
  endereco: string;
  /** Dados do cadastro que o detalhe mostra na mesma ordem do formulário. */
  paisNasc: string; paisNac: string; estadoCivil: string; pcd: 'sim' | 'nao';
  regimePrev: string; tipoAdm: string; indAdm: string; natureza: string;
  dependentes: Dependente[];
};

export const COLABORADOR_MEI: Colaborador = {
  vinculo: 'mei', id: 'c1', nome: 'Rafael Nogueira Lima', cpf: '529.982.247-25', nascimento: '1994-05-12', celular: '(11) 98888-1234',
  funcao: 'Auxiliar administrativo', admissao: '2026-03-02', jornada: '44 horas por semana', salario: 1650, status: 'ativo', dependentes: [],
  sexo: 'M', raca: '3', instrucao: '07', categoria: '101', cbo: '4110-05', regimeJornada: '1', tipoJornada: '5',
  endereco: 'Rua das Acácias, 120, apto 31 · Vila Mariana · São Paulo/SP · 04101-000',
    paisNasc: '105', paisNac: '105', estadoCivil: '1', pcd: 'nao', regimePrev: '1', tipoAdm: '1', indAdm: '1', natureza: '1',
};

export const COLABORADORES_EMPREGADOR: Colaborador[] = [
  {
    vinculo: 'domestico', id: 'c2', nome: 'Luciana Barbosa Santos', cpf: '111.444.777-35', nascimento: '1988-09-21', celular: '(21) 97777-4321',
    funcao: 'Empregada doméstica', admissao: '2024-08-05', jornada: '44 horas por semana', salario: 1621, status: 'ativo',
    sexo: 'F', raca: '2', instrucao: '05', categoria: '104', cbo: '5121-05', regimeJornada: '1', tipoJornada: '4',
    endereco: 'Rua Barão de Mesquita, 455 · Tijuca · Rio de Janeiro/RJ · 20540-004',
    paisNasc: '105', paisNac: '105', estadoCivil: '1', pcd: 'nao', regimePrev: '1', tipoAdm: '1', indAdm: '1', natureza: '1',
    dependentes: [{ nome: 'Pedro Barbosa Santos', cpf: '390.533.447-05', nascimento: '2016-04-11', parentesco: 'Filho(a) ou enteado(a)', tipo: '03', ir: 'sim', salarioFamilia: 'sim', incapacidade: 'nao' }],
  },
  {
    vinculo: 'domestico', id: 'c3', nome: 'Eliane Cardoso Rocha', cpf: '168.995.350-09', nascimento: '1975-02-03', celular: '(21) 96666-9876',
    funcao: 'Cuidadora de idosos', admissao: '2025-06-16', jornada: '36 horas por semana', salario: 1980, status: 'ativo', dependentes: [],
    sexo: 'F', raca: '1', instrucao: '07', categoria: '104', cbo: '5162-10', regimeJornada: '1', tipoJornada: '2',
    endereco: 'Rua Conde de Bonfim, 820 · Tijuca · Rio de Janeiro/RJ · 20530-002',
    paisNasc: '105', paisNac: '105', estadoCivil: '1', pcd: 'nao', regimePrev: '1', tipoAdm: '1', indAdm: '1', natureza: '1',
  },
];

/** Vínculos que ainda não têm colaborador cadastrado. O protótipo parte do cadastro completo; as stories "sem funcionário" retiram um vínculo e o cadastro de colaborador o devolve. */
const semCadastro = new Set<Vinculo>();

/** Colaboradores de quem tem só MEI, só empregador ou os dois perfis (nesse caso, os dois grupos juntos). */
/** Colaborador aberto na lista; o detalhe, o afastamento e o desligamento usam o mesmo (só para o protótipo). */
export const selecao: { id: string | null } = { id: null };
export const colaboradorAberto = (perfis: string[]): Colaborador => {
  const todos = colaboradoresDoPerfil(perfis);
  return todos.find((c) => c.id === selecao.id) ?? todos[0];
};

export const colaboradoresDoPerfil = (perfis: string[]): Colaborador[] => [
  ...(perfis.includes('mei') && !semCadastro.has('mei') ? [COLABORADOR_MEI] : []),
  ...(perfis.includes('empregador') && !semCadastro.has('domestico') ? COLABORADORES_EMPREGADOR : []),
];

export const JORNADAS = ['44 horas por semana', '40 horas por semana', '36 horas por semana', '30 horas por semana', '20 horas por semana']
  .map((j) => ({ value: j, label: j }));
export const PARENTESCOS = ['Filho(a)', 'Cônjuge ou companheiro(a)', 'Enteado(a)', 'Pai ou mãe', 'Outro'].map((p) => ({ value: p, label: p }));

/* ---------- Folha do mês ---------- */
export const COMPETENCIAS = [
  { value: '2026-12', label: 'Dezembro de 2026' },
  { value: '2026-11', label: 'Novembro de 2026' },
  { value: '2026-10', label: 'Outubro de 2026' },
  { value: '2026-09', label: 'Setembro de 2026' },
];
export const COMPETENCIA_ATUAL = '2026-11';

export type LinhaFolha = { id: string; nome: string; funcao: string; bruto: number; descontos: number; liquido: number };
export const linhasFolha = (colabs: Colaborador[]): LinhaFolha[] => colabs.map((c) => {
  const descontos = Math.round(c.salario * 0.075 * 100) / 100;
  return { id: c.id, nome: c.nome, funcao: c.funcao, bruto: c.salario, descontos, liquido: Math.round((c.salario - descontos) * 100) / 100 };
});

/* ---------- Assinatura ---------- */
export const PLANO_ATUAL = { id: 'plano-2', ciclo: 'mensal' as 'mensal' | 'anual' };
export const planoPorId = (id: string) => PLANOS.find((p) => p.id === id) ?? PLANOS[0];
export const valorDoPlano = (id: string, ciclo: 'mensal' | 'anual') => planoPorId(id)[ciclo];

export const ASSINATURA = {
  contratadaEm: '2026-09-15',
  /** Dia do mês em que a cobrança acontece (ancorado na data de contratação). */
  diaCobranca: 15,
  inicioCiclo: '2026-11-15',
  proximaCobranca: '2026-12-15',
  /** Data de "hoje" usada no cálculo de upgrade (faltam 15 dos 30 dias do ciclo). */
  hoje: '2026-11-30',
  diasDoCiclo: 30,
  diasRestantes: 15,
  cartao: { bandeira: 'Visa', final: '4242', validade: '08/2028' },
};
export const PRAZO_REGULARIZAR_DIAS = 3;
export const ATRASO = { vencimento: '2026-12-15', limite: '2026-12-18' };
export const CANCELAMENTO = { data: '2026-11-30' };

export type Cobranca = { id: string; data: string; descricao: string; valor: number; status: 'pago' | 'falhou' };
export const COBRANCAS: Cobranca[] = [
  { id: 'p3', data: '2026-11-15', descricao: 'MEI · mensal', valor: 89.9, status: 'pago' },
  { id: 'p2', data: '2026-10-15', descricao: 'MEI · mensal', valor: 89.9, status: 'pago' },
  { id: 'p1', data: '2026-09-15', descricao: 'MEI · mensal', valor: 89.9, status: 'pago' },
];
export const COBRANCAS_ATRASO: Cobranca[] = [
  { id: 'p4', data: '2026-12-15', descricao: 'MEI · mensal', valor: 89.9, status: 'falhou' },
  ...COBRANCAS,
];

/* ---------- Parceiros de certificado digital ---------- */
/** `logo`: URL da imagem enviada no Admin (opcional). Sem logo, o app mostra as iniciais. Os parceiros de exemplo não têm logo. */
export type Parceiro = { id: string; nome: string; telefone: string; email: string; site: string; logo?: string };
export const PARCEIROS: Parceiro[] = [
  { id: 'pa1', nome: 'CertiAzul Certificação Digital', telefone: '(11) 4000-1200', email: 'atendimento@certiazul.example.com', site: 'https://certiazul.example.com/certificado-a1' },
  { id: 'pa2', nome: 'Assina Fácil Certificados', telefone: '(21) 3500-4400', email: 'contato@assinafacil.example.com', site: 'https://assinafacil.example.com/a1' },
  { id: 'pa3', nome: 'Cofre Digital Brasil', telefone: '(31) 3300-7788', email: 'ola@cofredigital.example.com', site: 'https://cofredigital.example.com/a1' },
];

/* ---------- Minha empresa ---------- */
export const CERTIFICADO = { arquivo: 'certificado-marina-duarte.pfx', tamanho: 4812, validade: '2027-03-14' };
export const CNAES_EMPRESA = [
  { value: '7410-2/02', label: '7410-2/02 – Design de interiores' },
  { value: '7420-0/01', label: '7420-0/01 – Atividades de produção de fotografias' },
  { value: '8599-6/04', label: '8599-6/04 – Treinamento em desenvolvimento profissional' },
  { value: '7319-0/04', label: '7319-0/04 – Consultoria em publicidade' },
  { value: '4781-4/00', label: '4781-4/00 – Comércio varejista de artigos do vestuário' },
  { value: '6201-5/01', label: '6201-5/01 – Desenvolvimento de programas de computador sob encomenda' },
];
export const ENDERECO_EMPRESA = {
  cep: '01310-100', street: 'Avenida Paulista', number: '1000', complement: 'Sala 52', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP',
};

/* ---------- Situação do colaborador (estado compartilhado do protótipo) ---------- */
export type Situacao = 'ativo' | 'afastado' | 'inativo';
export const ROTULO_SITUACAO: Record<Situacao, string> = { ativo: 'Ativo', afastado: 'Afastado', inativo: 'Inativo' };
export const STATUS_SITUACAO = {
  ativo: { label: ROTULO_SITUACAO.ativo, status: 'success' },
  afastado: { label: ROTULO_SITUACAO.afastado, status: 'warning' },
  inativo: { label: ROTULO_SITUACAO.inativo, status: 'neutral' },
} as const;
export type InfoAfastamento = { motivo: string; inicio: string; termino: string };

export type InfoDesligamento = { data: string; motivo: string };
const situacoes: Record<string, Situacao> = {};
const desligamentos: Record<string, InfoDesligamento> = {};
const afastamentos: Record<string, InfoAfastamento> = {};
const ouvintes = new Set<() => void>();
let versao = 0;
const avisar = () => { versao += 1; ouvintes.forEach((f) => f()); };

export const situacaoDe = (id: string): Situacao => situacoes[id] ?? 'ativo';
export const afastamentoDe = (id: string): InfoAfastamento | undefined => afastamentos[id];
export const desligamentoDe = (id: string): InfoDesligamento | undefined => desligamentos[id];
/** Guarda a data e o motivo do desligamento (o histórico segue valendo: desligar não apaga o colaborador nem os débitos dele). */
export function registrarDesligamento(id: string, info: InfoDesligamento) { desligamentos[id] = info; avisar(); }
/** O primeiro colaborador de um vínculo foi cadastrado: as guias dele passam a existir. */
export function registrarCadastro(v: Vinculo) { semCadastro.delete(v); avisar(); }
/** Vínculo com colaborador cadastrado, ativo ou não: quem já teve colaborador mantém o histórico de guias. */
export const temCadastro = (v: Vinculo) => !semCadastro.has(v);
/** Muda a situação (desligar = inativo, afastar = afastado, voltar ao trabalho = ativo). */
export function definirSituacao(id: string, s: Situacao, info?: InfoAfastamento) {
  situacoes[id] = s;
  if (s === 'afastado' && info) afastamentos[id] = info; else delete afastamentos[id];
  avisar();
}
/**
 * Autorização para o OltPlan falar com o FGTS Digital (hipótese: procuração eletrônica dada no gov.br, com validade de até 12 meses; o modelo real
 * depende da integração). Mora aqui para continuar valendo quando a pessoa sai da tela de Guias e volta.
 */
export type AutorizacaoFgts = 'nunca' | 'ativa' | 'vencendo' | 'vencida' | 'revogada';
/** `aguardando`: a pessoa já foi para o gov.br e falta confirmar que concluiu (vale tanto para a primeira autorização quanto para renovar). */
const autFgts: { estado: AutorizacaoFgts; ate: string; aguardando: boolean } = { estado: 'nunca', ate: '', aguardando: false };
/** Validade ilustrativa de cada estado (a data real vem da autorização dada no gov.br). */
export const VALIDADE_AUTORIZACAO: Record<AutorizacaoFgts, string> = { nunca: '', ativa: '2027-09-30', vencendo: '2026-12-28', vencida: '2026-12-10', revogada: '' };
export const autorizacaoFgts = () => autFgts;
export function definirAutorizacaoFgts(estado: AutorizacaoFgts, ate = VALIDADE_AUTORIZACAO[estado]) { autFgts.estado = estado; autFgts.ate = ate; autFgts.aguardando = false; avisar(); }
export function aguardarAutorizacaoFgts(aguardando: boolean) { autFgts.aguardando = aguardando; avisar(); }
/** Volta ao estado inicial de uma story (sem avisar ninguém: roda antes de a tela montar). */
export function reiniciarSituacoes(inicial: Record<string, Situacao> = {}, semVinculos: Vinculo[] = [], autorizacao: AutorizacaoFgts | 'aguardando' = 'nunca') {
  const aguardando = autorizacao === 'aguardando';
  const estado: AutorizacaoFgts = aguardando ? 'nunca' : autorizacao;
  autFgts.estado = estado; autFgts.ate = VALIDADE_AUTORIZACAO[estado]; autFgts.aguardando = aguardando;
  Object.keys(situacoes).forEach((k) => delete situacoes[k]);
  Object.keys(desligamentos).forEach((k) => delete desligamentos[k]);
  semCadastro.clear(); semVinculos.forEach((v) => semCadastro.add(v));
  Object.keys(afastamentos).forEach((k) => delete afastamentos[k]);
  selecao.id = null;
  Object.entries(inicial).forEach(([id, s]) => {
    situacoes[id] = s;
    if (s === 'afastado') afastamentos[id] = { motivo: '03', inicio: '2026-12-01', termino: '' };
    if (s === 'inativo') desligamentos[id] = { data: '2026-12-04', motivo: '02' };
  });
  versao += 1;
}
/** Faz a tela reagir às mudanças de situação; devolve a consulta por colaborador. */
export function useSituacoes() {
  useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, () => versao);
  return situacaoDe;
}
