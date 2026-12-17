/**
 * Dados de exemplo do módulo Vendas (clientes, serviços e orçamentos). Nomes, documentos e valores são inventados.
 * No produto, tudo vem do backend. "Hoje" nas telas é 08/12/2026.
 */
import type { Address } from '../../../../index';
import { opcoesCatalogo } from '../catalogoServicos';
import { brl } from '../../mock';

export { brl };

export const HOJE = '2026-12-08';

/** 2026-12-08 -> 08/12/2026 */
export const data = (iso: string) => (iso ? iso.split('-').reverse().join('/') : '');

/** Sem acento e em minúsculas, para a busca. */
export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/* ── Clientes ─────────────────────────────────────────────────────────── */

export type TipoCliente = 'PF' | 'PJ';

export type Cliente = {
  id: string;
  /** Cliente inativo não aparece na busca de novos orçamentos e notas. Sem o campo, é ativo. */
  ativo?: boolean;
  tipo: TipoCliente;
  /** Só dígitos. */
  documento: string;
  /** PF: nome completo. PJ: razão social. */
  nome: string;
  fantasia: string;
  email: string;
  telefone: string;
  cadastro: string;
  nascimento: { d: string; m: string; a: string };
  endereco: Address;
  representante: { nome: string; cpf: string };
};

const SEM_END: Address = { cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' };
const SEM_NASC = { d: '', m: '', a: '' };
const SEM_REP = { nome: '', cpf: '' };

export const CLIENTES: Cliente[] = [
  {
    id: 'c1', tipo: 'PJ', documento: '34567890000130', nome: 'STUDIO AURORA COMUNICACAO LTDA', fantasia: 'Studio Aurora', email: 'contato@studioaurora.exemplo.com',
    telefone: '11987654321', cadastro: '2026-10-03', nascimento: SEM_NASC,
    endereco: { cep: '01310-100', street: 'Avenida Paulista', number: '1000', complement: 'Sala 82', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' },
    representante: { nome: 'Helena Prado', cpf: '12345678909' },
  },
  {
    id: 'c2', tipo: 'PJ', documento: '45678901000175', nome: 'OFICINA PRAIA NORTE SERVICOS AUTOMOTIVOS LTDA', fantasia: 'Oficina Praia Norte', email: 'financeiro@praianorte.exemplo.com',
    telefone: '1334567890', cadastro: '2026-10-21', nascimento: SEM_NASC, endereco: SEM_END, representante: SEM_REP,
  },
  {
    id: 'c3', tipo: 'PJ', documento: '56789012000100', nome: 'CLINICA VALE VERDE LTDA', fantasia: 'Clínica Vale Verde', email: 'adm@valeverde.exemplo.com',
    telefone: '11976543210', cadastro: '2026-11-05', nascimento: SEM_NASC,
    endereco: { cep: '13010-050', street: 'Rua Barão de Jaguara', number: '350', complement: '', neighborhood: 'Centro', city: 'Campinas', state: 'SP' },
    representante: { nome: 'Rafael Moura', cpf: '23456789173' },
  },
  {
    id: 'c4', ativo: false, tipo: 'PJ', documento: '67890123000116', nome: 'PADARIA SOL NASCENTE EIRELI', fantasia: '', email: '', telefone: '', cadastro: '2026-11-12', nascimento: SEM_NASC, endereco: SEM_END, representante: SEM_REP,
  },
  {
    id: 'c5', tipo: 'PF', documento: '12345678909', nome: 'Marcos Almeida', fantasia: '', email: 'marcos.almeida@exemplo.com', telefone: '11999887766', cadastro: '2026-11-18',
    nascimento: { d: '14', m: '03', a: '1985' }, endereco: SEM_END, representante: SEM_REP,
  },
  {
    id: 'c6', ativo: false, tipo: 'PF', documento: '23456789173', nome: 'Fernanda Lopes Teixeira', fantasia: '', email: 'fernanda.teixeira@exemplo.com', telefone: '21988776655', cadastro: '2026-11-25',
    nascimento: SEM_NASC, endereco: SEM_END, representante: SEM_REP,
  },
  {
    id: 'c7', tipo: 'PF', documento: '34567891228', nome: 'Paulo Henrique Souza', fantasia: '', email: '', telefone: '31977665544', cadastro: '2026-12-02',
    nascimento: SEM_NASC, endereco: SEM_END, representante: SEM_REP,
  },
  {
    id: 'c8', tipo: 'PJ', documento: '78901234000105', nome: 'BIBLIOTECA CENTRAL INSTITUTO CULTURAL', fantasia: 'Instituto Biblioteca Central', email: 'compras@bibliotecacentral.exemplo.com',
    telefone: '1130001234', cadastro: '2026-12-04', nascimento: SEM_NASC, endereco: SEM_END, representante: SEM_REP,
  },
];

/** Nome que aparece nas listas: fantasia (preferida) ou razão social / nome completo. */
export const nomeCliente = (c: Cliente) => c.fantasia || c.nome;

/** CPF aparece mascarado nas listas (só o necessário); CNPJ é público e aparece inteiro. */
export function documentoExibido(c: Pick<Cliente, 'tipo' | 'documento'>) {
  const d = c.documento;
  if (c.tipo === 'PJ') return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
  return `•••.${d.slice(3, 6)}.${d.slice(6, 9)}-••`;
}

/** Consulta do CNPJ (no produto vem da base de CNPJ da Receita; o endereço completo vem pelo CEP no ViaCEP). */
export const CONSULTA_CNPJ: Record<string, { razao: string; fantasia: string; endereco: Address }> = {
  '11222333000181': {
    razao: 'MARINA DUARTE DESIGN 12345678900', fantasia: 'Marina Duarte Design',
    endereco: { cep: '01310-100', street: 'Avenida Paulista', number: '', complement: '', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' },
  },
  '34567890000130': {
    razao: 'STUDIO AURORA COMUNICACAO LTDA', fantasia: 'Studio Aurora',
    endereco: { cep: '01310-100', street: 'Avenida Paulista', number: '', complement: '', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' },
  },
};
/** CNPJ válido que a consulta não encontra (para mostrar o preenchimento manual). */
export const CNPJ_SEM_CONSULTA = '89012345000169';

/* ── Serviços ─────────────────────────────────────────────────────────── */

export type Servico = { id: string; nome: string; /** Opcional: aparece para quem recebe o link do orçamento, em “Ver detalhes”. */ descricao?: string; valor: number; ativo: boolean; cadastro: string; atualizacao: string };

export const SERVICOS: Servico[] = [
  { id: 's1', nome: 'Projeto de design de interiores (residencial)', descricao: 'Levantamento do espaço, estudo de layout, projeto 3D e lista de compras. Inclui até duas rodadas de ajustes.', valor: 1800, ativo: true, cadastro: '2026-09-15', atualizacao: '2026-11-20' },
  { id: 's2', nome: 'Consultoria de ambientes (hora)', valor: 180, ativo: true, cadastro: '2026-09-15', atualizacao: '2026-09-15' },
  { id: 's3', nome: 'Sessão de fotos de ambientes', descricao: 'Até 3 horas de sessão e 30 fotos tratadas, entregues em alta resolução em até 5 dias úteis.', valor: 650, ativo: true, cadastro: '2026-10-01', atualizacao: '2026-10-28' },
  { id: 's4', nome: 'Maquete 3D', descricao: 'Maquete eletrônica do ambiente com materiais e iluminação, em imagens e um passeio virtual.', valor: 950, ativo: true, cadastro: '2026-10-09', atualizacao: '2026-10-09' },
  { id: 's5', nome: 'Visita técnica', valor: 220, ativo: true, cadastro: '2026-10-09', atualizacao: '2026-12-01' },
  { id: 's6', nome: 'Workshop de decoração (turma fechada)', valor: 1200, ativo: false, cadastro: '2026-10-20', atualizacao: '2026-11-30' },
  { id: 's7', nome: 'Pacote de curadoria de móveis', valor: 780, ativo: false, cadastro: '2026-11-02', atualizacao: '2026-11-02' },
];

/* ── Orçamentos ───────────────────────────────────────────────────────── */

export type StatusOrc = 'rascunho' | 'aguardando' | 'aprovado' | 'recusado' | 'expirado';

/** Status da spec (RF602). Badge sempre com texto: a cor não é a única pista. */
export const STATUS: Record<StatusOrc, { label: string; status: 'neutral' | 'warning' | 'success' | 'error' | 'info' }> = {
  rascunho: { label: 'Rascunho', status: 'neutral' },
  aguardando: { label: 'Aguardando aprovação', status: 'warning' },
  aprovado: { label: 'Aprovado', status: 'success' },
  recusado: { label: 'Reprovado', status: 'error' },
  expirado: { label: 'Cancelado', status: 'neutral' },
};

export type Linha = { servicoId: string; nome: string; /** Descrição do serviço no momento do orçamento (opcional). */ detalhes?: string; qtd: number; valor: number };
export type Evento = { status: StatusOrc | 'criado' | 'enviado'; titulo: string; quando: string; detalhe?: string };

export type Orcamento = {
  id: string;
  numero: string;
  clienteId: string;
  cliente: string;
  documento: string;
  tipo: TipoCliente;
  emissao: string;
  validade: string;
  status: StatusOrc;
  /** "Enviar para aprovação". */
  enviar: boolean;
  /** "Integrar com NF". */
  nf: boolean;
  email: string;
  whatsapp: string;
  linhas: Linha[];
  historico: Evento[];
  link: string;
};

/** Só dá para editar antes da aprovação (PROPOSTA). Depois, o caminho é duplicar. */
export const podeEditar = (s: StatusOrc) => s === 'rascunho' || s === 'aguardando';

export const totalLinha = (l: Pick<Linha, 'qtd' | 'valor'>) => l.qtd * l.valor;
export const totalOrcamento = (linhas: Pick<Linha, 'qtd' | 'valor'>[]) => linhas.reduce((s, l) => s + totalLinha(l), 0);
/** Valor total de um orçamento do mock (campo calculado). */
export const valorDe = (o: Pick<Orcamento, 'linhas'>) => totalOrcamento(o.linhas);

const LINK = (c: string) => `https://app.oltplan.exemplo.com/o/${c}`;

const L_PROJETO: Linha = { servicoId: 's1', nome: 'Projeto de design de interiores (residencial)', detalhes: 'Levantamento do espaço, estudo de layout, projeto 3D e lista de compras. Inclui até duas rodadas de ajustes.', qtd: 1, valor: 1800 };
const L_VISITA: Linha = { servicoId: 's5', nome: 'Visita técnica', qtd: 2, valor: 220 };
const L_FOTOS: Linha = { servicoId: 's3', nome: 'Sessão de fotos de ambientes', detalhes: 'Até 3 horas de sessão e 30 fotos tratadas, entregues em alta resolução em até 5 dias úteis.', qtd: 1, valor: 650 };
const L_MAQUETE: Linha = { servicoId: 's4', nome: 'Maquete 3D', detalhes: 'Maquete eletrônica do ambiente com materiais e iluminação, em imagens e um passeio virtual.', qtd: 1, valor: 950 };
const L_CONSULT: Linha = { servicoId: 's2', nome: 'Consultoria de ambientes (hora)', qtd: 4, valor: 180 };

export const ORCAMENTOS: Orcamento[] = [
  {
    id: 'o1', numero: '0043', clienteId: 'c7', cliente: 'Paulo Henrique Souza', documento: '34567891228', tipo: 'PF', emissao: '2026-12-08', validade: '2026-12-22',
    status: 'rascunho', enviar: false, nf: false, email: '', whatsapp: '', linhas: [L_CONSULT], link: '',
    historico: [{ status: 'criado', titulo: 'Rascunho criado', quando: '08/12/2026 às 09:12' }],
  },
  {
    id: 'o2', numero: '0042', clienteId: 'c1', cliente: 'Studio Aurora', documento: '34567890000130', tipo: 'PJ', emissao: '2026-12-02', validade: '2026-12-16',
    status: 'aprovado', enviar: true, nf: true, email: 'contato@studioaurora.exemplo.com', whatsapp: '11987654321', linhas: [L_PROJETO], link: LINK('k7Qm2xPa'),
    historico: [
      { status: 'criado', titulo: 'Orçamento criado', quando: '02/12/2026 às 10:05' },
      { status: 'enviado', titulo: 'Enviado por e-mail', quando: '02/12/2026 às 10:05', detalhe: 'contato@studioaurora.exemplo.com' },
      { status: 'aprovado', titulo: 'Aprovado pelo cliente', quando: '03/12/2026 às 14:32', detalhe: 'Aceite registrado com data, hora e IP (189.40.•••.•••).' },
    ],
  },
  {
    id: 'o3', numero: '0041', clienteId: 'c2', cliente: 'Oficina Praia Norte', documento: '45678901000175', tipo: 'PJ', emissao: '2026-12-01', validade: '2026-12-15',
    status: 'aguardando', enviar: true, nf: false, email: 'financeiro@praianorte.exemplo.com', whatsapp: '13987654321', linhas: [L_VISITA, L_FOTOS], link: LINK('b3Zt9LwE'),
    historico: [
      { status: 'criado', titulo: 'Orçamento criado', quando: '01/12/2026 às 16:40' },
      { status: 'enviado', titulo: 'Enviado por e-mail', quando: '01/12/2026 às 16:40', detalhe: 'financeiro@praianorte.exemplo.com' },
    ],
  },
  {
    id: 'o4', numero: '0040', clienteId: 'c3', cliente: 'Clínica Vale Verde', documento: '56789012000100', tipo: 'PJ', emissao: '2026-11-28', validade: '2026-12-12',
    status: 'aprovado', enviar: true, nf: false, email: 'adm@valeverde.exemplo.com', whatsapp: '', linhas: [L_PROJETO, L_MAQUETE, L_FOTOS], link: LINK('p8Rv4NcY'),
    historico: [
      { status: 'criado', titulo: 'Orçamento criado', quando: '28/11/2026 às 11:20' },
      { status: 'enviado', titulo: 'Enviado por e-mail', quando: '28/11/2026 às 11:20', detalhe: 'adm@valeverde.exemplo.com' },
      { status: 'aprovado', titulo: 'Aprovado pelo cliente', quando: '02/12/2026 às 08:47', detalhe: 'Aceite registrado com data, hora e IP (177.12.•••.•••).' },
    ],
  },
  {
    id: 'o5', numero: '0039', clienteId: 'c4', cliente: 'Padaria Sol Nascente', documento: '67890123000116', tipo: 'PJ', emissao: '2026-11-20', validade: '2026-12-04',
    status: 'expirado', enviar: true, nf: false, email: 'padaria@exemplo.com', whatsapp: '', linhas: [{ ...L_CONSULT, qtd: 2 }], link: LINK('d2Hs6VfG'),
    historico: [
      { status: 'criado', titulo: 'Orçamento criado', quando: '20/11/2026 às 15:02' },
      { status: 'enviado', titulo: 'Enviado por e-mail', quando: '20/11/2026 às 15:02', detalhe: 'padaria@exemplo.com' },
      { status: 'expirado', titulo: 'Expirou sem resposta', quando: '05/12/2026 às 00:00', detalhe: 'A validade terminou em 04/12/2026.' },
    ],
  },
  {
    id: 'o6', numero: '0038', clienteId: 'c5', cliente: 'Marcos Almeida', documento: '12345678909', tipo: 'PF', emissao: '2026-11-18', validade: '2026-12-02',
    status: 'recusado', enviar: true, nf: true, email: 'marcos.almeida@exemplo.com', whatsapp: '11999887766', linhas: [L_VISITA, { ...L_FOTOS, valor: 560 }], link: LINK('m5Tn8KeJ'),
    historico: [
      { status: 'criado', titulo: 'Orçamento criado', quando: '18/11/2026 às 09:30' },
      { status: 'enviado', titulo: 'Enviado por e-mail', quando: '18/11/2026 às 09:30', detalhe: 'marcos.almeida@exemplo.com' },
      { status: 'recusado', titulo: 'Recusado pelo cliente', quando: '19/11/2026 às 19:15', detalhe: 'Aceite registrado com data, hora e IP (201.55.•••.•••).' },
    ],
  },
  {
    id: 'o7', numero: '0037', clienteId: 'c6', cliente: 'Fernanda Lopes Teixeira', documento: '23456789173', tipo: 'PF', emissao: '2026-11-10', validade: '2026-11-24',
    status: 'aprovado', enviar: false, nf: false, email: '', whatsapp: '', linhas: [L_MAQUETE], link: '',
    historico: [{ status: 'aprovado', titulo: 'Criado já aprovado', quando: '10/11/2026 às 17:45', detalhe: 'Combinado fora do app, sem envio para aprovação.' }],
  },
  {
    id: 'o8', numero: '0036', clienteId: 'c8', cliente: 'Instituto Biblioteca Central', documento: '78901234000105', tipo: 'PJ', emissao: '2026-11-05', validade: '2026-11-19',
    status: 'expirado', enviar: true, nf: true, email: 'compras@bibliotecacentral.exemplo.com', whatsapp: '', linhas: [{ ...L_PROJETO, valor: 2400 }], link: LINK('w1Yc7BhU'),
    historico: [
      { status: 'criado', titulo: 'Orçamento criado', quando: '05/11/2026 às 13:10' },
      { status: 'enviado', titulo: 'Enviado por e-mail', quando: '05/11/2026 às 13:10', detalhe: 'compras@bibliotecacentral.exemplo.com' },
      { status: 'expirado', titulo: 'Expirou sem resposta', quando: '20/11/2026 às 00:00', detalhe: 'A validade terminou em 19/11/2026.' },
    ],
  },
];

export const orcamentoPorId = (id: string) => ORCAMENTOS.find((o) => o.id === id) ?? ORCAMENTOS[2];
export const orcamentoPorStatus = (s: StatusOrc) => ORCAMENTOS.find((o) => o.status === s) ?? ORCAMENTOS[2];

/** Quem emite o orçamento (a empresa do MEI logado). */
export const EMITENTE = {
  nome: 'Marina Duarte Design', cnpj: '11.222.333/0001-81', email: 'marina@exemplo.com', telefone: '(11) 98888-7777',
};

/** Dados que o fluxo "Novo orçamento" entrega à tela de sucesso e ao detalhe (nas stories, guardados em memória). */
export type NovoDados = {
  numero: string; cliente: string; total: number; enviar: boolean; nf: boolean; email: string; whatsapp: string; link: string;
};
export const fluxo: {
  ultimo: NovoDados | null; detalheId: string; clienteId: string; servicoId: string;
  /** Quando a pessoa sai de um formulário para tirar dúvida na assistente: para onde voltar e a pergunta sugerida. */
  retorno: { rota: string; rotulo: string; pergunta: string } | null;
  /** Rascunho da nova nota guardado enquanto a pessoa está na assistente (devolvido ao voltar). */
  rascunhoNota: unknown;
  /** Orçamento recém-salvo: o detalhe mostra a confirmação ao abrir. */
  aviso?: 'enviado' | 'aprovado-direto' | 'email-falhou' | 'editado';
  /** Duplicar: id do orçamento copiado para o novo (cliente e serviços vêm preenchidos). */
  duplicarDe?: string;
  /** Editar: id do orçamento aberto para edição (só antes da aprovação). */
  editarDe?: string;
} = { ultimo: null, detalheId: 'o3', clienteId: 'c1', servicoId: 's1', retorno: null, rascunhoNota: null };
export const NOVO_PADRAO: NovoDados = {
  numero: '0044', cliente: 'Studio Aurora', total: 2200, enviar: true, nf: true, email: 'contato@studioaurora.exemplo.com', whatsapp: '(11) 98765-4321',
  link: LINK('r4Vk9TqD'),
};

/** Códigos de tributação: os serviços ativos do catálogo que o Admin mantém (lista da LC 116). */
export const codigosTributacao = (manter?: string) => opcoesCatalogo(manter);
/**
 * Serviço do catálogo (código da LC 116) que a pessoa escolheu no cadastro de cada serviço dela. Exemplos fictícios.
 * A nota fiscal usa esse código direto, sem perguntar.
 */
export const CODIGO_SERVICO: Record<string, string> = { s1: '07.01', s2: '17.01', s3: '13.03', s4: '23.01', s5: '17.01', s6: '08.02', s7: '17.01' };
/** Códigos diferentes dos serviços, na ordem em que aparecem. */
export const codigosDosServicos = (servicoIds: string[]) => [...new Set(servicoIds.map((id) => CODIGO_SERVICO[id]).filter(Boolean))];
