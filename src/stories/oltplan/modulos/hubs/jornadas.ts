const S = (s: string) => `oltplan-cliente-navegacao--${s}`;

export const jornadas = [
  {
    id: 'cliente-navegacao',
    audience: 'cliente',
    label: 'Cliente · Navegação do app (celular)',
    items: [
      { id: 'pessoal', label: 'Equipe (tela de entrada)', storyId: S('pessoal') },
      { id: 'mais', label: 'Mais (diretório)', storyId: S('mais'), variants: [{ id: 'mais-empregador', label: 'Só empregador', storyId: S('mais-empregador') }] },
    ],
  },
];
