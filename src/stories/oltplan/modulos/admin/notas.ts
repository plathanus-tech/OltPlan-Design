/** Notas para o time de desenvolvimento (Painel Admin): origem de cada tela, regras da spec, simulações e pontos em aberto. */
export const notas = [
  {
    id: 'admin-servicos-nota', title: 'Parâmetros › Serviços: catálogo para a nota fiscal (LC 116)',
    text: 'Pedido do design: o Admin mantém a lista de serviços e o cliente só escolhe, sem digitar código. Pré-cadastrado com os ~190 subitens da LC 116/2003 (com LC 157/2016, 175/2020 e 183/2021; sem os vetados). As descrições estão RESUMIDAS no protótipo; no produto, carregar o texto oficial. O código de tributação nacional veio no padrão subitem + "01" (ex.: 07.02 → 070201): A CONFERIR com a tabela da NFS-e nacional, que tem desdobramentos (um subitem pode ter vários códigos). Conferir também os efeitos da LC 214/2025. Desativar tira o serviço da lista do cliente; quem já usa continua com ele. O código LC 116 não muda depois de criado. GRUPO: cada serviço tem um grupo (os grupos da LC 116, como Informática e Saúde). Já vem pelo código, mas o Admin pode escolher outro grupo no cadastro do serviço, entre as opções da lista. O grupo é só do Admin: o cliente não vê. CNAEs: não há cadastro de CNAE no Admin. A lista de CNAEs do dropdown do cliente deve vir sozinha da tabela do IBGE (a confirmar a API e os termos de uso), com rotina automática no backend: CNAE novo entra na lista, descrição alterada é atualizada e CNAE que sai da tabela fica inativo, nunca apagado, para não perder o vínculo das empresas que já o usam. Guardar uma cópia na base do OltPlan em vez de consultar o IBGE a cada uso (evita lentidão, queda do serviço e envio do IP do cliente a terceiro; registrar o IBGE na lista de terceiros). Se a Receita trouxer um CNAE que a cópia ainda não tem, aceitar e cadastrar na hora, sem travar o cadastro.',
    screens: ['admin-servicos-nota', 'admin-servico-nota-novo', 'admin-servico-nota-editar'],
  },
  {
    id: 'admin-escopo', title: 'Estrutura do Admin (montada a partir do backlog e da spec do APP)',
    text: 'O backlog do Painel Admin só tem títulos (sem descrição, exceto os indicadores do Dashboard). Esta estrutura segue a arquitetura da informação (seção 4: Login, Dashboard, Gestão de clientes, Planos, Assinaturas, Certificado digital, Parâmetros). Campos, filtros e colunas são hipóteses plausíveis para validar. "Conteúdo do app" (perguntas frequentes e termos) vem da spec do APP, que manda cadastrar FAQ e textos legais no Painel Admin; não está no backlog do Admin. A spec do Admin é um documento separado, ainda não recebido.',
    screens: ['admin-login', 'admin-dashboard'],
  },
  {
    id: 'admin-perfis', title: 'Perfis internos do Admin: em aberto',
    text: 'A arquitetura marca como lacuna se existe só o escritório ou vários níveis de acesso. Aqui há um único perfil, sem tela de usuários do Admin nem controle de permissões.',
    screens: ['admin-login', 'admin-senha'],
  },
  {
    id: 'admin-acesso', title: 'Acesso do Admin (RF do backlog: login, logout, recuperar e alterar senha)',
    text: 'Reaproveita a jornada de Acesso da Base (login, e-mail, código de 6 caixas, nova senha) sem "Criar conta", já que o Admin não tem cadastro público. SIMULAÇÃO: senha de demonstração igual à do app; código 111111. "Alterar minha senha" fica no menu lateral. Logout é o botão do rodapé do menu.',
    screens: ['admin-login', 'v-acesso-login-erro', 'admin-recuperar', 'v-acesso-codigo', 'v-acesso-nova-senha', 'admin-senha'],
  },
  {
    id: 'admin-dashboard', title: 'Indicadores (descrição do backlog)',
    text: 'Total de assinaturas, ativas, canceladas, inadimplência e receita recorrente mensal. Definições a confirmar: inadimplência = pagamento pendente + chargeback; receita recorrente = assinaturas ativas e com pagamento pendente, com o plano anual dividido por 12. O bloco "Assinaturas por situação" é uma sugestão (não está no backlog). Sem filtro de período.',
    screens: ['admin-dashboard', 'v-painel-carregando', 'v-painel-erro'],
  },
  {
    id: 'admin-clientes', title: 'Gestão de clientes',
    text: 'Listar, pesquisar e ver detalhe do usuário, com a assinatura (backlog) e a situação da assinatura na lista (arquitetura, item "Parcial"). "Empresas vinculadas" está com a tag "dúvida" no backlog: está no detalhe como cartão, a confirmar se um usuário pode ter várias empresas. Filtro por perfil (MEI / Empregador) e busca por nome e e-mail são hipóteses. PROPOSTA: código do cliente, número em sequência gerado automaticamente no cadastro (o app é novo, então todo cliente já nasce com o seu), fixo (não editável) e visível só no Admin: discreto abaixo do nome na lista, em Dados do usuário no detalhe, e pesquisável. Formato e se o contador precisa dele em relatórios: a confirmar com a contadora. Não há edição nem exclusão de cliente pelo Admin (não consta no backlog). DIVISÃO DO CNAE (só no Admin, dado do cliente): o CNAE traz junto a sua divisão (2 primeiros dígitos, classificação oficial do IBGE, ex.: 56 Alimentação). No detalhe do cliente o Admin vê a divisão da atividade primária da empresa e pode alterá-la só para aquela empresa, sem mudar o CNAE nem outras empresas. A divisão nunca é trocada sozinha: se o CNAE da empresa mudar, aparece o aviso com a opção "Atualizar para a divisão do CNAE", inclusive quando foi ajustada à mão. A lista de divisões vem do IBGE junto com o CNAE (no protótipo é simulada). Não aparece para o cliente e não é enviada ao eSocial nem a outros sistemas como dado oficial.',
    screens: ['admin-clientes', 'admin-cliente-detalhe', 'v-cliente-sem-assinatura'],
  },
  {
    id: 'admin-planos', title: 'Planos (nome, descrição, valor mensal e valor anual)',
    text: 'Listar, editar e ativar/inativar. Não há cadastro de plano novo (pedido do design): os planos são definidos pelo OltPlan. Os nomes e valores finais ainda serão definidos pelo cliente; os da tela são fictícios. Inativar pede confirmação e não afeta quem já assina (regra a confirmar). "Módulos incluídos" aparece na edição só para consulta, sem alterar (PREMISSA da arquitetura: os módulos visíveis seguem o plano). Faltam: regras de mudança de plano no Admin e se um plano com assinantes pode ser excluído (aqui só inativa).',
    screens: ['admin-planos', 'admin-plano-editar', 'v-plano-editar-erros', 'v-plano-editar-erro-salvar'],
  },
  {
    id: 'admin-assinaturas', title: 'Assinaturas e consulta no gateway',
    text: 'Situações do backlog: ativa, pagamento pendente, chargeback e cancelada. Cancelamento fica agendado até o vencimento (spec do APP): a lista mostra "Cancelada em". Histórico de cobranças com código do gateway. "Consultar no gateway" é SIMULAÇÃO: o gateway ainda não foi escolhido, então não se sabe o que a consulta devolve nem se há ações (reembolso, segunda via). Não há ação de cancelar ou reativar pelo Admin (não consta no backlog).',
    screens: ['admin-assinaturas', 'v-assinaturas-pendentes', 'v-assinaturas-chargeback', 'v-assinaturas-canceladas', 'admin-assinatura-detalhe', 'v-assinatura-detalhe-cancelada', 'v-assinatura-gateway-erro'],
  },
  {
    id: 'admin-certificado', title: 'Certificado digital: parceiros e acessos pelos links',
    text: 'Parceiro com nome, logo, telefone, e-mail e link de contratação (campos da arquitetura). Aparece no app em "Certificado digital > Contratar um certificado". "Visível no app" é uma hipótese para tirar um parceiro sem apagá-lo. Acessos pelos links: data, parceiro, quantidade e período (backlog); a contagem por dia é simulada e a forma de rastrear o clique (link com redirecionamento) ainda precisa ser definida.',
    screens: ['admin-certificado', 'v-certificado-acessos', 'admin-parceiro-novo', 'admin-parceiro-editar'],
  },
  {
    id: 'admin-conteudo', title: 'Conteúdo do app: perguntas frequentes e termos (spec do APP)',
    text: 'FAQ com pergunta, resposta e categoria (módulo do APP), usada pelo Assistente. Termos de uso e Política de privacidade são textos fornecidos pelo cliente. Os textos usam o RichTextEditor (Tiptap: negrito, itálico, título, subtítulo, listas, links, desfazer e refazer) e são guardados em HTML; o app mostra com a mesma tipografia (RichTextView). No produto, sanitizar o HTML no servidor. Salvar atualiza a data "Atualizado em" do app (PROPOSTA). Faltam: versionamento e data de vigência dos termos, e se o usuário precisa aceitar de novo ao mudar.',
    screens: ['admin-faq', 'admin-faq-novo', 'admin-faq-editar', 'admin-termos'],
  },
  {
    id: 'admin-parametros', title: 'Parâmetros globais',
    text: 'Limite de faturamento do MEI (R$ 81.000,00 por ano), prazo de inadimplência (3 dias, definido em reunião de 08/12) e quantidade de colaboradores por empresa (1 para MEI) vêm da spec. "Dados globais da plataforma" está no backlog sem detalhe: os campos (razão social, e-mail de contato e telefone) são hipótese. Faltam: histórico de mudanças e se a alteração vale para quem já está no meio de um ciclo.',
    screens: ['admin-parametros', 'v-parametros-erros', 'v-parametros-erro-salvar'],
  },
  {
    id: 'admin-desktop', title: 'Plataforma: só web',
    text: 'O Painel Admin é web (desktop). As tabelas viram cartões em tela estreita, mas o fluxo não foi desenhado para celular. No Navegador de Protótipo, mude o dispositivo para Desktop ao ver as telas do Admin.',
    screens: ['admin-dashboard'],
  },
  {
    id: 'admin-mobile', title: 'Admin no celular',
    text: 'PEDIDO DO DESIGN: no celular o Admin tem cabeçalho com o logo e um menu hambúrguer que abre os mesmos itens do menu lateral (inclusive o tema e a saída). Telas internas ganham a seta Voltar no cabeçalho; no desktop essa função é da trilha de navegação.',
    screens: ['admin-dashboard'],
  },
  {
    id: 'admin-financeiro', title: 'Assinaturas: valores do mês (PROPOSTA)',
    text: 'PROPOSTA DO DESIGN, fora do backlog: indicadores financeiros acima da lista de assinaturas (recebido no mês, a receber no mês, previsto para o mês seguinte e estornado no total). SIMULAÇÃO: calculados sobre dados fictícios, com dezembro de 2026 como mês de referência. A definição de cada valor precisa ser confirmada com o gateway de pagamento.',
    screens: ['admin-assinaturas'],
  },
  {
    id: 'admin-dash-planos', title: 'Dashboard: assinaturas por plano (PROPOSTA)',
    text: 'PROPOSTA DO DESIGN: gráfico em anel com a porcentagem de assinaturas de cada plano, com a legenda em texto ao lado (as cores não são a única forma de ler). Conta todas as assinaturas, inclusive as canceladas. A regra do que entra na conta (só vigentes, por exemplo) precisa ser confirmada.',
    screens: ['admin-dashboard'],
  },
  {
    id: 'admin-parceiro-acessos', title: 'Parceiro: detalhe e acessos (PROPOSTA)',
    text: 'Todos os acessos tem exportação para Excel (botão só com ícone ao lado dos filtros): exporta TODOS os registros que a busca e o filtro de mês mostram, não só a página, com o total exportado na primeira linha da planilha. O CPF segue anonimizado como na tela. No protótipo o arquivo .xlsx é gerado no navegador; no produto deve vir do backend. PROPOSTA DO DESIGN: tela de detalhe do parceiro com acessos no total, no mês e no ano, quebra por mês e por ano e o registro de cada acesso com data, hora, nome e CPF do cliente. LGPD: o CPF aparece anonimizado (só os 6 dígitos do meio, ***.456.789-**), o que ainda permite conferir um cliente quando se tem o CPF completo. A busca aceita nome ou CPF e, com o CPF completo, compara pelos 6 dígitos do meio. O que o Admin pode ver e por quanto tempo guardar esse registro precisa de validação jurídica. SIMULAÇÃO: os acessos individuais são gerados em cima das contagens diárias fictícias.',
    screens: ['admin-parceiro-detalhe', 'v-parceiro-todos-acessos'],
  },
  {
    id: 'admin-faq-categorias', title: 'Parâmetros: perguntas frequentes, termos e categorias (PROPOSTA)',
    text: 'PEDIDO DO DESIGN: Perguntas frequentes e Termos e privacidade passam a ficar dentro de Parâmetros, no menu. PROPOSTA: cadastro de categorias das perguntas, para criar outra categoria quando surgir um assunto novo. Categoria não é excluída: pode ser inativada (some ao cadastrar perguntas novas, mas as perguntas que já a usam continuam). Renomear atualiza as perguntas da categoria.',
    screens: ['admin-faq-categorias', 'v-faq-categoria-nova', 'admin-faq', 'admin-termos'],
  },
  {
    id: 'admin-cliente-abas', title: 'Cliente: abas Dados e Assinatura (PROPOSTA)',
    text: 'PROPOSTA DO DESIGN: o detalhe do cliente separa os dados (usuário e empresas) da assinatura, que traz o resumo e todos os pagamentos do cliente. A seta Voltar saiu da tela: no desktop vale a trilha de navegação e no celular a seta do cabeçalho. A lista de clientes ganhou o filtro por situação da assinatura.',
    screens: ['admin-cliente-detalhe', 'v-cliente-assinatura-aba', 'admin-clientes'],
  },
];
