export const notas = [
  {
    id: 'n-cadastro-complementar', title: 'Complete seu cadastro: pedido na hora certa',
    text: 'O cartão do Início e a tela Complete seu cadastro dizem que os dados são pedidos "quando uma função precisar". Isso vale de fato: Nova nota fiscal pede o grupo Dados do MEI e Novo colaborador pede o grupo Local de trabalho; sem eles, a função mostra um aviso com "Completar agora" (leva à tela de cadastro) e "Agora não" (volta ao início). Nenhuma outra tela é bloqueada. A tela do cadastro tem um bloco recolhível por grupo, com ícone e cor do estado (verde = concluído, amarelo = falta preencher; no celular só o ícone) e a tag "Necessário para…" dentro do grupo pendente. Data de nascimento usa o calendário do sistema (com escolha de mês e ano). O local de trabalho usa o mesmo texto de apoio de Minha conta (empregador). O botão "Continuar cadastro" do cartão ocupa toda a largura no celular.',
    screens: ['cad-incompleto', 'cad-parcial', 'pos-completar', 'erros', 'mei', 'trab'],
  },
  {
    id: 'n-nav-estrutura', title: 'Navegação inferior do celular: cinco áreas fixas',
    text: 'Início, Orçamentos, Fiscal, Equipe e Mais. Início, Orçamentos e Fiscal abrem direto a lista (Fiscal leva a Notas fiscais, no mesmo padrão de Orçamentos). Faturamento e limite e Débitos ficam em Mais, no grupo Financeiro (mesmo nome do menu do desktop). Equipe (Colaboradores, Folha do mês, Guias) têm mais de uma e abrem uma tela de entrada própria, não um popover. Mais é um diretório único, sem etapa de categorias. As páginas internas não entram na barra: a seção continua marcada e a seta Voltar sobe um nível (ex.: Pessoal → Colaboradores → Detalhe).',
    screens: ['pessoal', 'mais'],
  },
  {
    id: 'n-nav-agrupamento', title: 'Decisão de agrupamento a confirmar',
    text: 'Clientes e Serviços saíram do agrupamento de Vendas e foram para Mais (Cadastros), porque Orçamentos ficou como destino único. Os grupos e as descrições curtas de Mais são proposta de UX, sem funcionalidade nova. No desktop, o menu lateral tem o item Fiscal (abre Notas fiscais, igual à aba do celular) e os grupos Vendas (Orçamentos, Clientes), Financeiro, Equipe e Minha conta.',
    screens: ['mais'],
  },
  {
    id: 'n-nav-empregador', title: 'Perfil só empregador',
    text: 'Quem é só empregador não tem Orçamentos nem Fiscal. A barra mostra Início, Folha, Débitos e Mais (Minha conta). A quantidade de itens da barra varia por perfil: confirmar se a barra deve ter sempre cinco itens.',
    screens: ['mais-empregador'],
  },
  {
    id: 'n-nav-tema-sair', title: 'Tema e Sair em Mais',
    text: 'O menu lateral do celular foi substituído pela tela Mais; o tema escuro e o botão Sair, que estavam no rodapé do menu, passaram para o fim dessa tela.',
    screens: ['mais'],
  },
];
