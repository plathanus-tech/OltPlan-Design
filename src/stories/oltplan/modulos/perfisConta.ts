/**
 * Perfis de cadastro da conta (MEI, empregador doméstico ou os dois) e o que cada plano atende.
 * Usado por Meu perfil (alterar perfis) e pelo fluxo de mudança de plano. Dados de exemplo: nada aqui é real.
 */
import type { Perfil } from '../mock';
import { PLANOS } from '../cadastroUtil';

export const ROTULO_PERFIL: Record<Perfil, string> = { mei: 'MEI', empregador: 'Empregador doméstico' };
export const DESCRICAO_PERFIL: Record<Perfil, string> = {
  mei: 'Cadastro da empresa e obrigações fiscais',
  empregador: 'Gestão de empregados e folha doméstica',
};

/** Escolhas do fluxo "Alterar meus perfis" (sempre um ou dois perfis; nunca nenhum). */
export type EscolhaPerfis = 'mei' | 'empregador' | 'ambos';
export const OPCOES_PERFIS: Array<{ value: EscolhaPerfis; title: string; description: string }> = [
  { value: 'mei', title: 'Somente MEI', description: 'Empresa, notas, orçamentos e obrigações fiscais' },
  { value: 'empregador', title: 'Somente empregador doméstico', description: 'Empregados, folha e guias do empregador' },
  { value: 'ambos', title: 'MEI e empregador doméstico', description: 'Os dois, no mesmo cadastro pessoal' },
];
export const escolhaDosPerfis = (p: Perfil[]): EscolhaPerfis => (p.includes('mei') && p.includes('empregador') ? 'ambos' : p.includes('mei') ? 'mei' : 'empregador');
export const perfisDaEscolha = (e: EscolhaPerfis): Perfil[] => (e === 'ambos' ? ['mei', 'empregador'] : [e]);
/** Lista legível ("MEI", "Empregador doméstico" ou "MEI e empregador doméstico"). */
export const rotuloPerfis = (p: Perfil[]) => (p.length === 2 ? 'MEI e empregador doméstico' : p.length === 1 ? ROTULO_PERFIL[p[0]] : '');

/**
 * PROPOSTA (planos fictícios, ver `PLANOS`): quais perfis cada plano atende.
 * Essencial = empregador doméstico; MEI = MEI; MEI Completo = os dois. A área comercial ainda precisa confirmar.
 */
export const PERFIS_DO_PLANO: Record<string, Perfil[]> = { 'plano-1': ['empregador'], 'plano-2': ['mei'], 'plano-3': ['mei', 'empregador'] };
export const planoCobre = (planoId: string, perfis: Perfil[]) => perfis.every((p) => (PERFIS_DO_PLANO[planoId] ?? []).includes(p));
/** Plano mais barato que atende os perfis. */
export const planoMinimoPara = (perfis: Perfil[]) => [...PLANOS].sort((a, b) => a.mensal - b.mensal).find((p) => planoCobre(p.id, perfis)) ?? PLANOS[PLANOS.length - 1];

/** Passagem entre telas (Meu perfil → mudar de plano): os perfis que a pessoa quer ter e que só valem depois do pagamento. */
export const passagemPerfis: { alvo: Perfil[] } = { alvo: ['mei', 'empregador'] };
