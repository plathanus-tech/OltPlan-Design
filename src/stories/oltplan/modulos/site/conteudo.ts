/**
 * Textos do site (PROVISÓRIOS): redigidos a partir do que o app já faz. O texto final vem da área comercial e da marca.
 * Nenhum número de clientes, avaliações ou depoimentos: ainda não existem dados reais.
 */
export type PublicoFunc = 'MEI' | 'Para os dois';

export interface Funcionalidade {
  id: string;
  /** Para quem a funcionalidade serve. */
  publico: PublicoFunc;
  titulo: string;
  resumo: string;
  /** Como usar, em passos curtos. */
  passos: string[];
  /** O que a pessoa ganha. */
  vantagens: string[];
}

export const FUNCIONALIDADES: Funcionalidade[] = [
  {
    id: 'orcamentos', publico: 'MEI', titulo: 'Orçamentos',
    resumo: 'Monte o orçamento com a identidade da sua empresa e envie por link. O cliente aprova pelo celular, sem baixar nada, e você acompanha cada resposta.',
    passos: ['Escolha o cliente e os serviços', 'Envie o link do orçamento ao cliente', 'Acompanhe quando ele for aprovado'],
    vantagens: ['O logo e os dados da sua empresa aparecem no orçamento', 'Orçamentos vencidos são cancelados sozinhos, e o link deixa de funcionar'],
  },
  {
    id: 'notas', publico: 'MEI', titulo: 'Notas fiscais',
    resumo: 'Emita a nota fiscal de serviço (NFS-e) direto do orçamento aprovado, sem entrar em portais da prefeitura nem digitar tudo de novo.',
    passos: ['Envie o certificado digital A1 da empresa, uma única vez', 'Marque "Integrar com nota fiscal" no orçamento', 'Com o orçamento aprovado, escolha Emitir nota fiscal'],
    vantagens: ['Acompanhe cada nota e a situação dela em uma lista só', 'Emita a nota fiscal diretamente do orçamento aprovado, sem preencher tudo novamente'],
  },
  {
    id: 'faturamento', publico: 'MEI', titulo: 'Faturamento e limite do MEI',
    resumo: 'Veja quanto você já faturou no ano e quanto ainda cabe no limite do MEI, para se organizar antes de ultrapassar.',
    passos: ['Emita suas notas normalmente', 'O OltPlan soma o faturamento do ano', 'Consulte o quanto do limite já foi usado'],
    vantagens: ['Evita a surpresa de passar do limite sem perceber', 'Os números aparecem em um painel simples, sem planilha'],
  },
  {
    id: 'debitos', publico: 'Para os dois', titulo: 'Débitos',
    resumo: 'Consulte em um só lugar o que está em aberto na Receita Federal e na PGFN, com valor, vencimento e situação.',
    passos: ['Abra a área de Débitos', 'Veja cada débito explicado em linguagem simples', 'Siga para o portal indicado para pagar ou parcelar'],
    vantagens: ['Tudo que está pendente fica em um só lugar', 'O Assistente ajuda a entender como pagar ou parcelar'],
  },
  {
    id: 'dctfweb', publico: 'MEI', titulo: 'DCTFWeb',
    resumo: 'Se você tem empregado no negócio, acompanhe as declarações da Receita Federal de cada período: situação e débitos apurados. Elas são geradas automaticamente a partir da folha, e o pagamento é pelo mesmo DAE.',
    passos: ['Encerre a folha do mês', 'Abra Equipe, Guias e a aba DCTFWeb', 'Acompanhe a situação e os débitos de cada declaração'],
    vantagens: ['Sem DARF: o pagamento é pelo mesmo DAE da folha', 'Declarações de outros anos ao alcance de um filtro'],
  },
  {
    id: 'folha', publico: 'Para os dois', titulo: 'Folha de pagamento',
    resumo: 'Cadastre o empregado, seja do seu negócio ou da sua casa, e gere a folha do mês com bruto, descontos e valor líquido já calculados. O recibo fica pronto para baixar.',
    passos: ['Cadastre o empregado com os dados do contrato', 'Gere a folha de pagamento do mês', 'Consulte os valores e as guias'],
    vantagens: ['Sem cálculo manual de desconto e valor líquido', 'Histórico de cada mês guardado no app'],
  },
  {
    id: 'guias', publico: 'Para os dois', titulo: 'Guias',
    resumo: 'Acompanhe em um só lugar o DAE de cada mês das folhas encerradas, com o valor declarado, o que já foi pago e o vencimento. Para o MEI, o DAE reúne INSS e FGTS mensal em uma guia única.',
    passos: ['Encerre a folha do mês', 'Abra Guias e consulte o DAE do mês', 'Em desligamento com direito a saque, veja a guia do FGTS Digital'],
    vantagens: ['Declarado, pago e vencimento de cada mês lado a lado', 'Guia emitida não é confundida com guia paga: a situação mostra o que já foi processado'],
  },
];

/** Sistemas que fazem parte da rotina dos dois públicos (exemplos). O OltPlan não os substitui. */
export const SISTEMAS = ['Portal Nacional da NFS-e', 'PGMEI', 'Regularize', 'eSocial'];

/** Perguntas de exemplo para o Assistente. */
export const PERGUNTAS_ASSISTENTE = [
  'Como sei se estou perto de ultrapassar meu limite de faturamento?',
  'Como regularizar um débito?',
  'Quais obrigações eu tenho como empregador doméstico?',
];

export const PUBLICOS = [
  {
    titulo: 'Para o MEI', apoio: 'Para quem tem CNPJ MEI e vende serviços',
    itens: ['Orçamento aprovado pelo cliente por link, e a nota fiscal emitida a partir dele', 'Faturamento do ano e limite do MEI sempre à vista', 'Débitos da Receita Federal e da PGFN consultados em um lugar só', 'Folha do mês, se você tiver um empregado no negócio'],
  },
  {
    titulo: 'Para quem tem empregado doméstico', apoio: 'Para quem emprega e precisa fechar a folha todo mês',
    itens: ['Débitos da Receita Federal e da PGFN consultados em um lugar só', 'Cadastro do empregado com os dados do contrato', 'Folha do mês com bruto, descontos e líquido calculados', 'Recibo de cada mês para baixar e histórico guardado no app'],
  },
];
