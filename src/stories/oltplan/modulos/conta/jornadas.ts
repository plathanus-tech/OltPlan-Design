const S = (s: string) => `oltplan-cliente-conta--${s}`;
/** Telas de Serviços vivem nas stories de Vendas. */
const V = (s: string) => `oltplan-cliente-vendas--${s}`;

export const jornadas = [
  {
    id: 'cliente-conta',
    audience: 'cliente',
    label: 'Cliente · Conta e assistente',
    items: [
      {
        id: 'assistente', label: 'Assistente de dúvidas', storyId: S('assistente-boas-vindas'),
        variants: [
          { id: 'assistente-conversa', label: 'Conversa', storyId: S('assistente-conversa') },
          { id: 'assistente-historico', label: 'Histórico', storyId: S('assistente-historico') },
          { id: 'assistente-digitando', label: 'Respondendo', storyId: S('assistente-digitando') },
          { id: 'assistente-fora', label: 'Fora do assunto', storyId: S('assistente-fora') },
          { id: 'assistente-erro', label: 'Erro', storyId: S('assistente-erro') },
          { id: 'assistente-carregando', label: 'Carregando', storyId: S('assistente-carregando') },
          { id: 'assistente-empregador', label: 'Empregador doméstico', storyId: S('assistente-empregador') },
        ],
      },
      {
        id: 'perfil', label: 'Ver e editar perfil', storyId: S('perfil-padrao'),
        variants: [
          { id: 'perfil-empregador', label: 'Empregador · local de trabalho', storyId: S('perfil-empregador') },
          { id: 'perfil-alterar-adicionar', label: 'Alterar perfis · adicionar (upgrade)', storyId: S('perfil-alterar-adicionar') },
          { id: 'perfil-alterar-remover', label: 'Alterar perfis · remover', storyId: S('perfil-alterar-remover') },
          { id: 'perfil-carregando', label: 'Carregando', storyId: S('perfil-carregando') },
          { id: 'perfil-erros', label: 'Com erros', storyId: S('perfil-com-erros') },
          { id: 'perfil-salvo', label: 'Salvo', storyId: S('perfil-salvo') },
          { id: 'perfil-erro-salvar', label: 'Erro ao salvar', storyId: S('perfil-erro-ao-salvar') },
        ],
      },
      {
        id: 'perfil-senha', label: 'Alterar senha', storyId: S('senha-padrao'),
        variants: [
          { id: 'senha-erros', label: 'Com erros', storyId: S('senha-com-erros') },
          { id: 'senha-erro-salvar', label: 'Erro ao salvar', storyId: S('senha-erro-ao-salvar') },
          { id: 'senha-sucesso', label: 'Sucesso', storyId: S('senha-sucesso') },
        ],
      },
      {
        id: 'termos', label: 'Termos de Uso e Política de Privacidade', storyId: S('termos-padrao'),
        variants: [
          { id: 'termos-privacidade', label: 'Política de privacidade', storyId: S('termos-privacidade') },
          { id: 'termos-carregando', label: 'Carregando', storyId: S('termos-carregando') },
          { id: 'termos-erro', label: 'Erro', storyId: S('termos-erro') },
        ],
      },
      {
        id: 'servicos', label: 'Listar, pesquisar e editar serviços', storyId: V('servicos'),
        variants: [
          { id: 'servicos-vazio', label: 'Lista vazia', storyId: V('servicos-vazio') },
          { id: 'servicos-sem-resultados', label: 'Sem resultados na busca', storyId: V('servicos-sem-resultados') },
          { id: 'servicos-carregando', label: 'Carregando', storyId: V('servicos-carregando') },
          { id: 'servicos-erro', label: 'Erro ao carregar', storyId: V('servicos-erro') },
        ],
      },
      {
        id: 'servico-novo', label: 'Cadastrar serviço', storyId: V('servico-novo'),
        variants: [
          { id: 'servico-novo-erros', label: 'Com erros', storyId: V('servico-novo-erros') },
          { id: 'servico-novo-erro-salvar', label: 'Erro ao salvar', storyId: V('servico-novo-erro-salvar') },
        ],
      },
      {
        id: 'servico-editar', label: 'Editar serviço', storyId: V('servico-editar'),
        variants: [{ id: 'servico-editar-carregando', label: 'Carregando', storyId: V('servico-editar-carregando') }],
      },
      {
        id: 'conta-excluir', label: 'Excluir conta (LGPD)', storyId: S('conta-excluir'),
        variants: [
          { id: 'conta-excluindo', label: 'Excluindo', storyId: S('conta-excluindo') },
          { id: 'conta-excluir-erro', label: 'Erro', storyId: S('conta-excluir-erro') },
          { id: 'conta-excluida', label: 'Concluída', storyId: S('conta-excluida') },
        ],
      },
    ],
  },
];
