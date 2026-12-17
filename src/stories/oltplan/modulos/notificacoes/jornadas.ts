const S = (s: string) => `oltplan-cliente-notificacoes--${s}`;

export const jornadas = [
  {
    id: 'cliente-notificacoes',
    audience: 'cliente',
    label: 'Cliente · Notificações',
    items: [
      {
        id: 'notificacoes', label: 'Notificações', storyId: S('lista'),
        variants: [
          { id: 'notif-lidas', label: 'Tudo lido', storyId: S('todas-lidas') },
          { id: 'notif-vazio', label: 'Vazio', storyId: S('vazio') },
          { id: 'notif-carregando', label: 'Carregando', storyId: S('carregando') },
          { id: 'notif-erro', label: 'Erro ao carregar', storyId: S('erro') },
          { id: 'notif-empregador', label: 'Só empregador', storyId: S('empregador') },
        ],
      },
    ],
  },
];
