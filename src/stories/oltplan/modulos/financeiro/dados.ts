/** Dados de exemplo do módulo Financeiro (nomes, documentos e valores inventados). No produto vêm do backend. */

/** Situações da NFS-e, as mesmas da Nivelo (PENDING, ISSUED, REJECTED, CANCELLED). “Denegada” é só de NF-e e não entra. */
export type StatusNota = 'processando' | 'autorizada' | 'rejeitada' | 'cancelada';

export interface Nota {
  id: string;
  numero: string;
  tomador: string;
  documento: string;
  servico: string;
  /** Valor em reais. */
  valor: number;
  /** ISO yyyy-mm-dd. */
  data: string;
  status: StatusNota;
  /** O município ainda aceita cancelar pela API? (varia por prefeitura) */
  cancelavelPelaApi: boolean;
  codigoVerificacao: string;
  /** Motivo devolvido pela prefeitura quando a nota é rejeitada. */
  motivoRejeicao?: string;
  /** Quando a nota tem mais de um serviço. `servico` vira o resumo exibido na lista. */
  servicos?: { descricao: string; qtd: number; valor: number }[];
}

/** Nota aberta pelo “Ver nota” da lista (as telas de exemplo não recebem id pela rota). */
export const selecao: { notaId: string; /** Nota rejeitada que a pessoa está corrigindo: a emissão abre com os dados dela. */ corrigirId?: string } = { notaId: 'n1' };

export const NOTAS: Nota[] = [
  { id: 'n9', numero: '—', tomador: 'Oficina Praia Norte', documento: '45.678.912/0001-33', servico: 'Visita técnica', valor: 440, data: '2026-12-08', status: 'processando', cancelavelPelaApi: false, codigoVerificacao: '—' },
  { id: 'n8', numero: '—', tomador: 'Padaria Sol Nascente', documento: '32.145.698/0001-77', servico: 'Consultoria de ambientes', valor: 1250, data: '2026-12-07', status: 'rejeitada', cancelavelPelaApi: false, codigoVerificacao: '—', motivoRejeicao: 'CNPJ do destinatário divergente do cadastrado na Receita Federal (E0201).' },
  { id: 'n1', numero: '000128', tomador: 'Studio Aurora Ltda', documento: '12.345.678/0001-90', servico: 'Projeto de interiores', valor: 1800, data: '2026-12-02', status: 'autorizada', cancelavelPelaApi: true, codigoVerificacao: 'A7K2-91QF' },
  { id: 'n2', numero: '000127', tomador: 'Clínica Vale Verde', documento: '98.765.432/0001-10', servico: 'Consultoria de ambientes', valor: 3200, data: '2026-11-28', status: 'autorizada', cancelavelPelaApi: true, codigoVerificacao: 'M3D8-27ZP' },
  { id: 'n3', numero: '000126', tomador: 'Oficina Praia Norte', documento: '45.678.912/0001-33', servico: 'Sessão de fotos', valor: 950, data: '2026-11-21', status: 'cancelada', cancelavelPelaApi: false, codigoVerificacao: 'T5R1-64LC' },
  { id: 'n4', numero: '000125', tomador: 'Marcos Almeida', documento: '123.456.789-09', servico: 'Treinamento de equipe', valor: 780, data: '2026-11-18', status: 'autorizada', cancelavelPelaApi: false, codigoVerificacao: 'H9B4-30WE' },
  { id: 'n5', numero: '000124', tomador: 'Padaria Sol Nascente', documento: '32.145.698/0001-77', servico: 'Projeto de interiores', valor: 2400, data: '2026-10-30', status: 'autorizada', cancelavelPelaApi: true, codigoVerificacao: 'C2X6-58NA' },
  { id: 'n6', numero: '000123', tomador: 'Studio Aurora Ltda', documento: '12.345.678/0001-90', servico: 'Consultoria de ambientes', valor: 1250, data: '2026-10-14', status: 'autorizada', cancelavelPelaApi: true, codigoVerificacao: 'P8V3-12KD' },
  {
    id: 'n7', numero: '000129', tomador: 'Clínica Vale Verde', documento: '98.765.432/0001-10', servico: 'Projeto de interiores e mais 2 serviços', valor: 2890, data: '2026-12-05',
    status: 'autorizada', cancelavelPelaApi: true, codigoVerificacao: 'R4N7-83TB',
    servicos: [
      { descricao: 'Projeto de interiores', qtd: 1, valor: 1800 },
      { descricao: 'Visita técnica', qtd: 2, valor: 220 },
      { descricao: 'Sessão de fotos', qtd: 1, valor: 650 },
    ],
  },
];

/** Rótulos e cores como na Nivelo. */
export const STATUS_NOTA = {
  processando: { label: 'Em processamento', status: 'warning' as const },
  autorizada: { label: 'Autorizada', status: 'success' as const },
  rejeitada: { label: 'Rejeitada', status: 'error' as const },
  cancelada: { label: 'Cancelada', status: 'error' as const },
};
export const OPCOES_SITUACAO = [
  { label: 'Todas as situações', value: 'todas' },
  ...(Object.keys(STATUS_NOTA) as StatusNota[]).map((k) => ({ label: STATUS_NOTA[k].label, value: k })),
];

/** Clientes do cadastro (tomadores). */
export const TOMADORES = [
  { value: 'c1', label: 'Studio Aurora Ltda', description: 'CNPJ 12.345.678/0001-90 · Florianópolis/SC', email: 'contato@studioaurora.exemplo' },
  { value: 'c2', label: 'Clínica Vale Verde', description: 'CNPJ 98.765.432/0001-10 · São José/SC', email: 'financeiro@valeverde.exemplo' },
  { value: 'c3', label: 'Oficina Praia Norte', description: 'CNPJ 45.678.912/0001-33 · Florianópolis/SC', email: 'oficina@praianorte.exemplo' },
  { value: 'c4', label: 'Marcos Almeida', description: 'CPF 123.456.789-09 · Palhoça/SC', email: 'marcos@exemplo.com' },
];

/** Serviços do catálogo. */
export const SERVICOS = [
  { value: 's1', label: 'Projeto de interiores', description: 'Valor sugerido R$ 1.800,00', valor: 1800, descricao: 'Elaboração de projeto de design de interiores.', codigo: '07.02' },
  { value: 's2', label: 'Consultoria de ambientes', description: 'Valor sugerido R$ 1.250,00', valor: 1250, descricao: 'Consultoria para organização e decoração de ambientes.', codigo: '17.01' },
  { value: 's3', label: 'Sessão de fotos', description: 'Valor sugerido R$ 950,00', valor: 950, descricao: 'Produção de fotografias de ambientes.', codigo: '13.05' },
];

/** Orçamento aprovado que chega pré-preenchido (flag "Integrar com NF" ligada). */
export const ORCAMENTO_APROVADO = { numero: '0040', tomador: 'c2', servico: 's2', valor: 3200 };

/** Motivo de recusa devolvido pelo provedor (texto de exemplo). */
export const MOTIVO_ERRO = 'O código de tributação informado não é permitido para o município de prestação. Confira o serviço escolhido e tente de novo.';

/* ---------- Faturamento ---------- */
export const LIMITE_MEI = 81000;

export interface Receita {
  id: string;
  data: string;
  descricao: string;
  cliente: string;
  tipo: 'nf' | 'sem';
  valor: number;
}

export const RECEITAS: Receita[] = [
  { id: 'r1', data: '2026-12-02', descricao: 'NFS-e 000128 · Projeto de interiores', cliente: 'Studio Aurora Ltda', tipo: 'nf', valor: 1800 },
  { id: 'r2', data: '2026-12-01', descricao: 'Venda de peças decorativas na feira', cliente: 'Cliente avulso', tipo: 'sem', valor: 640 },
  { id: 'r3', data: '2026-11-28', descricao: 'NFS-e 000127 · Consultoria de ambientes', cliente: 'Clínica Vale Verde', tipo: 'nf', valor: 3200 },
  { id: 'r4', data: '2026-11-18', descricao: 'NFS-e 000125 · Treinamento de equipe', cliente: 'Marcos Almeida', tipo: 'nf', valor: 780 },
  { id: 'r5', data: '2026-11-09', descricao: 'Consultoria rápida paga em dinheiro', cliente: 'Cliente avulso', tipo: 'sem', valor: 300 },
  { id: 'r6', data: '2026-10-30', descricao: 'NFS-e 000124 · Projeto de interiores', cliente: 'Padaria Sol Nascente', tipo: 'nf', valor: 2400 },
];

export const TIPO_RECEITA = {
  nf: { label: 'Com nota', status: 'info' as const },
  sem: { label: 'Sem nota', status: 'neutral' as const },
};

/** Total acumulado do ano por cenário (o extrato mostra só os últimos lançamentos). */
export const ACUMULADO = { baixo: 32400, atencao: 58900, critico: 76500, acima100: 84200, acima120: 100800 };

export const dataBR = (iso: string) => iso.split('-').reverse().join('/');
