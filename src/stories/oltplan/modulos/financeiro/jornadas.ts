const P = 'oltplan-cliente-financeiro--';

export const jornadas = [
  {
    id: 'cliente-financeiro-notas',
    audience: 'cliente',
    label: 'Cliente · Notas fiscais',
    items: [
      {
        id: 'notas-lista', label: 'Consultar NFS-e emitidas', storyId: `${P}notas-lista`,
        variants: [
          { id: 'notas-vazia', label: 'Vazia', storyId: `${P}notas-vazia` },
          { id: 'notas-carregando', label: 'Carregando', storyId: `${P}notas-carregando` },
          { id: 'notas-sem-resultado', label: 'Sem resultado', storyId: `${P}notas-sem-resultado` },
          { id: 'notas-erro', label: 'Erro ao carregar', storyId: `${P}notas-erro` },
        ],
      },
      {
        id: 'nota-nova', label: 'Emitir NFS-e', storyId: `${P}nota-nova-padrao`,
        variants: [
          { id: 'nota-nova-cadastro-pendente', label: 'Cadastro pendente (Dados do MEI)', storyId: `${P}nota-nova-cadastro-pendente` },
          { id: 'nota-nova-servico', label: '2. Serviço', storyId: `${P}nota-nova-servico` },
          { id: 'nota-nova-fiscal', label: '3. Fiscal (emissão simples)', storyId: `${P}nota-nova-fiscal` },
          { id: 'nota-nova-revisao', label: '4. Revisão', storyId: `${P}nota-nova-revisao` },
          { id: 'nota-nova-completa-revisao', label: '4. Revisão (emissão completa)', storyId: `${P}nota-nova-completa-revisao` },
          { id: 'nota-nova-erros', label: 'Com erros', storyId: `${P}nota-nova-erros` },
          { id: 'nota-nova-completa', label: 'Emissão completa', storyId: `${P}nota-nova-completa` },
          { id: 'nota-nova-completa-obra', label: 'Completa com obra', storyId: `${P}nota-nova-completa-obra` },
          { id: 'nota-nova-completa-fora', label: 'Completa em outra cidade', storyId: `${P}nota-nova-completa-fora` },
          { id: 'nota-nova-completa-erros', label: 'Completa com erros', storyId: `${P}nota-nova-completa-erros` },
          { id: 'nota-nova-orcamento', label: 'Do orçamento aprovado', storyId: `${P}nota-nova-orcamento` },
          { id: 'nota-nova-emitindo', label: 'Emitindo', storyId: `${P}nota-nova-emitindo` },
          { id: 'nota-nova-sucesso', label: 'Autorizada', storyId: `${P}nota-nova-sucesso` },
          { id: 'nota-nova-erro', label: 'Erro de emissão', storyId: `${P}nota-nova-erro` },
          { id: 'nota-nova-bloqueio', label: 'Sem certificado digital', storyId: `${P}nota-nova-bloqueio` },
        ],
      },
      {
        id: 'nota-detalhe', label: 'Detalhe da NFS-e', storyId: `${P}nota-detalhe-padrao`,
        variants: [
          { id: 'nota-detalhe-cancelar', label: 'Confirmar cancelamento', storyId: `${P}nota-detalhe-cancelar` },
          { id: 'nota-detalhe-sem-api', label: 'Município não permite cancelar', storyId: `${P}nota-detalhe-sem-api` },
          { id: 'nota-detalhe-varios-servicos', label: 'Com vários serviços', storyId: `${P}nota-detalhe-varios-servicos` },
          { id: 'nota-detalhe-cancelada', label: 'Cancelada', storyId: `${P}nota-detalhe-cancelada` },
          { id: 'nota-detalhe-processando', label: 'Em processamento', storyId: `${P}nota-detalhe-processando` },
          { id: 'nota-detalhe-rejeitada', label: 'Rejeitada', storyId: `${P}nota-detalhe-rejeitada` },
          { id: 'nota-nova-corrigir', label: 'Corrigir nota rejeitada (página única preenchida)', storyId: `${P}nota-nova-corrigir` },
          { id: 'nota-detalhe-carregando', label: 'Carregando', storyId: `${P}nota-detalhe-carregando` },
        ],
      },
    ],
  },
  {
    id: 'cliente-financeiro-dctfweb',
    audience: 'cliente',
    label: 'Cliente · Fiscal · DCTFWeb',
    items: [
      {
        id: 'dctfweb', label: 'Consultar declarações', storyId: `${P}dctfweb-lista`,
        variants: [
          { id: 'dctfweb-carregando', label: 'Carregando', storyId: `${P}dctfweb-carregando` },
          { id: 'dctfweb-vazia', label: 'Nenhuma declaração disponível', storyId: `${P}dctfweb-vazia` },
          { id: 'dctfweb-erro', label: 'Falha ao consultar a Receita Federal', storyId: `${P}dctfweb-erro` },
          { id: 'dctfweb-sem-autorizacao', label: 'Autorização insuficiente (acessar a Receita Federal)', storyId: `${P}dctfweb-sem-autorizacao` },
        ],
      },
      {
        id: 'dctfweb-detalhe', label: 'Detalhe da declaração', storyId: `${P}dctfweb-detalhe-ativa`,
        variants: [
          { id: 'dctfweb-det-aguardando', label: 'Aguardando processamento', storyId: `${P}dctfweb-detalhe-aguardando` },
          { id: 'dctfweb-det-retificada', label: 'Retificada', storyId: `${P}dctfweb-detalhe-retificada` },
          { id: 'dctfweb-det-carregando', label: 'Carregando', storyId: `${P}dctfweb-detalhe-carregando` },
          { id: 'dctfweb-det-erro', label: 'Falha na consulta', storyId: `${P}dctfweb-detalhe-erro` },
        ],
      },
    ],
  },
  {
    id: 'cliente-financeiro-faturamento',
    audience: 'cliente',
    label: 'Cliente · Faturamento e limite',
    items: [
      {
        id: 'faturamento', label: 'Listar receitas e indicadores', storyId: `${P}faturamento-padrao`,
        variants: [
          { id: 'faturamento-baixo', label: 'Abaixo de 70%', storyId: `${P}faturamento-baixo` },
          { id: 'faturamento-critico', label: 'Acima de 90%', storyId: `${P}faturamento-critico` },
          { id: 'faturamento-acima100', label: 'Acima de 100% (até 120%)', storyId: `${P}faturamento-acima-100` },
          { id: 'faturamento-acima120', label: 'Acima de 120%', storyId: `${P}faturamento-acima-120` },
          { id: 'faturamento-vazio', label: 'Vazio', storyId: `${P}faturamento-vazio` },
          { id: 'faturamento-carregando', label: 'Carregando', storyId: `${P}faturamento-carregando` },
          { id: 'faturamento-erro', label: 'Erro', storyId: `${P}faturamento-erro` },
        ],
      },
    ],
  },
  {
    id: 'cliente-financeiro-debitos',
    audience: 'cliente',
    label: 'Cliente · Débitos',
    items: [
      {
        id: 'debitos', label: 'Consultar débitos', storyId: `${P}debitos-sem`,
        variants: [
          { id: 'debitos-consultando', label: 'Consultando', storyId: `${P}debitos-consultando` },
          { id: 'debitos-receita', label: 'Débito na Receita Federal', storyId: `${P}debitos-receita` },
          { id: 'debitos-pgfn', label: 'Débito na PGFN', storyId: `${P}debitos-pgfn` },
          { id: 'debitos-ambos', label: 'Débito nos dois órgãos', storyId: `${P}debitos-ambos` },
          { id: 'debitos-erro', label: 'Erro na consulta', storyId: `${P}debitos-erro` },
          { id: 'debitos-empregador', label: 'Empregador (CPF)', storyId: `${P}debitos-empregador` },
        ],
      },
    ],
  },
];
