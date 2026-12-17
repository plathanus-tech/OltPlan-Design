/**
 * DADOS FICTÍCIOS (simulação) para as telas do OltPlan.
 * Nenhum dado aqui é real: nomes, documentos e valores são inventados só para demonstrar as telas.
 * No produto, tudo isto vem do backend.
 */

export type Perfil = 'empregador' | 'mei';

/** Usuário de demonstração (pode ter um ou os dois perfis). */
export const USUARIO = { name: 'Marina Duarte', email: 'marina@exemplo.com' };

/** SIMULAÇÃO: limite anual do MEI. No produto é um parâmetro global (Admin > Parâmetros). */
export const LIMITE_ANUAL_MEI = 81000;

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export interface OrcamentoMock {
  id: string;
  numero: string;
  cliente: string;
  emissao: string;
  validade: string;
  valor: number;
  status: 'aguardando' | 'aprovado' | 'reprovado' | 'cancelado';
  nf: 'sem' | 'pendente' | 'emitida';
}

export const ORCAMENTOS: OrcamentoMock[] = [
  { id: '1', numero: '0042', cliente: 'Studio Aurora Ltda', emissao: '2026-12-02', validade: '2026-12-16', valor: 1800, status: 'aprovado', nf: 'emitida' },
  { id: '2', numero: '0041', cliente: 'Oficina Praia Norte', emissao: '2026-12-01', validade: '2026-12-15', valor: 950, status: 'aguardando', nf: 'sem' },
  { id: '3', numero: '0040', cliente: 'Clínica Vale Verde', emissao: '2026-11-28', validade: '2026-12-12', valor: 3200, status: 'aprovado', nf: 'pendente' },
  { id: '4', numero: '0039', cliente: 'Padaria Sol Nascente', emissao: '2026-11-20', validade: '2026-12-04', valor: 420, status: 'cancelado', nf: 'sem' },
  { id: '5', numero: '0038', cliente: 'Marcos Almeida', emissao: '2026-11-18', validade: '2026-12-02', valor: 780, status: 'reprovado', nf: 'sem' },
];

export const STATUS_ORCAMENTO = {
  aguardando: { label: 'Aguardando aprovação', status: 'warning' as const },
  aprovado: { label: 'Aprovado', status: 'success' as const },
  reprovado: { label: 'Reprovado', status: 'error' as const },
  cancelado: { label: 'Cancelado', status: 'neutral' as const },
};

/** SIMULAÇÃO: consulta do CNPJ na Receita (no produto vem da base de CNPJ). */
export const CNPJ_EXEMPLO = {
  cnpj: '11222333000181',
  razaoSocial: 'MARINA DUARTE DESIGN 12345678900',
  nomeFantasia: 'Marina Duarte Design',
  /** Data de abertura na Receita (ISO). */
  inicioAtividade: '2021-03-15',
  atividadePrincipal: '7410-2/02 – Design de interiores',
  atividadesSecundarias: ['7420-0/01 – Atividades de produção de fotografias', '8599-6/04 – Treinamento em desenvolvimento profissional'],
};

/** Lista de atividades (CNAE) de exemplo para o protótipo. SIMULAÇÃO: no produto vem da tabela oficial do IBGE/Receita. */
export const CNAES_EXEMPLO = [
  { value: '7410-2/02', label: '7410-2/02 – Design de interiores' },
  { value: '7420-0/01', label: '7420-0/01 – Atividades de produção de fotografias' },
  { value: '8599-6/04', label: '8599-6/04 – Treinamento em desenvolvimento profissional' },
  { value: '9602-5/01', label: '9602-5/01 – Cabeleireiros, manicure e pedicure' },
  { value: '4781-4/00', label: '4781-4/00 – Comércio varejista de artigos do vestuário' },
  { value: '5611-2/03', label: '5611-2/03 – Lanchonetes, casas de chá e sucos' },
  { value: '4321-5/00', label: '4321-5/00 – Instalação e manutenção elétrica' },
  { value: '6201-5/01', label: '6201-5/01 – Desenvolvimento de programas de computador sob encomenda' },
  { value: '7319-0/04', label: '7319-0/04 – Consultoria em publicidade' },
  { value: '9511-8/00', label: '9511-8/00 – Reparação de computadores e periféricos' },
];
