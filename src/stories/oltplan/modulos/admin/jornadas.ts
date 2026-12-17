/** Jornadas do Painel Admin para o Navegador de Protótipo (objetos puros, sem imports). */
export const jornadas = [
  {
    id: 'admin-acesso',
    audience: 'admin',
    label: 'Admin · Acesso',
    items: [
      {
        id: 'admin-login',
        label: 'Entrar',
        storyId: 'oltplan-admin--acesso-login',
        variants: [
          {
            id: 'v-acesso-login-erro',
            label: 'Credenciais incorretas',
            storyId: 'oltplan-admin--acesso-login-erro'
          }
        ]
      },
      {
        id: 'admin-recuperar',
        label: 'Recuperar senha',
        storyId: 'oltplan-admin--acesso-recuperar',
        variants: [
          {
            id: 'v-acesso-codigo',
            label: 'Código de verificação',
            storyId: 'oltplan-admin--acesso-codigo'
          },
          {
            id: 'v-acesso-nova-senha',
            label: 'Nova senha',
            storyId: 'oltplan-admin--acesso-nova-senha'
          }
        ]
      },
      {
        id: 'admin-senha',
        label: 'Alterar minha senha',
        storyId: 'oltplan-admin--senha-padrao',
        variants: [
          {
            id: 'v-senha-erros',
            label: 'Senha · com erros',
            storyId: 'oltplan-admin--senha-erros'
          },
          {
            id: 'v-senha-atual-incorreta',
            label: 'Senha · atual incorreta',
            storyId: 'oltplan-admin--senha-atual-incorreta'
          },
          {
            id: 'v-senha-erro-salvar',
            label: 'Senha · erro ao salvar',
            storyId: 'oltplan-admin--senha-erro-salvar'
          },
          {
            id: 'v-senha-sucesso',
            label: 'Senha · alterada',
            storyId: 'oltplan-admin--senha-sucesso'
          }
        ]
      }
    ]
  },
  {
    id: 'admin-dashboard-clientes',
    audience: 'admin',
    label: 'Admin · Dashboard e clientes',
    items: [
      {
        id: 'admin-dashboard',
        label: 'Dashboard (indicadores)',
        storyId: 'oltplan-admin--painel-padrao',
        variants: [
          {
            id: 'v-painel-carregando',
            label: 'Dashboard · carregando',
            storyId: 'oltplan-admin--painel-carregando'
          },
          {
            id: 'v-painel-erro',
            label: 'Dashboard · erro',
            storyId: 'oltplan-admin--painel-erro'
          }
        ]
      },
      {
        id: 'admin-clientes',
        label: 'Listar e pesquisar clientes',
        storyId: 'oltplan-admin--clientes-lista',
        variants: [
          {
            id: 'v-clientes-vazia',
            label: 'Clientes · vazia',
            storyId: 'oltplan-admin--clientes-vazia'
          },
          {
            id: 'v-clientes-sem-resultados',
            label: 'Clientes · sem resultados',
            storyId: 'oltplan-admin--clientes-sem-resultados'
          },
          {
            id: 'v-clientes-carregando',
            label: 'Clientes · carregando',
            storyId: 'oltplan-admin--clientes-carregando'
          },
          {
            id: 'v-clientes-erro',
            label: 'Clientes · erro',
            storyId: 'oltplan-admin--clientes-erro'
          }
        ]
      },
      {
        id: 'admin-cliente-detalhe',
        label: 'Detalhe do cliente',
        storyId: 'oltplan-admin--cliente-detalhe-padrao',
        variants: [
          {
            id: 'v-cliente-assinatura-aba',
            label: 'Cliente · assinatura e pagamentos',
            storyId: 'oltplan-admin--cliente-assinatura-aba'
          },
          {
            id: 'v-cliente-sem-assinatura',
            label: 'Cliente · sem assinatura',
            storyId: 'oltplan-admin--cliente-sem-assinatura'
          },
          {
            id: 'v-cliente-detalhe-carregando',
            label: 'Cliente · carregando',
            storyId: 'oltplan-admin--cliente-detalhe-carregando'
          },
          {
            id: 'v-cliente-detalhe-erro',
            label: 'Cliente · erro',
            storyId: 'oltplan-admin--cliente-detalhe-erro'
          }
        ]
      }
    ]
  },
  {
    id: 'admin-planos-assinaturas',
    audience: 'admin',
    label: 'Admin · Planos e assinaturas',
    items: [
      {
        id: 'admin-planos',
        label: 'Listar planos (ativar e inativar)',
        storyId: 'oltplan-admin--planos-lista',
        variants: [
          {
            id: 'v-planos-vazia',
            label: 'Planos · vazia',
            storyId: 'oltplan-admin--planos-vazia'
          },
          {
            id: 'v-planos-carregando',
            label: 'Planos · carregando',
            storyId: 'oltplan-admin--planos-carregando'
          },
          {
            id: 'v-planos-erro',
            label: 'Planos · erro',
            storyId: 'oltplan-admin--planos-erro'
          }
        ]
      },
      {
        id: 'admin-plano-editar',
        label: 'Editar plano',
        storyId: 'oltplan-admin--plano-editar',
        variants: [
          { id: 'v-plano-editar-erros', label: 'Plano · editar com erros', storyId: 'oltplan-admin--plano-editar-erros' },
          { id: 'v-plano-editar-erro-salvar', label: 'Plano · erro ao salvar', storyId: 'oltplan-admin--plano-editar-erro-salvar' },
          { id: 'v-plano-editar-carregando', label: 'Plano · carregando', storyId: 'oltplan-admin--plano-editar-carregando' }
        ]
      },
      {
        id: 'admin-assinaturas',
        label: 'Histórico de cobranças',
        storyId: 'oltplan-admin--assinaturas-lista',
        variants: [
          {
            id: 'v-assinaturas-pendentes',
            label: 'Assinaturas · pagamento pendente',
            storyId: 'oltplan-admin--assinaturas-pendentes'
          },
          {
            id: 'v-assinaturas-falhas',
            label: 'Assinaturas · pagamento falhou',
            storyId: 'oltplan-admin--assinaturas-falhas'
          },
          {
            id: 'v-assinaturas-estornadas',
            label: 'Assinaturas · estornos',
            storyId: 'oltplan-admin--assinaturas-estornadas'
          },
          {
            id: 'v-assinaturas-cobranca-detalhe',
            label: 'Assinaturas · detalhe da cobrança',
            storyId: 'oltplan-admin--assinaturas-cobranca-detalhe'
          },
          {
            id: 'v-assinaturas-cobranca-estorno',
            label: 'Assinaturas · detalhe de cobrança estornada',
            storyId: 'oltplan-admin--assinaturas-cobranca-estorno'
          },
          {
            id: 'v-assinaturas-vazia',
            label: 'Assinaturas · vazia',
            storyId: 'oltplan-admin--assinaturas-vazia'
          },
          {
            id: 'v-assinaturas-sem-resultados',
            label: 'Assinaturas · sem resultados',
            storyId: 'oltplan-admin--assinaturas-sem-resultados'
          },
          {
            id: 'v-assinaturas-carregando',
            label: 'Assinaturas · carregando',
            storyId: 'oltplan-admin--assinaturas-carregando'
          },
          {
            id: 'v-assinaturas-erro',
            label: 'Assinaturas · erro',
            storyId: 'oltplan-admin--assinaturas-erro'
          }
        ]
      },
      {
        id: 'admin-assinatura-detalhe',
        label: 'Detalhe da assinatura e cobranças',
        storyId: 'oltplan-admin--assinatura-detalhe-padrao',
        variants: [
          {
            id: 'v-assinatura-detalhe-cancelada',
            label: 'Assinatura · cancelada',
            storyId: 'oltplan-admin--assinatura-detalhe-cancelada'
          },
          {
            id: 'v-assinatura-gateway-erro',
            label: 'Assinatura · erro no gateway',
            storyId: 'oltplan-admin--assinatura-gateway-erro'
          },
          {
            id: 'v-assinatura-detalhe-carregando',
            label: 'Assinatura · carregando',
            storyId: 'oltplan-admin--assinatura-detalhe-carregando'
          },
          {
            id: 'v-assinatura-detalhe-erro',
            label: 'Assinatura · erro',
            storyId: 'oltplan-admin--assinatura-detalhe-erro'
          }
        ]
      }
    ]
  },
  {
    id: 'admin-certificado-grupo',
    audience: 'admin',
    label: 'Admin · Certificado digital',
    items: [
      {
        id: 'admin-certificado',
        label: 'Parceiros de certificado',
        storyId: 'oltplan-admin--certificado-parceiros',
        variants: [
          {
            id: 'v-certificado-vazio',
            label: 'Certificado · sem parceiros',
            storyId: 'oltplan-admin--certificado-vazio'
          },
          {
            id: 'v-certificado-acessos',
            label: 'Certificado · acessos pelos links',
            storyId: 'oltplan-admin--certificado-acessos'
          },
          {
            id: 'v-certificado-acessos-sem-resultados',
            label: 'Certificado · acessos sem resultados',
            storyId: 'oltplan-admin--certificado-acessos-sem-resultados'
          },
          {
            id: 'v-certificado-carregando',
            label: 'Certificado · carregando',
            storyId: 'oltplan-admin--certificado-carregando'
          },
          {
            id: 'v-certificado-erro',
            label: 'Certificado · erro',
            storyId: 'oltplan-admin--certificado-erro'
          }
        ]
      },
      {
        id: 'admin-parceiro-detalhe',
        label: 'Detalhe do parceiro (acessos)',
        storyId: 'oltplan-admin--parceiro-detalhe-padrao',
        variants: [
          { id: 'v-parceiro-todos-acessos', label: 'Parceiro · todos os acessos', storyId: 'oltplan-admin--parceiro-todos-acessos' },
          { id: 'v-parceiro-acessos-sem-resultados', label: 'Parceiro · acessos sem resultados', storyId: 'oltplan-admin--parceiro-acessos-sem-resultados' },
          { id: 'v-parceiro-detalhe-carregando', label: 'Parceiro · carregando', storyId: 'oltplan-admin--parceiro-detalhe-carregando' },
          { id: 'v-parceiro-detalhe-erro', label: 'Parceiro · erro', storyId: 'oltplan-admin--parceiro-detalhe-erro' }
        ]
      },
      {
        id: 'admin-parceiro-novo',
        label: 'Cadastrar parceiro',
        storyId: 'oltplan-admin--parceiro-novo',
        variants: [
          {
            id: 'v-parceiro-novo-erros',
            label: 'Parceiro · novo com erros',
            storyId: 'oltplan-admin--parceiro-novo-erros'
          },
          {
            id: 'v-parceiro-novo-erro-salvar',
            label: 'Parceiro · erro ao salvar',
            storyId: 'oltplan-admin--parceiro-novo-erro-salvar'
          }
        ]
      },
      {
        id: 'admin-parceiro-editar',
        label: 'Editar parceiro',
        storyId: 'oltplan-admin--parceiro-editar',
        variants: []
      }
    ]
  },
  {
    id: 'admin-servicos-nota-grupo',
    audience: 'admin',
    label: 'Admin · Parâmetros › Serviços',
    items: [
      {
        id: 'admin-servicos-nota',
        label: 'Serviços',
        storyId: 'oltplan-admin--servicos-nota-lista',
        variants: [
          { id: 'v-servicos-nota-carregando', label: 'Carregando', storyId: 'oltplan-admin--servicos-nota-carregando' },
          { id: 'v-servicos-nota-erro', label: 'Erro', storyId: 'oltplan-admin--servicos-nota-erro' }
        ]
      },
      {
        id: 'admin-servico-nota-novo',
        label: 'Cadastrar serviço',
        storyId: 'oltplan-admin--servico-nota-novo',
        variants: [{ id: 'v-servico-nota-erros', label: 'Com erros', storyId: 'oltplan-admin--servico-nota-novo-erros' }]
      },
      { id: 'admin-servico-nota-editar', label: 'Editar serviço', storyId: 'oltplan-admin--servico-nota-editar' }
    ]
  },
  {
    id: 'admin-conteudo-parametros',
    audience: 'admin',
    label: 'Admin · Parâmetros (perguntas, termos e gerais)',
    items: [
      {
        id: 'admin-faq',
        label: 'Perguntas frequentes',
        storyId: 'oltplan-admin--faq-lista',
        variants: [
          {
            id: 'v-faq-vazia',
            label: 'Perguntas · vazia',
            storyId: 'oltplan-admin--faq-vazia'
          },
          {
            id: 'v-faq-carregando',
            label: 'Perguntas · carregando',
            storyId: 'oltplan-admin--faq-carregando'
          },
          {
            id: 'v-faq-erro',
            label: 'Perguntas · erro',
            storyId: 'oltplan-admin--faq-erro'
          }
        ]
      },
      {
        id: 'admin-faq-novo',
        label: 'Cadastrar pergunta',
        storyId: 'oltplan-admin--faq-nova',
        variants: [
          {
            id: 'v-faq-nova-erros',
            label: 'Pergunta · nova com erros',
            storyId: 'oltplan-admin--faq-nova-erros'
          }
        ]
      },
      {
        id: 'admin-faq-editar',
        label: 'Editar pergunta',
        storyId: 'oltplan-admin--faq-editar',
        variants: []
      },
      {
        id: 'admin-faq-categorias',
        label: 'Categorias de perguntas',
        storyId: 'oltplan-admin--faq-categorias',
        variants: [
          { id: 'v-faq-categoria-nova', label: 'Categorias · nova', storyId: 'oltplan-admin--faq-categoria-nova' },
          { id: 'v-faq-categorias-vazia', label: 'Categorias · vazia', storyId: 'oltplan-admin--faq-categorias-vazia' },
          { id: 'v-faq-categorias-carregando', label: 'Categorias · carregando', storyId: 'oltplan-admin--faq-categorias-carregando' },
          { id: 'v-faq-categorias-erro', label: 'Categorias · erro', storyId: 'oltplan-admin--faq-categorias-erro' }
        ]
      },
      {
        id: 'admin-termos',
        label: 'Termos e privacidade',
        storyId: 'oltplan-admin--termos-padrao',
        variants: [
          {
            id: 'v-termos-erro-salvar',
            label: 'Termos · erro ao salvar',
            storyId: 'oltplan-admin--termos-erro-salvar'
          }
        ]
      },
      {
        id: 'admin-parametros',
        label: 'Parâmetros globais',
        storyId: 'oltplan-admin--parametros-padrao',
        variants: [
          {
            id: 'v-parametros-erros',
            label: 'Parâmetros · com erros',
            storyId: 'oltplan-admin--parametros-erros'
          },
          {
            id: 'v-parametros-erro-salvar',
            label: 'Parâmetros · erro ao salvar',
            storyId: 'oltplan-admin--parametros-erro-salvar'
          },
          {
            id: 'v-parametros-carregando',
            label: 'Parâmetros · carregando',
            storyId: 'oltplan-admin--parametros-carregando'
          }
        ]
      }
    ]
  }
];
