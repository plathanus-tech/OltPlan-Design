/** Notas para o time de desenvolvimento (Site): origem, simulações e pontos em aberto. */
export const notas = [
  {
    id: 'site-escopo', title: 'Site: escopo e referências',
    text: 'Escopo (proposta): página inicial (apresentação, benefícios, funcionalidades, chamada para cadastro), planos (mensal, anual, valores, direcionamento para contratação), perguntas frequentes, páginas legais (termos e privacidade) e interface responsiva (desktop, tablet e celular). Referências do cliente: visual limpo e minimalista como o da Conta Azul, com a didática da Planning (explica o assunto e depois detalha). A Qipu foi descartada por excesso de imagens, cores e informação. Por isso: uma só cor (o azul da marca), quase nenhuma imagem e uma ideia por seção.',
    screens: ['site-inicio', 'site-planos', 'site-faq', 'site-termos', 'site-privacidade'],
  },
  {
    id: 'site-conteudo', title: 'Site: textos provisórios',
    text: 'Os textos foram escritos a partir do que o app já faz. Não há números de clientes, avaliações nem depoimentos porque ainda não existem dados reais: não inventar. A área comercial e a marca precisam aprovar o texto final. A prévia da página inicial (limite do MEI e orçamento aprovado) é só ilustrativa e usa dados fictícios.',
    screens: ['site-inicio'],
  },
  {
    id: 'site-v2', title: 'Site: página inicial V2 (proposta para comparar)',
    text: 'A V2 é uma proposta de evolução da página inicial, independente da V1 (a V1 não foi alterada). Muda a hierarquia e a comunicação; identidade, tokens, links e destinos dos botões são os mesmos. A animação de centralização acompanha a rolagem (nada repete nem roda sozinho), é simplificada no celular e aparece parada com "reduzir movimento". As peças representam categorias da rotina, não integrações nem logotipos de órgãos. A demonstração do Assistente usa uma pergunta e uma resposta que o app já responde. Na seção de planos da V2, nomes (Essencial, MEI, MEI Completo), valores e recursos são PROVISÓRIOS, só para compor a proposta visual, e o MEI Completo aparece como recomendado apenas nesta proposta; a definição comercial continua com a área responsável. Do FAQ pedido, ainda faltam resposta aprovada para "Para quem é indicado?", "Preciso ter conhecimento contábil?" e "Como meus dados são protegidos?" (o texto de proteção de dados precisa passar pelo jurídico): por isso não foram incluídas.',
    screens: ['v-site-inicio-v2'],
  },
  {
    id: 'site-planos', title: 'Site: planos e valores (SIMULAÇÃO)',
    text: 'Os planos, valores e benefícios são os mesmos do cadastro no app, que são fictícios: a área comercial ainda não definiu nomes, valores nem a divisão de módulos. A economia do plano anual é calculada em cima desses valores (12 vezes o mensal menos o anual). "Contratar" e "Criar conta" levam ao cadastro do app; "Entrar" leva ao login.',
    screens: ['site-planos', 'v-site-planos-anual'],
  },
  {
    id: 'site-faq', title: 'Site: perguntas frequentes',
    text: 'Usa a mesma base de perguntas e categorias que o Admin cadastra em Parâmetros: o que for criado ou inativado lá aparece aqui. Categorias sem perguntas não aparecem.',
    screens: ['site-faq'],
  },
  {
    id: 'site-legais', title: 'Site: termos e privacidade',
    text: 'O texto é o mesmo que o Admin edita e o app mostra, com a data da última atualização.',
    screens: ['site-termos', 'site-privacidade'],
  },
];
