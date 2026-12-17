import type { Address } from '../../../../index';

export const PERFIL = {
  nome: 'Marina Duarte',
  email: 'marina@exemplo.com',
  cpf: '529.982.247-25',
  endereco: { cep: '01310-100', street: 'Avenida Paulista', number: '1000', complement: 'Sala 12', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' } as Address,
};

export interface CategoriaPerguntas { id: string; titulo: string; perguntas: string[] }

export const CATEGORIAS: CategoriaPerguntas[] = [
  { id: 'folha', titulo: 'Folha de pagamento', perguntas: ['Quando devo pagar o salário do colaborador?', 'Como funciona o 13º salário?'] },
  { id: 'debitos', titulo: 'Débitos', perguntas: ['O que é a guia DAS do MEI?', 'O que acontece se eu atrasar o pagamento?'] },
  { id: 'orcamentos', titulo: 'Orçamentos', perguntas: ['Como envio um orçamento ao meu cliente?', 'Posso transformar um orçamento em nota?'] },
  { id: 'notas', titulo: 'Notas fiscais', perguntas: ['Como emito uma nota fiscal de serviço?', 'Como cancelo uma nota emitida?'] },
];

/** Resposta da demonstração. `para`: perfil a que se aplica (sem valor, vale para todos); `semMei`: só vale para quem NÃO tem o perfil MEI (evita confundir a guia DAE com a DAS). */
export interface Resposta { palavras: string[]; texto: string; para?: 'mei' | 'empregador'; semMei?: boolean }
/** Dicas e categorias para quem é só empregador doméstico. */
export const CATEGORIAS_EMPREGADOR: CategoriaPerguntas[] = [
  { id: 'folha', titulo: 'Folha de pagamento', perguntas: ['Quando devo pagar o salário do meu empregado?', 'Como funciona o 13º salário?'] },
  { id: 'ferias', titulo: 'Férias', perguntas: ['Como funcionam as férias do empregado doméstico?', 'Posso dividir as férias em dois períodos?'] },
  { id: 'debitos', titulo: 'Guias e débitos', perguntas: ['O que é a guia DAE do empregador doméstico?', 'O que acontece se eu atrasar a guia?'] },
  { id: 'esocial', titulo: 'eSocial', perguntas: ['O que preciso enviar ao eSocial todo mês?', 'Como faço o fechamento da folha?'] },
];

/** As quatro dicas da conversa nova: só MEI, só empregador, ou uma mistura de cada assunto para quem tem os dois perfis. */
export const dicasDoPerfil = (perfis: string[]): Array<{ id: string; pergunta: string }> => {
  const mei = perfis.includes('mei');
  const emp = perfis.includes('empregador');
  const de = (lista: CategoriaPerguntas[]) => lista.slice(0, 4).map((c) => ({ id: c.id, pergunta: c.perguntas[0] }));
  if (emp && !mei) return de(CATEGORIAS_EMPREGADOR);
  if (mei && emp) return [de(CATEGORIAS)[0], de(CATEGORIAS)[1], { id: 'debitos', pergunta: CATEGORIAS_EMPREGADOR[2].perguntas[0] }, de(CATEGORIAS)[3]];
  return de(CATEGORIAS);
};

const TEXTO_DAE = 'A guia DAE é o boleto mensal do empregador doméstico: reúne o INSS, o FGTS e os demais encargos da folha e vence todo dia 7 do mês seguinte (se cair em fim de semana ou feriado, antecipa para o dia útil anterior). Se atrasar, são cobrados multa e juros. Você encontra a guia do mês em Guias.';
export const RESPOSTAS: Resposta[] = [
  { palavras: ['parcel', 'regularizar', 'pagar o débito', 'pagar a dívida', 'dívida ativa'], texto: 'O OltPlan não faz pagamento nem parcelamento: ele mostra o débito e leva você ao site certo. Débito na Receita Federal se resolve no e-CAC; dívida inscrita na Dívida Ativa da União, no portal Regularize. Nos dois, você entra com certificado digital ou conta gov.br. Em Débitos, cada órgão tem o seu botão.' },
  { para: 'mei', palavras: ['código de tributa', 'codigo de tributa', 'código de serviço', 'tributação'], texto: 'O código de tributação diz à prefeitura que tipo de serviço você prestou. Escolha o que mais se aproxima do que está na nota. Para projetos de design de interiores, por exemplo, costuma ser o 07.02 (execução de projetos). Na dúvida, confirme com seu contador antes de emitir.' },
  { para: 'mei', palavras: ['das', 'guia', 'atras'], texto: 'A guia DAS é o boleto mensal do MEI. Ela reúne os impostos fixos e vence todo dia 20. Você encontra a guia do mês na área de Débitos.' },
  { para: 'mei', palavras: ['nota', 'nfs'], texto: 'Para emitir uma nota de serviço, abra Notas fiscais, toque em Nova nota, escolha o cliente e o serviço e confirme. Você precisa ter o certificado digital cadastrado.' },
  { para: 'mei', palavras: ['orçamento', 'orcamento'], texto: 'Em Orçamentos, toque em Novo orçamento, escolha o cliente, adicione os serviços e envie. Quando o cliente aprovar, você pode transformar o orçamento em nota.' },
  { palavras: ['salário', 'salario', '13'], texto: 'O salário deve ser pago até o 5º dia útil do mês seguinte. O 13º é pago em duas parcelas: até 30 de novembro e até 20 de dezembro.' },
  // Empregador doméstico (textos fictícios da demonstração)
  { para: 'empregador', palavras: ['dae'], texto: TEXTO_DAE },
  { para: 'empregador', semMei: true, palavras: ['guia', 'atras'], texto: TEXTO_DAE },
  { para: 'empregador', palavras: ['férias', 'ferias'], texto: 'O empregado doméstico tem direito a 30 dias de férias a cada 12 meses de trabalho, e o pagamento leva um acréscimo de 1/3 sobre o salário. As férias podem ser divididas em até dois períodos, desde que ele concorde e um dos períodos tenha pelo menos 14 dias.' },
  { para: 'empregador', palavras: ['esocial', 'fechamento'], texto: 'Todo mês você lança as ocorrências do período (como faltas e horas extras), gera a folha e o OltPlan envia as informações ao eSocial. Depois disso, a guia DAE do mês fica disponível em Guias.' },
];

/** Resposta pelo texto da pergunta (as conversas de exemplo usam isto, não a posição na lista). */
export const respostaCom = (palavra: string) => RESPOSTAS.find((r) => r.palavras.includes(palavra))?.texto ?? '';

export const RESPOSTA_FORA = 'Não consigo ajudar com esse assunto. Posso responder dúvidas contábeis sobre MEI e empregador doméstico, como folha de pagamento, impostos, débitos e notas fiscais.';

export interface Mensagem { id: number; de: 'eu' | 'ia'; texto: string; hora: string; fora?: boolean }

export const CONVERSA: Mensagem[] = [
  { id: 1, de: 'eu', texto: 'O que é a guia DAS do MEI?', hora: '09:41' },
  { id: 2, de: 'ia', texto: respostaCom('das'), hora: '09:41' },
  { id: 3, de: 'eu', texto: 'E se eu atrasar o pagamento?', hora: '09:42' },
  { id: 4, de: 'ia', texto: 'Se a guia atrasar, é cobrada multa e juros. Depois de alguns meses sem pagar, o MEI pode ser desenquadrado. Dá para pagar a guia atrasada em Débitos.', hora: '09:42' },
];

export const CONVERSA_EMPREGADOR: Mensagem[] = [
  { id: 1, de: 'eu', texto: 'O que é a guia DAE do empregador doméstico?', hora: '09:41' },
  { id: 2, de: 'ia', texto: respostaCom('dae'), hora: '09:41' },
  { id: 3, de: 'eu', texto: 'E se eu atrasar o pagamento?', hora: '09:42' },
  { id: 4, de: 'ia', texto: 'Se a guia atrasar, são cobrados multa e juros sobre o valor. Dá para pagar a guia atrasada em Débitos.', hora: '09:42' },
];

export const TERMOS = [
  { titulo: '1. Sobre o OltPlan', texto: 'O OltPlan é um aplicativo por assinatura que ajuda MEIs e empregadores domésticos a organizar notas, débitos, folha e outras rotinas. Ao usar o aplicativo, você concorda com estes termos.' },
  { titulo: '2. Sua conta', texto: 'Você é responsável por manter seus dados corretos e sua senha em segredo. Avise-nos se achar que alguém usou sua conta sem permissão.' },
  { titulo: '3. Assinatura e pagamento', texto: 'A assinatura é cobrada de forma recorrente, no plano e na forma de pagamento que você escolheu. Você pode cancelar quando quiser, em Assinatura, e continua com acesso até o fim do período já pago.' },
  { titulo: '4. Uso adequado', texto: 'Use o aplicativo apenas para fins lícitos e com informações verdadeiras. Não é permitido tentar acessar dados de outras pessoas.' },
  { titulo: '5. Mudanças nos termos', texto: 'Podemos atualizar estes termos. Quando isso acontecer, avisamos você dentro do aplicativo antes de a mudança valer.' },
];

export const PRIVACIDADE = [
  { titulo: '1. Quais dados usamos', texto: 'Usamos os dados que você informa no cadastro (nome, e-mail, CPF ou CNPJ, endereço) e os dados necessários para cada função, como notas e folha.' },
  { titulo: '2. Para que usamos', texto: 'Usamos seus dados para prestar o serviço contratado, emitir documentos, cobrar a assinatura e falar com você sobre a sua conta.' },
  { titulo: '3. Com quem compartilhamos', texto: 'Compartilhamos dados apenas com quem precisa para o serviço funcionar, como órgãos públicos para emitir notas e o meio de pagamento da assinatura.' },
  { titulo: '4. Seus direitos', texto: 'Você pode ver e corrigir seus dados em Minha conta e pedir a exclusão da conta a qualquer momento. Na exclusão, seus dados pessoais são anonimizados.' },
  { titulo: '5. Por quanto tempo guardamos', texto: 'Dados de notas e outros registros exigidos por lei podem ser mantidos por até 5 anos, sem identificar você.' },
];

