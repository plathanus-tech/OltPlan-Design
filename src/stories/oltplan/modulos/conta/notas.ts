export const notas = [
  {
    id: 'n-assistente-historico', title: 'Nova conversa, histórico e dicas',
    text: 'Referência: Assistente IA da Nivelo, mas aqui a pessoa escreve só pelo sistema (sem WhatsApp). Cada conversa tem título (gerado a partir da primeira pergunta, simulado), data/hora e mensagens; o histórico agrupa por Hoje / Ontem / Esta semana. Padrão de assistentes de IA: a tela já abre como conversa, com só o botão Histórico no topo (abre um painel com Nova conversa e as conversas anteriores), saudação, 4 dicas de pergunta e o campo de escrever sempre embaixo. Ao começar uma conversa aparecem dicas de pergunta, mas a pessoa pode escrever a própria. Não incluí renomear, apagar nem buscar conversas (não pedido): confirmar. Dependência: persistência das conversas por usuário, regra de retenção do histórico e se a IA passa a responder além do FAQ do Admin (a nota abaixo ainda diz FAQ).',
    screens: ['assistente', 'assistente-historico'],
  },
  {
    id: 'n-assistente-faq', title: 'Assistente responde só com o FAQ do Admin',
    text: 'RF1201 / RGN001, RGN003: o agente responde apenas com a base de FAQ cadastrada no Painel Admin (pergunta, resposta, categoria = módulo do app: Folha, Débitos, Orçamentos, Notas fiscais). Não faz pesquisa externa nem lê dados do usuário. As categorias das perguntas sugeridas devem vir das categorias do FAQ.',
    screens: ['assistente'],
  },
  {
    id: 'n-assistente-fora', title: 'Pergunta fora do FAQ',
    text: 'FLU005, RGN002, CTA002: sem pergunta/resposta compatível, devolver a mensagem padrão de não-atendimento sem consulta externa (economiza tokens). O texto da mensagem padrão e as sugestões abaixo dela são fictícios; confirmar com o cliente.',
    screens: ['assistente-fora'],
  },
  {
    id: 'n-assistente-tempo', title: 'Tempo de resposta e erro',
    text: 'CTA001: resposta em até 10 s; o estado "respondendo" cobre essa espera. Passou do limite ou falhou a chamada ao provedor de IA: mostrar o estado de erro com "Tentar de novo" (reenvia a mesma pergunta). O provedor (OpenAI ou Anthropic) e a chave são do cliente (RGN004); custo por consulta é tema de precificação do cliente (RGN005).',
    screens: ['assistente-digitando', 'assistente-erro'],
  },
  {
    id: 'n-assistente-simulacao', title: 'Respostas da demonstração',
    text: 'As respostas no Storybook são fictícias, escolhidas por palavra-chave em src/stories/oltplan/modulos/conta/mock.ts. Histórico da conversa: a spec não diz se é guardado entre sessões; a tela assume que sim (estado "Conversa"). Confirmar. Limite de 500 caracteres por pergunta é sugestão de UX.',
    screens: ['assistente', 'assistente-conversa'],
  },
  {
    id: 'n-assistente-perfil', title: 'Assistente para o empregador doméstico (PROPOSTA)',
    text: 'A spec (RF1201) fala do assistente só para o MEI. Aqui ele também aparece no menu de quem é só empregador doméstico, com dicas e respostas próprias (salário e 13º, férias, guia DAE e atraso, eSocial e fechamento da folha). Quem tem os dois perfis vê dicas mistas (uma de cada assunto) e o histórico do MEI. As respostas são fictícias e as regras citadas (vencimento da DAE no dia 7, férias de 30 dias com 1/3, divisão em até dois períodos) precisam ser validadas pela contabilidade; no produto as respostas vêm do FAQ do Admin. A home do empregador ainda não tem o campo do Assistente. Confirmar com a cliente se o empregador entra no escopo.',
    screens: ['assistente-empregador'],
  },
  {
    id: 'n-perfil-email', title: 'E-mail editável com revalidação',
    text: 'RF1301: nome e e-mail obrigatórios e editáveis; endereço opcional (AddressFields, CEP via ViaCEP). Alterar o e-mail "pode requerer revalidação": a tela já avisa e, ao salvar com e-mail novo, o backend envia link de confirmação. Definir se o e-mail antigo continua valendo até confirmar.',
    screens: ['perfil', 'perfil-erros'],
  },
  {
    id: 'n-perfil-foto', title: 'Foto de perfil: a definir',
    text: 'Sugestão de reunião de 08/12; a spec marca como "a definir". Não há campo de foto. Se entrar em escopo, usar ImageUpload e Avatar.',
    screens: ['perfil'],
  },
  {
    id: 'n-perfil-links', title: 'Onde ficam senha, assinatura e termos',
    text: 'Meu perfil tem só os dados pessoais, o endereço e as ações de sair e excluir conta. Alterar senha, Assinatura e Termos e privacidade são telas próprias: no celular, pelo menu Mais (grupo Minha conta); no desktop, pelos itens de Minha conta no menu lateral (Alterar senha tem o mesmo conteúdo nos dois).',
    screens: ['perfil'],
  },
  {
    id: 'n-perfil-trabalho', title: 'Local de trabalho (só empregador)',
    text: 'Quem tem perfil de empregador doméstico vê, em Minha conta, a seção "Onde o trabalho é realizado": opção "É o mesmo endereço onde eu moro" ou endereço próprio (CEP e número obrigatórios). É o mesmo dado pedido em Completar cadastro. Para MEI a seção não aparece.',
    screens: ['perfil-empregador'],
  },
  {
    id: 'n-sair', title: 'Sair (logout)',
    text: 'RF1304: encerra a sessão e leva ao login. Fica fora de Minha conta: no desktop é o item Sair, centralizado, no fim do menu lateral (abaixo do tema escuro); no celular é um link centralizado no fim de Mais, acima do tema escuro. A tela Mais existe só na versão celular; no desktop tudo o que ela reúne está no menu lateral. Sem confirmação; no produto, chamar o logout e redirecionar para o login.',
    screens: ['perfil'],
  },
  {
    id: 'n-senha', title: 'Alterar senha',
    text: 'RF1302: senha atual, nova e confirmação. A complexidade mínima está "a definir pelo time": usamos a política provisória de cadastroUtil.regrasSenha (8 caracteres, maiúscula, minúscula e número). A validação da senha atual e da nova é do backend. Sugestão: encerrar as outras sessões após a troca (não consta na spec).',
    screens: ['perfil-senha', 'senha-erros', 'senha-erro-salvar', 'senha-sucesso'],
  },
  {
    id: 'n-termos', title: 'Termos e privacidade',
    text: 'RF1303: página estática (texto inteiro direto na tela, sem accordion; só abas Termos de uso / Política de privacidade) com o conteúdo legal fornecido pelo cliente e cadastrado no Painel Admin. Os textos e a data "Atualizado em" são fictícios. Previsão de erro/carregando porque o conteúdo vem do Admin. Sem tela de aceite periódico (não consta na spec).',
    screens: ['termos', 'termos-privacidade', 'termos-carregando', 'termos-erro'],
  },
  {
    id: 'n-exclusao', title: 'Excluir conta (LGPD)',
    text: 'RF1305 / RGN001, RGN002, RNF002: exclui a conta anonimizando os dados pessoais; dados transacionais podem ficar anonimizados por 5 anos. É diferente de cancelar a assinatura (o diálogo explica e leva a Assinatura). Confirmação digitando EXCLUIR; a spec também admite pedir a senha, decidir qual usar. Falta definir: o que acontece com assinatura ativa (cancelar junto?), cobrança pendente e certificado digital enviado (apagar).',
    screens: ['conta-excluir', 'conta-excluindo', 'conta-excluir-erro', 'conta-excluida'],
  },
  {
    id: 'n-dados-pessoais-documento', title: 'Dados pessoais: CPF, profissão e estado civil',
    text: 'Dados pedidos para vincular a pessoa ao eSocial e às demais responsabilidades da conta (o "i" ao lado de "Dados pessoais" explica isso ao cliente). CPF, profissão e estado civil são obrigatórios. O RG (com órgão emissor, UF e data de emissão) foi retirado do cadastro porque o eSocial não exige mais. Consulta por CPF: a base oficial da Receita não traz profissão nem estado civil (no máximo nome e data de nascimento, por API paga). Definir com o time se vale preencher nome e nascimento pelo CPF.',
    screens: ['perfil'],
  },
  {
    id: 'n-perfis-cadastro', title: 'Perfis de cadastro: alterar meus perfis',
    text: 'Em Minha conta, a seção "Perfis de cadastro" lista os perfis ativos (MEI e/ou empregador doméstico) e o botão "Alterar meus perfis" abre as três escolhas: somente MEI, somente empregador doméstico, MEI e empregador. Nunca fica sem perfil. O subtítulo de "Dados pessoais" acompanha os perfis ativos.\n\nADICIONAR: se o plano atual NÃO atende o perfil novo, segue para o fluxo de mudança de plano que já existe (Assinatura › Mudar de plano, com cálculo proporcional e confirmação de pagamento), só com os planos que atendem os perfis escolhidos. O perfil só é adicionado depois do pagamento confirmado; se o pagamento falhar, perfis e plano ficam como estavam. Se o plano já atende, só confirma.\n\nREMOVER: não há downgrade automático. Um aviso explica que as funções do perfil deixam de estar disponíveis e leva a Minha assinatura para ajustar o plano. Menu, módulos e permissões passam a seguir só os perfis ativos.\n\nDADOS: remover um perfil NÃO apaga dados da empresa, colaboradores, folhas, guias nem documentos. Não duplicar o cadastro pessoal quando há os dois perfis.\n\nPENDENTE DE DEFINIÇÃO (não presumido): (1) quais perfis cada plano atende — o protótipo usa Essencial = empregador, MEI = MEI, MEI Completo = os dois, com planos fictícios; (2) troca de perfil (ex.: de MEI para empregador) quando o plano novo é mais barato: o protótipo só aplica a troca se o plano mudar na hora, e na virada do ciclo (downgrade agendado) os perfis só mudam nessa data; (3) se, depois de remover, as telas do perfil continuam em modo só leitura para consultar histórico (hoje: ficam fora do menu, dados preservados); (4) obrigações pendentes (guia em aberto, folha não encerrada, nota a emitir): bloquear, avisar ou só avisar; (5) o que acontece com os colaboradores ativos e o CNPJ ao remover o perfil.',
    screens: ['perfil', 'perfil-alterar-adicionar', 'perfil-alterar-remover'],
  },
  {
    id: 'n-push', title: 'Notificações push (RNF006)',
    text: 'Não há tela de notificações: as notificações push (vencimento de parcela de débito, aviso de bloqueio por inadimplência, e no futuro vencimento de certificado) são do sistema operacional. Falta decidir se haverá central de notificações dentro do app e tela de preferências; não consta na spec. Pedido de permissão de push: só no momento em que fizer sentido.',
    screens: ['perfil'],
  },
];
