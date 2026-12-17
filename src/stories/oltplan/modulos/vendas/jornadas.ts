/** Jornada do módulo Vendas (perfil MEI) para o Navegador de Protótipo. Objetos puros: não importa de `src/prototype`. */
const S = 'oltplan-cliente-vendas--';
const v = (id: string, label: string, slug: string) => ({ id, label, storyId: `${S}${slug}` });

export const jornadas = [
  {
    id: 'cliente-vendas',
    audience: 'cliente',
    label: 'Cliente · Vendas',
    items: [
      {
        id: 'orcamentos', label: 'Listar orçamentos', storyId: `${S}orcamentos`,
        variants: [
          v('orcamentos-vazio', 'Lista vazia', 'orcamentos-vazio'),
          v('orcamentos-sem-resultados', 'Sem resultados nos filtros', 'orcamentos-sem-resultados'),
          v('orcamentos-carregando', 'Carregando', 'orcamentos-carregando'),
          v('orcamentos-erro', 'Erro ao carregar', 'orcamentos-erro'),
        ],
      },
      {
        id: 'orcamento-novo', label: 'Criar orçamento', storyId: `${S}orcamento-novo-cliente`,
        variants: [
          v('orcamento-novo-cliente-erro', '1. Cliente com erro', 'orcamento-novo-cliente-erro'),
          v('orcamento-novo-cliente-rapido', 'Cadastrar cliente na hora', 'orcamento-novo-cliente-rapido'),
          v('orcamento-novo-servicos', '2. Serviços', 'orcamento-novo-servicos'),
          v('orcamento-novo-servicos-erros', '2. Serviços com erros', 'orcamento-novo-servicos-erros'),
          v('orcamento-novo-sem-servicos', '2. Sem serviços no catálogo', 'orcamento-novo-sem-servicos'),
          v('orcamento-novo-envio', '3. Envio', 'orcamento-novo-envio'),
          v('orcamento-novo-envio-erros', '3. Envio com erros', 'orcamento-novo-envio-erros'),
          v('orcamento-novo-erro-salvar', 'Erro ao salvar', 'orcamento-novo-erro-salvar'),
        ],
      },
      {
        id: 'orcamento-detalhe', label: 'Detalhe do orçamento', storyId: `${S}orcamento-detalhe-aguardando`,
        variants: [
          v('orcamento-detalhe-aprovado', 'Aprovado com nota fiscal', 'orcamento-detalhe-aprovado'),
          v('orcamento-detalhe-recusado', 'Recusado', 'orcamento-detalhe-recusado'),
          v('orcamento-detalhe-expirado', 'Expirado', 'orcamento-detalhe-expirado'),
          v('orcamento-detalhe-rascunho', 'Rascunho', 'orcamento-detalhe-rascunho'),
          v('orcamento-detalhe-carregando', 'Carregando', 'orcamento-detalhe-carregando'),
          v('orcamento-detalhe-erro', 'Erro ao carregar', 'orcamento-detalhe-erro'),
        ],
      },
      {
        id: 'clientes', label: 'Listar e pesquisar clientes', storyId: `${S}clientes`,
        variants: [
          v('clientes-vazio', 'Lista vazia', 'clientes-vazio'),
          v('clientes-sem-resultados', 'Sem resultados na busca', 'clientes-sem-resultados'),
          v('clientes-carregando', 'Carregando', 'clientes-carregando'),
          v('clientes-erro', 'Erro ao carregar', 'clientes-erro'),
        ],
      },
      {
        id: 'cliente-novo', label: 'Cadastrar cliente', storyId: `${S}cliente-novo`,
        variants: [
          v('cliente-novo-cnpj', 'CNPJ preenche sozinho', 'cliente-novo-cnpj'),
          v('cliente-novo-manual', 'Consulta falhou (manual)', 'cliente-novo-manual'),
          v('cliente-novo-pf', 'Pessoa física', 'cliente-novo-pf'),
          v('cliente-novo-erros', 'Com erros', 'cliente-novo-erros'),
          v('cliente-novo-erro-salvar', 'Erro ao salvar', 'cliente-novo-erro-salvar'),
        ],
      },
      {
        id: 'cliente-editar', label: 'Editar cliente', storyId: `${S}cliente-editar`,
        variants: [v('cliente-editar-carregando', 'Carregando', 'cliente-editar-carregando')],
      },
    ],
  },
  {
    id: 'cliente-orcamento-publico',
    audience: 'cliente',
    label: 'Cliente · Orçamento público (link enviado ao cliente final)',
    items: [
      {
        id: 'orcamento-publico', label: 'Página pública do orçamento', storyId: `${S}publico-aguardando`,
        variants: [
          v('publico-aprovado', 'Aprovado', 'publico-aprovado'),
          v('publico-sem-logo', 'Empresa sem logotipo', 'publico-sem-logo'),
          v('publico-recusado', 'Recusado', 'publico-recusado'),
          v('publico-expirado', 'Expirado', 'publico-expirado'),
          v('publico-carregando', 'Carregando', 'publico-carregando'),
          v('publico-erro-resposta', 'Erro ao responder', 'publico-erro-resposta'),
        ],
      },
      { id: 'publico-link-invalido', label: 'Link não disponível', storyId: `${S}publico-link-invalido` },
    ],
  },
];
