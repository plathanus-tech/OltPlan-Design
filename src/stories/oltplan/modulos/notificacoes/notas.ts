export const notas = [
  {
    id: 'n-notif-certificado', title: 'Vencimento do certificado digital (30 dias)',
    text: 'Notificação XX (30 dias) do vencimento do certificado para o empreendedor. Aparece na central e como push (RNF006 marca o vencimento do certificado como backlog). A data e o texto do exemplo são fictícios; ao tocar, abre Certificado digital para renovar. Só para quem tem perfil MEI.',
    screens: ['notificacoes'],
  },
  {
    id: 'n-notif-escopo', title: 'Central de notificações não consta na especificação',
    text: 'A spec só prevê notificações push (RNF006: vencimento de parcela de débito, aviso de prazo e bloqueio por inadimplência; vencimento de certificado é backlog). Avisos de limite do MEI, de orçamento aprovado ou recusado e de nota emitida ou rejeitada são PROPOSTA de UX, para cumprir a promessa "avisos de orçamentos, notas e limite" do site; as faixas do limite (70%, 90% e ao ultrapassar) precisam ser confirmadas com a contadora. A central dentro do app (esta tela, aberta pelo sino do cabeçalho) é proposta de UX: confirmar com o cliente. Os tipos de aviso de orçamento, nota e limite do MEI também são proposta.',
    screens: ['notificacoes'],
  },
  {
    id: 'n-notif-dados', title: 'Dados e regras',
    text: 'Textos e datas são fictícios. Cada notificação guarda o destino (tela do assunto); ao tocar, marca como lida e abre a tela. "Marcar todas como lidas" age só no que está carregado. Falta definir por quanto tempo o histórico é guardado e se o usuário pode escolher quais avisos receber.',
    screens: ['notificacoes', 'notif-lidas'],
  },
  {
    id: 'n-notif-badge', title: 'Contador do sino',
    text: 'O sino do cabeçalho mostra "2 novas" no rótulo de acessibilidade, valor fixo na simulação. No produto, vem da contagem de não lidas. Falta decidir se o contador aparece visualmente (ponto/número) no ícone.',
    screens: ['notificacoes'],
  },
];
