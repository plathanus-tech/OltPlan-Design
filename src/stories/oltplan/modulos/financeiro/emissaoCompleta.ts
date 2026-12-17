/**
 * Emissão completa da NFS-e do MEI: quando cada campo aparece e as explicações dos botões de informação.
 * PROPOSTA de design + SIMULAÇÃO: as listas de códigos são exemplos A CONFERIR com o provedor
 * e com a NFS-e padrão nacional. O município é livre (cidade + UF); no produto, buscar no IBGE para evitar erro de digitação.
 */

/** Cidade da empresa (Minha empresa): é o município sugerido. Qualquer outro município do país pode ser informado. */
export const EMPRESA = { cidade: 'São Paulo', uf: 'SP' };
export const MUNICIPIO_EMPRESA = `${EMPRESA.cidade}/${EMPRESA.uf}`;

/** Compara cidades sem diferenciar maiúsculas e acentos. */
export const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
export const mesmoMunicipio = (a: { cidade: string; uf: string }, b: { cidade: string; uf: string }) => norm(a.cidade) === norm(b.cidade) && a.uf === b.uf;

/**
 * Subitens da LC 116 em que o ISS é devido no local da prestação (art. 3º): a prefeitura pede o endereço onde o serviço foi feito.
 * A CONFERIR: lista resumida (obras, demolição, reformas, limpeza, vigilância, armazenagem, eventos…).
 */
export const CODIGOS_LOCAL_PRESTACAO = [
  '03.05', '07.02', '07.04', '07.05', '07.09', '07.10', '07.11', '07.12', '07.16', '07.17', '07.19',
  '11.02', '11.04', '12.01', '16.01', '17.05', '17.10',
];

/** Subitens de construção civil que pedem os dados da obra (CNO). A CONFERIR. */
export const CODIGOS_OBRA = ['07.02', '07.04', '07.05'];

/** O endereço da prestação só é pedido nos serviços cobrados no local (lista acima). Serviço feito em outra cidade, de outro tipo, só informa a cidade. A CONFERIR com o provedor. */
export const localExigido = (codigo: string) => CODIGOS_LOCAL_PRESTACAO.includes(codigo);

export const temObra = (codigo: string) => CODIGOS_OBRA.includes(codigo);

/** Textos dos botões de informação (abrem um diálogo: funciona no toque, ao contrário do Tooltip). */
export const AJUDA = {
  tipo: {
    titulo: 'Emissão simples ou completa?',
    paragrafos: [
      'A maioria das notas de MEI sai na emissão simples: cliente, serviço, valor, data e código do serviço.',
      'Use a emissão completa quando:',
    ],
    itens: [
      'o seu cliente desconta o imposto (ISS) do valor e paga direto à prefeitura;',
      'o serviço foi feito em outra cidade;',
      'o serviço é de obra, reforma, limpeza, vigilância ou outro que a prefeitura cobra no local onde foi feito.',
    ],
    fim: 'Na dúvida, pergunte ao seu cliente ou à prefeitura antes de emitir.',
  },
  retido: {
    titulo: 'ISS retido na fonte',
    paragrafos: [
      'Algumas empresas e órgãos públicos são obrigados pela prefeitura a descontar o ISS do valor da nota e pagar direto a ela.',
      'Marque Sim só se o seu cliente fizer esse desconto. Se não souber, pergunte a ele antes de emitir.',
    ],
  },
  municipio: {
    titulo: 'Cidade da prestação',
    paragrafos: [
      'A cidade onde você fez o serviço pode ser qualquer uma do país. Na emissão completa, ela é sempre informada.',
      'Se o serviço foi feito no seu escritório ou de forma online, responda Sim: usamos a cidade da sua empresa.',
      'Se foi em outra cidade, responda Não e escolha primeiro a UF; a lista de cidades mostra só as dela.',
    ],
  },
  local: {
    titulo: 'Quando o endereço é pedido',
    paragrafos: [
      'O imposto (ISS) de alguns serviços é devido na cidade onde eles foram feitos, como obras, demolições, reformas, limpeza, vigilância e eventos. Para esses, a prefeitura pede o endereço exato do local.',
      'Para os outros serviços, feitos na sua cidade ou em outra, basta informar a cidade da prestação. O endereço não é pedido.',
    ],
  },
  obra: {
    titulo: 'Dados da obra',
    paragrafos: [
      'Serviços de construção civil (obras, demolições e reformas) precisam do número da obra no Cadastro Nacional de Obras (CNO) da Receita Federal.',
      'Quem tem esse número é o dono da obra ou a construtora que contratou você.',
    ],
  },
} as const;

export type ChaveAjuda = keyof typeof AJUDA;
