/**
 * Textos da página inicial V2 (PROVISÓRIOS, só para comparar com a V1). Tudo parte do que o app já faz: nada de recurso, número ou prova social inventados.
 * A V1 continua em `conteudo.ts`, sem alterações.
 */
import type { PublicoFunc } from './conteudo';

export interface FuncV2 {
  /** Mesmo id da V1: escolhe o elemento do app que ilustra o bloco. */
  id: string;
  publico: PublicoFunc;
  /** Categoria, em destaque discreto. */
  categoria: string;
  titulo: string;
  descricao: string;
  /** No máximo três. */
  beneficios: string[];
  /** Largura do palco: o mockup de cada funcionalidade pede um tamanho. */
  palco: 'padrao' | 'largo' | 'alto';
}

export const FUNCIONALIDADES_V2: FuncV2[] = [
  {
    id: 'orcamentos', publico: 'MEI', categoria: 'Orçamentos', palco: 'alto',
    titulo: 'Envie o orçamento por link e acompanhe a resposta',
    descricao: 'Monte o orçamento com a identidade da sua empresa. O cliente aprova pelo celular, sem baixar nada.',
    beneficios: ['O logo e os dados da sua empresa aparecem no orçamento', 'O cliente abre o link direto no celular', 'Orçamentos vencidos são cancelados sozinhos'],
  },
  {
    id: 'notas', publico: 'MEI', categoria: 'Notas fiscais', palco: 'padrao',
    titulo: 'Emita a nota fiscal direto do orçamento aprovado',
    descricao: 'Sem entrar em portais da prefeitura e sem digitar tudo de novo: com o orçamento aprovado, você emite a nota em poucos passos.',
    beneficios: ['Os dados do orçamento aprovado seguem para a nota, sem digitar tudo de novo', 'Todas as notas e a situação de cada uma em uma lista', 'O certificado digital A1 é enviado uma única vez'],
  },
  {
    id: 'faturamento', publico: 'MEI', categoria: 'Faturamento e limite', palco: 'padrao',
    titulo: 'Saiba quanto ainda cabe no limite do MEI',
    descricao: 'Acompanhe o faturamento do ano e se organize antes de ultrapassar o limite.',
    beneficios: ['O faturamento é somado a partir das suas notas', 'Previsão do faturamento até dezembro', 'Aviso quando você chega perto do limite'],
  },
  {
    id: 'debitos', publico: 'Para os dois', categoria: 'Débitos', palco: 'largo',
    titulo: 'Veja tudo o que está em aberto, sem procurar em vários portais',
    descricao: 'Consulte os débitos da Receita Federal e da PGFN, com valor, vencimento e situação.',
    beneficios: ['Cada débito explicado em linguagem simples', 'Valor, multa, juros e vencimento reunidos', 'Para pagar ou parcelar, o app indica o portal do órgão'],
  },
  {
    id: 'folha', publico: 'Para os dois', categoria: 'Folha de pagamento', palco: 'largo',
    titulo: 'Feche a folha do mês sem fazer conta',
    descricao: 'Cadastre o empregado do seu negócio ou da sua casa e gere a folha com bruto, descontos e valor líquido calculados.',
    beneficios: ['Recibo de cada mês pronto para baixar', 'Histórico de todos os meses guardado no app', 'Descontos e valor líquido calculados pelo app'],
  },
];

/** Os dois perfis: as listas seguem o que o app já oferece a cada um. */
export const PERFIS_V2 = [
  {
    titulo: 'Para o MEI', apoio: 'Para quem tem CNPJ MEI e vende serviços',
    itens: [
      { icone: 'gestao', texto: 'Gestão fiscal e financeira' },
      { icone: 'notas', texto: 'Emissão de notas fiscais' },
      { icone: 'limite', texto: 'Controle de faturamento e limite' },
      { icone: 'debitos', texto: 'Consulta e acompanhamento de débitos' },
      { icone: 'folha', texto: 'Folha de pagamento, quando você tem funcionário' },
    ],
  },
  {
    titulo: 'Para o empregador doméstico', apoio: 'Para quem emprega e precisa fechar a folha todo mês',
    itens: [
      { icone: 'debitos', texto: 'Consulta e acompanhamento de débitos' },
      { icone: 'colaboradores', texto: 'Cadastro e gestão de colaboradores' },
      { icone: 'folha', texto: 'Folha de pagamento' },
      { icone: 'ferias', texto: 'Férias e afastamentos' },
      { icone: 'guias', texto: 'Encargos e guias' },
      { icone: 'obrigacoes', texto: 'Organização das obrigações trabalhistas' },
    ],
  },
] as const;

/** Categorias de atividades que a centralização reúne (não são integrações nem logotipos de órgãos). */
export const CENTRAL_V2 = [
  { id: 'orcamentos', rotulo: 'Orçamentos' },
  { id: 'notas', rotulo: 'Notas fiscais' },
  { id: 'faturamento', rotulo: 'Faturamento e limite' },
  { id: 'debitos', rotulo: 'Débitos e DAS' },
  { id: 'folha', rotulo: 'Folha de pagamento' },
  { id: 'guias', rotulo: 'Guias e encargos' },
] as const;

/** Perguntas da Home (ids do FAQ cadastrado no Admin), as que mais pesam na decisão de contratar. */
export const FAQ_HOME_V2 = ['s1', 'f12', 'f1', 'f14', 'f8', 's4'];

/**
 * PLANOS PROVISÓRIOS da página inicial V2: nomes, valores e recursos só compõem a proposta visual e não representam a configuração comercial.
 * Valem apenas para esta seção (o cadastro e a V1 continuam com os planos de `cadastroUtil.ts`).
 */
export interface PlanoV2 {
  id: string;
  nome: string;
  publico: string;
  mensal: number;
  anual: number;
  /** Texto que abre a lista (o primeiro plano "inclui"; os seguintes herdam o anterior). */
  heranca?: string;
  recursos: string[];
  destaque?: boolean;
}
export const PLANOS_V2: PlanoV2[] = [
  {
    id: 'essencial', nome: 'Essencial', publico: 'Empregador doméstico', mensal: 49.9, anual: 499,
    recursos: ['Cadastro e gestão de colaboradores', 'Folha de pagamento e recibos', 'Afastamentos e desligamento', 'Guia DAE do empregador', 'Consulta de débitos', 'Assistente com inteligência artificial'],
  },
  {
    id: 'mei', nome: 'MEI', publico: 'Microempreendedor', mensal: 89.9, anual: 899,
    recursos: ['Orçamentos por link, com clientes e serviços', 'Notas fiscais de serviço, com certificado digital A1', 'Faturamento e limite do MEI, com previsão', 'Consulta de débitos', 'Assistente com inteligência artificial', 'Avisos de orçamentos, notas e limite'],
  },
  {
    id: 'completo', nome: 'MEI Completo', publico: 'MEI com funcionário', mensal: 129.9, anual: 1299, destaque: true,
    heranca: 'Tudo do plano MEI, e mais',
    recursos: ['Colaboradores e folha de pagamento', 'Guia DAE mensal, com INSS e FGTS', 'Acompanhamento da DCTFWeb', 'FGTS rescisório pelo FGTS Digital', 'Afastamentos e desligamento'],
  },
];
