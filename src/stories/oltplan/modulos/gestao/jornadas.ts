/** Jornada do módulo Gestão para o Navegador de Protótipo (objetos puros, sem imports). */
export const jornadas = [
  {
    id: 'cliente-gestao',
    audience: 'cliente',
    label: 'Cliente · Gestão',
    items: [
      {
        id: 'colaboradores',
        label: 'Colaboradores',
        storyId: 'oltplan-cliente-gestao--colaboradores-lista',
        variants: [
          {
            id: 'colaboradores--empregador',
            label: 'Empregador',
            storyId: 'oltplan-cliente-gestao--colaboradores-empregador'
          },
          {
            id: 'colaboradores--situacoes',
            label: 'Afastada e desligada (empregador)',
            storyId: 'oltplan-cliente-gestao--colaboradores-situacoes'
          },
          {
            id: 'colaboradores--vazia',
            label: 'Vazia (MEI)',
            storyId: 'oltplan-cliente-gestao--colaboradores-vazia'
          },
          {
            id: 'colaboradores--vazia-empregador',
            label: 'Vazia (empregador)',
            storyId: 'oltplan-cliente-gestao--colaboradores-vazia-empregador'
          },
          {
            id: 'colaboradores--carregando',
            label: 'Carregando',
            storyId: 'oltplan-cliente-gestao--colaboradores-carregando'
          },
          {
            id: 'colaboradores--erro',
            label: 'Erro',
            storyId: 'oltplan-cliente-gestao--colaboradores-erro'
          }
        ]
      },
      {
        id: 'esocial-vincular',
        label: 'Vincular ao eSocial',
        storyId: 'oltplan-cliente-gestao--esocial-passo-1-domestico',
        variants: [
          {
            id: 'esocial-passo-1-domestico-cert',
            label: 'Passo 1 · empregador doméstico com certificado enviado',
            storyId: 'oltplan-cliente-gestao--esocial-passo-1-domestico-certificado'
          },
          {
            id: 'esocial-passo-1-mei',
            label: 'Passo 1 · MEI com certificado enviado',
            storyId: 'oltplan-cliente-gestao--esocial-passo-1-mei-certificado'
          },
          {
            id: 'esocial-passo-1-mei-sem',
            label: 'Passo 1 · MEI sem certificado',
            storyId: 'oltplan-cliente-gestao--esocial-passo-1-mei-sem-certificado'
          },
          {
            id: 'esocial-passo-2',
            label: 'Passo 2 · já usava o eSocial?',
            storyId: 'oltplan-cliente-gestao--esocial-passo-2-primeira-vez'
          },
          {
            id: 'esocial-passo-2-data',
            label: 'Passo 2 · já usava (com data)',
            storyId: 'oltplan-cliente-gestao--esocial-passo-2-ja-usava'
          },
          {
            id: 'esocial-passo-3',
            label: 'Passo 3 · revisão (empregador doméstico)',
            storyId: 'oltplan-cliente-gestao--esocial-passo-3-domestico'
          },
          {
            id: 'esocial-passo-3-mei',
            label: 'Passo 3 · revisão (MEI)',
            storyId: 'oltplan-cliente-gestao--esocial-passo-3-mei'
          },
          {
            id: 'esocial-rejeitado',
            label: 'Rejeitado pelo eSocial',
            storyId: 'oltplan-cliente-gestao--esocial-rejeitado'
          },
          {
            id: 'esocial-pendente',
            label: 'Pendente (faixa e tag na lista)',
            storyId: 'oltplan-cliente-gestao--esocial-pendente-lista'
          },
          {
            id: 'esocial-salvar',
            label: 'Abre ao salvar o colaborador',
            storyId: 'oltplan-cliente-gestao--esocial-salvar-colaborador'
          },
          {
            id: 'esocial-pendente-ambos',
            label: 'Pendente nos dois (MEI e doméstico)',
            storyId: 'oltplan-cliente-gestao--esocial-pendente-ambos'
          },
          {
            id: 'esocial-enviado',
            label: 'Enviado (tag na lista)',
            storyId: 'oltplan-cliente-gestao--esocial-enviado-lista'
          }
        ]
      },
      {
        id: 'colaborador-novo',
        label: 'Cadastrar colaborador (MEI · 1. Pessoais)',
        storyId: 'oltplan-cliente-gestao--colaborador-novo',
        variants: [
          {
            id: 'colaborador-novo--cadastro-pendente',
            label: 'Cadastro pendente (Local de trabalho)',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-cadastro-pendente'
          },
          {
            id: 'colaborador-novo--escolher-vinculo',
            label: 'MEI e empregador · escolher o cadastro',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-escolher-vinculo'
          },
          {
            id: 'colaborador-novo--empregador',
            label: 'Empregador doméstico · 1. Pessoais',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-empregador'
          },
          {
            id: 'colaborador-novo--endereco',
            label: 'MEI · 2. Endereço',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-endereco'
          },
          {
            id: 'colaborador-novo--endereco-empregador',
            label: 'Empregador doméstico · 2. Endereço',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-endereco-empregador'
          },
          {
            id: 'colaborador-novo--contrato',
            label: 'MEI · 3. Contrato',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-contrato'
          },
          {
            id: 'colaborador-novo--contrato-empregador',
            label: 'Empregador doméstico · 3. Contrato',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-contrato-empregador'
          },
          {
            id: 'colaborador-novo--horas-parcial',
            label: '3. Contrato · horas acima do tempo parcial',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-horas-parcial'
          },
          {
            id: 'colaborador-novo--adm-transferencia',
            label: '3. Contrato · admissão por transferência do grupo',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-adm-transferencia'
          },
          {
            id: 'colaborador-novo--adm-consorcio',
            label: '3. Contrato · admissão por transferência de consórcio',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-adm-consorcio'
          },
          {
            id: 'colaborador-novo--adm-cpf',
            label: '3. Contrato · admissão por mudança de CPF',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-adm-cpf'
          },
          {
            id: 'colaborador-novo--unidade-variavel',
            label: '3. Contrato · salário só variável',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-unidade-variavel'
          },
          {
            id: 'colaborador-novo--erros',
            label: 'Com erros',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-erros'
          },
          {
            id: 'colaborador-novo--limite',
            label: 'Limite atingido (MEI)',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-limite'
          },
          {
            id: 'colaborador-novo--erro-salvar',
            label: 'Erro ao salvar',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-erro-salvar'
          },
          {
            id: 'colaborador-novo--dependentes-mei',
            label: 'MEI · 4. Dependentes',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-dependentes-mei'
          },
          {
            id: 'colaborador-novo--dependentes',
            label: 'Empregador doméstico · 4. Dependentes',
            storyId: 'oltplan-cliente-gestao--colaborador-novo-dependentes'
          }
        ]
      },
      {
        id: 'colaborador-detalhe',
        label: 'Detalhe do colaborador',
        storyId: 'oltplan-cliente-gestao--colaborador-detalhe-tela',
        variants: [
          {
            id: 'colaborador-detalhe--empregador',
            label: 'Empregador (com dependente)',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-empregador'
          },
          {
            id: 'colaborador-detalhe--dependentes',
            label: 'Aba Dependentes',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-dependentes'
          },
          {
            id: 'colaborador-detalhe--folha',
            label: 'Aba Folha',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-folha'
          },
          {
            id: 'colaborador-detalhe--afastado',
            label: 'Afastado (MEI)',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-afastado'
          },
          {
            id: 'colaborador-detalhe--retorno',
            label: 'Registrar retorno ao trabalho',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-retorno'
          },
          {
            id: 'colaborador-detalhe--inativo',
            label: 'Inativo (desligado)',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-inativo'
          },
          {
            id: 'colaborador-detalhe--carregando',
            label: 'Carregando',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-carregando'
          },
          {
            id: 'colaborador-detalhe--erro',
            label: 'Erro',
            storyId: 'oltplan-cliente-gestao--colaborador-detalhe-erro'
          }
        ]
      },
      {
        id: 'colaborador-afastamento',
        label: 'Registrar afastamento temporário',
        storyId: 'oltplan-cliente-gestao--colaborador-afastamento',
        variants: [
          {
            id: 'colaborador-afastamento--ferias',
            label: 'Férias (término obrigatório)',
            storyId: 'oltplan-cliente-gestao--colaborador-afastamento-ferias'
          },
          {
            id: 'colaborador-afastamento--erros',
            label: 'Com erros',
            storyId: 'oltplan-cliente-gestao--colaborador-afastamento-erros'
          },
          {
            id: 'colaborador-afastamento--erro-salvar',
            label: 'Erro ao salvar',
            storyId: 'oltplan-cliente-gestao--colaborador-afastamento-erro-salvar'
          }
        ]
      },
      {
        id: 'colaborador-desligamento',
        label: 'Desligar colaborador',
        storyId: 'oltplan-cliente-gestao--colaborador-desligamento',
        variants: [
          {
            id: 'colaborador-desligamento--erros',
            label: 'Com erros',
            storyId: 'oltplan-cliente-gestao--colaborador-desligamento-erros'
          },
          {
            id: 'colaborador-desligamento--confirmar',
            label: 'Confirmação',
            storyId: 'oltplan-cliente-gestao--colaborador-desligamento-confirmar'
          },
          {
            id: 'colaborador-desligamento--erro-salvar',
            label: 'Erro ao desligar',
            storyId: 'oltplan-cliente-gestao--colaborador-desligamento-erro-salvar'
          }
        ]
      },
      {
        id: 'folha',
        label: 'Folha de pagamento',
        storyId: 'oltplan-cliente-gestao--folha-do-mes',
        variants: [
          {
            id: 'folha--empregador',
            label: 'Empregador',
            storyId: 'oltplan-cliente-gestao--folha-empregador'
          },
          {
            id: 'folha--mes-concluido',
            label: 'Mês concluído',
            storyId: 'oltplan-cliente-gestao--folha-mes-concluido'
          },
          {
            id: 'folha--13',
            label: '13º salário',
            storyId: 'oltplan-cliente-gestao--folha-13-salario'
          },
          { id: 'folha--ambos', label: 'MEI e doméstico', storyId: 'oltplan-cliente-gestao--folha-ambos' },
          { id: 'folha--ambos-excluida', label: 'MEI e doméstico · remuneração excluída', storyId: 'oltplan-cliente-gestao--folha-ambos-excluida' },
          { id: 'folha--ambos-um-encerrado', label: 'MEI e doméstico · só o MEI encerrado', storyId: 'oltplan-cliente-gestao--folha-ambos-um-encerrado' },
          { id: 'folha--ambos-encerrados', label: 'MEI e doméstico · os dois encerrados', storyId: 'oltplan-cliente-gestao--folha-ambos-encerrados' },
          { id: 'folha--sem-remuneracao', label: 'Colaborador sem remuneração (excluída)', storyId: 'oltplan-cliente-gestao--folha-sem-remuneracao' },
          { id: 'folha--excluir-remuneracao', label: 'Excluir remuneração', storyId: 'oltplan-cliente-gestao--folha-excluir-remuneracao' },
          { id: 'folha--excluir-remuneracao-encerrada', label: 'Excluir em folha encerrada (reabrir)', storyId: 'oltplan-cliente-gestao--folha-excluir-remuneracao-encerrada' },
          {
            id: 'folha--sem-folha',
            label: 'Mês sem folha',
            storyId: 'oltplan-cliente-gestao--folha-sem-folha'
          },
          {
            id: 'folha--vazia',
            label: 'Sem colaborador',
            storyId: 'oltplan-cliente-gestao--folha-vazia'
          },
          {
            id: 'folha--carregando',
            label: 'Carregando',
            storyId: 'oltplan-cliente-gestao--folha-carregando'
          },
          {
            id: 'folha--erro',
            label: 'Erro',
            storyId: 'oltplan-cliente-gestao--folha-erro'
          },
          {
            id: 'folha--erro-recibo',
            label: 'Erro ao baixar recibo',
            storyId: 'oltplan-cliente-gestao--folha-erro-recibo'
          }
        ]
      },
      {
        id: 'folha-detalhe',
        label: 'Remuneração do colaborador (detalhe)',
        storyId: 'oltplan-cliente-gestao--folha-detalhe-tela',
        variants: [
          { id: 'folha-detalhe--empregador', label: 'Empregador', storyId: 'oltplan-cliente-gestao--folha-detalhe-empregador' },
          { id: 'folha-detalhe--vencimentos', label: 'Adicionar outros vencimentos/pagamentos', storyId: 'oltplan-cliente-gestao--folha-detalhe-vencimentos' },
          { id: 'folha-detalhe--vencimentos-busca', label: 'Adicionar vencimentos · busca', storyId: 'oltplan-cliente-gestao--folha-detalhe-vencimentos-busca' },
          { id: 'folha-detalhe--descontos', label: 'Adicionar outros descontos', storyId: 'oltplan-cliente-gestao--folha-detalhe-descontos' },
          { id: 'folha-detalhe--recalcular', label: 'Recalcular remuneração (sugestão)', storyId: 'oltplan-cliente-gestao--folha-detalhe-recalcular' },
          { id: 'folha-detalhe--informar-manual', label: 'Informar remuneração manualmente', storyId: 'oltplan-cliente-gestao--folha-detalhe-informar-manual' },
          { id: 'folha-detalhe--concluida', label: 'Folha concluída (só consulta)', storyId: 'oltplan-cliente-gestao--folha-detalhe-concluida' },
          { id: 'folha-detalhe--carregando', label: 'Carregando', storyId: 'oltplan-cliente-gestao--folha-detalhe-carregando' },
          { id: 'folha-detalhe--salvando', label: 'Salvando', storyId: 'oltplan-cliente-gestao--folha-detalhe-salvando' },
          { id: 'folha-detalhe--erro-salvar', label: 'Erro ao salvar', storyId: 'oltplan-cliente-gestao--folha-detalhe-erro-salvar' }
        ]
      },
      {
        id: 'folha-encerrar',
        label: 'Encerrar folha (prévia do DAE)',
        storyId: 'oltplan-cliente-gestao--folha-encerrar-previa',
        variants: [
          { id: 'folha-encerrar--mei', label: 'Só MEI', storyId: 'oltplan-cliente-gestao--folha-encerrar-previa-mei' },
          { id: 'folha-encerrar--ambos-mei', label: 'MEI e doméstico · folha do MEI', storyId: 'oltplan-cliente-gestao--folha-encerrar-previa-ambos-mei' },
          { id: 'folha-encerrar--ambos-domestico', label: 'MEI e doméstico · folha da pessoa física', storyId: 'oltplan-cliente-gestao--folha-encerrar-previa-ambos-domestico' },
          { id: 'folha-encerrar--ambos-encerrada', label: 'MEI e doméstico · encerrada (guia do MEI)', storyId: 'oltplan-cliente-gestao--folha-encerrada-ambos-mei' },
          { id: 'folha-encerrar--encerrada', label: 'Encerrada com sucesso', storyId: 'oltplan-cliente-gestao--folha-encerrada' },
          { id: 'folha-encerrar--erro', label: 'Erro ao encerrar', storyId: 'oltplan-cliente-gestao--folha-encerrar-erro' }
        ]
      },
      {
        id: 'folha-gerar',
        label: 'Gerar folha',
        storyId: 'oltplan-cliente-gestao--folha-gerar-tela',
        variants: [
          {
            id: 'folha-gerar--erro',
            label: 'Erro ao gerar',
            storyId: 'oltplan-cliente-gestao--folha-gerar-erro'
          }
        ]
      },
      {
        id: 'guias-fgts',
        label: 'Guias · FGTS Digital',
        storyId: 'oltplan-cliente-gestao--guias-fgts-nao-autorizado',
        variants: [
          { id: 'guias-fgts--nao-autorizado-desligado', label: 'Autorizar acesso (já há colaborador desligado)', storyId: 'oltplan-cliente-gestao--guias-fgts-nao-autorizado-desligado' },
          { id: 'guias-fgts--aguardando-gov', label: 'Aguardando concluir no gov.br', storyId: 'oltplan-cliente-gestao--guias-fgts-aguardando-gov' },
          { id: 'guias-fgts--nenhum', label: 'Autorizado, nenhum débito', storyId: 'oltplan-cliente-gestao--guias-fgts-nenhum' },
          { id: 'guias-fgts--autorizacao-vencendo', label: 'Autorização perto de vencer (renovar)', storyId: 'oltplan-cliente-gestao--guias-fgts-autorizacao-vencendo' },
          { id: 'guias-fgts--autorizacao-revogada', label: 'Autorização revogada', storyId: 'oltplan-cliente-gestao--guias-fgts-autorizacao-revogada' },
          { id: 'guias-fgts--autorizacao-vencida', label: 'Autorização vencida', storyId: 'oltplan-cliente-gestao--guias-fgts-autorizacao-vencida' },
          { id: 'guias-fgts--desligado', label: 'Colaborador desligado (aguardando)', storyId: 'oltplan-cliente-gestao--guias-fgts-desligado' },
          { id: 'guias-fgts--disponivel', label: 'Autorizado, débito disponível (demonstrativo)', storyId: 'oltplan-cliente-gestao--guias-fgts-disponivel' },
          { id: 'guias-fgts--emitindo', label: 'Emissão em andamento (demonstrativo)', storyId: 'oltplan-cliente-gestao--guias-fgts-emitindo' },
          { id: 'guias-fgts--emitida', label: 'Guia emitida, pagamento pendente (demonstrativo)', storyId: 'oltplan-cliente-gestao--guias-fgts-emitida' },
          { id: 'guias-fgts--confirmado', label: 'Pagamento confirmado (demonstrativo)', storyId: 'oltplan-cliente-gestao--guias-fgts-confirmado' },
          { id: 'guias-fgts--carregando', label: 'Carregando', storyId: 'oltplan-cliente-gestao--guias-fgts-carregando' },
          { id: 'guias-fgts--erro-consulta', label: 'Erro na consulta', storyId: 'oltplan-cliente-gestao--guias-fgts-erro-consulta' },
          { id: 'guias-fgts--erro-emissao', label: 'Erro na emissão (demonstrativo)', storyId: 'oltplan-cliente-gestao--guias-fgts-erro-emissao' }
        ]
      },
      {
        id: 'guias-sem-colaborador',
        label: 'Guias · sem colaborador cadastrado',
        storyId: 'oltplan-cliente-gestao--guias-mei-sem-funcionario',
        variants: [
          { id: 'guias-sem-colaborador--empregador', label: 'Empregador doméstico sem empregado', storyId: 'oltplan-cliente-gestao--guias-empregador-sem-empregado' }
        ]
      },
      {
        id: 'guias',
        label: 'Guias · DAE',
        storyId: 'oltplan-cliente-gestao--consultar-guias',
        variants: [
          { id: 'guias--empregador', label: 'Empregador doméstico', storyId: 'oltplan-cliente-gestao--consultar-guias-empregador' },
          { id: 'guias--ambos', label: 'MEI e doméstico', storyId: 'oltplan-cliente-gestao--consultar-guias-ambos' },
          { id: 'guias--detalhar', label: 'Detalhar guia', storyId: 'oltplan-cliente-gestao--consultar-guias-detalhar' },
          { id: 'guias--emitir', label: 'Emitir guia', storyId: 'oltplan-cliente-gestao--consultar-guias-emitir' },
          { id: 'guias--vazio', label: 'Vazio', storyId: 'oltplan-cliente-gestao--consultar-guias-vazio' },
          { id: 'guias--carregando', label: 'Carregando', storyId: 'oltplan-cliente-gestao--consultar-guias-carregando' },
          { id: 'guias--erro', label: 'Erro', storyId: 'oltplan-cliente-gestao--consultar-guias-erro' }
        ]
      },
      {
        id: 'guias-editar',
        label: 'Abater ou editar guia',
        storyId: 'oltplan-cliente-gestao--guias-abater-editar',
        variants: [
          { id: 'guias-editar--empregador', label: 'Empregador doméstico', storyId: 'oltplan-cliente-gestao--guias-abater-editar-empregador' },
          { id: 'guias-editar--pendente', label: 'Sem pagamento processado', storyId: 'oltplan-cliente-gestao--guias-abater-editar-pendente' }
        ]
      },
      {
        id: 'assinatura',
        label: 'Ver minha assinatura',
        storyId: 'oltplan-cliente-gestao--assinatura-tela',
        variants: [
          {
            id: 'assinatura--empregador',
            label: 'Empregador',
            storyId: 'oltplan-cliente-gestao--assinatura-empregador'
          },
          {
            id: 'assinatura--atraso',
            label: 'Em atraso (dentro do prazo)',
            storyId: 'oltplan-cliente-gestao--assinatura-atraso'
          },
          {
            id: 'assinatura--atraso-recusada',
            label: 'Em atraso · nova tentativa recusada',
            storyId: 'oltplan-cliente-gestao--assinatura-atraso-recusada'
          },
          {
            id: 'assinatura--aviso-home',
            label: 'Aviso de atraso · modal na home',
            storyId: 'oltplan-cliente-gestao--assinatura-aviso-na-home'
          },
          {
            id: 'assinatura--aviso-outra-tela',
            label: 'Aviso de atraso · faixa em outra tela',
            storyId: 'oltplan-cliente-gestao--assinatura-aviso-em-outra-tela'
          },
          {
            id: 'assinatura--cancelar',
            label: 'Cancelar (confirmação)',
            storyId: 'oltplan-cliente-gestao--assinatura-cancelar'
          },
          {
            id: 'assinatura--cancelar-plano-baixo',
            label: 'Cancelar (plano mais baixo, sem downgrade)',
            storyId: 'oltplan-cliente-gestao--assinatura-cancelar-plano-mais-baixo'
          },
          {
            id: 'assinatura--cancelada',
            label: 'Cancelada',
            storyId: 'oltplan-cliente-gestao--assinatura-cancelada'
          },
          {
            id: 'assinatura--reativar',
            label: 'Reativar (escolher o plano)',
            storyId: 'oltplan-cliente-gestao--assinatura-reativar'
          },
          {
            id: 'assinatura--cartao',
            label: 'Atualizar cartão',
            storyId: 'oltplan-cliente-gestao--assinatura-cartao'
          },
          {
            id: 'assinatura--cartao-recusado',
            label: 'Cartão recusado',
            storyId: 'oltplan-cliente-gestao--assinatura-cartao-recusado'
          },
          {
            id: 'assinatura--carregando',
            label: 'Carregando',
            storyId: 'oltplan-cliente-gestao--assinatura-carregando'
          },
          {
            id: 'assinatura--erro',
            label: 'Erro',
            storyId: 'oltplan-cliente-gestao--assinatura-erro'
          }
        ]
      },
      {
        id: 'assinatura-plano',
        label: 'Upgrade e downgrade de plano',
        storyId: 'oltplan-cliente-gestao--assinatura-plano-tela',
        variants: [
          {
            id: 'assinatura-plano--upgrade',
            label: 'Upgrade (cálculo)',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-upgrade'
          },
          {
            id: 'assinatura-plano--downgrade',
            label: 'Downgrade (na virada do ciclo)',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-downgrade'
          },
          {
            id: 'assinatura-plano--erro-pagamento',
            label: 'Cartão recusado',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-erro-pagamento'
          },
          {
            id: 'assinatura-plano--sucesso',
            label: 'Upgrade concluído',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-sucesso'
          },
          {
            id: 'assinatura-plano--agendado',
            label: 'Downgrade agendado',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-agendado'
          },
          {
            id: 'assinatura-plano--perfil',
            label: 'Para adicionar perfil (vem de Meu perfil)',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-perfil'
          },
          {
            id: 'assinatura-plano--perfil-erro',
            label: 'Para adicionar perfil · cartão recusado',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-perfil-erro'
          },
          {
            id: 'assinatura-plano--carregando',
            label: 'Carregando',
            storyId: 'oltplan-cliente-gestao--assinatura-plano-carregando'
          }
        ]
      },
      {
        id: 'assinatura-bloqueada',
        label: 'Bloqueio por inadimplência',
        storyId: 'oltplan-cliente-gestao--assinatura-bloqueada',
        variants: [
          {
            id: 'assinatura-bloqueada--pagina',
            label: 'Tela de Assinatura bloqueada',
            storyId: 'oltplan-cliente-gestao--assinatura-bloqueada-pagina'
          }
        ]
      },
      {
        id: 'empresa',
        label: 'Cadastrar minha empresa',
        storyId: 'oltplan-cliente-gestao--empresa-tela',
        variants: [
          {
            id: 'empresa--receita-buscando',
            label: 'Atualizando com a Receita',
            storyId: 'oltplan-cliente-gestao--empresa-receita-buscando'
          },
          {
            id: 'empresa--receita-ok',
            label: 'Dados atualizados',
            storyId: 'oltplan-cliente-gestao--empresa-receita-ok'
          },
          {
            id: 'empresa--receita-falha',
            label: 'Falha na Receita',
            storyId: 'oltplan-cliente-gestao--empresa-receita-falha'
          },
          {
            id: 'empresa--erros',
            label: 'Com erros',
            storyId: 'oltplan-cliente-gestao--empresa-erros'
          },
          {
            id: 'empresa--logo',
            label: 'Logotipo enviado',
            storyId: 'oltplan-cliente-gestao--empresa-logo'
          },
          {
            id: 'empresa--cert-sem',
            label: 'Sem certificado cadastrado',
            storyId: 'oltplan-cliente-gestao--empresa-tela'
          },
          {
            id: 'empresa--cert-enviando',
            label: 'Certificado enviando',
            storyId: 'oltplan-cliente-gestao--empresa-cert-enviando'
          },
          {
            id: 'empresa--cert-valido',
            label: 'Certificado válido',
            storyId: 'oltplan-cliente-gestao--empresa-cert-valido'
          },
          {
            id: 'empresa--cert-erro-senha',
            label: 'Certificado: senha incorreta',
            storyId: 'oltplan-cliente-gestao--empresa-cert-erro-senha'
          },
          {
            id: 'empresa--cert-erro-arquivo',
            label: 'Certificado: arquivo inválido',
            storyId: 'oltplan-cliente-gestao--empresa-cert-erro-arquivo'
          },
          {
            id: 'empresa--carregando',
            label: 'Carregando',
            storyId: 'oltplan-cliente-gestao--empresa-carregando'
          },
          {
            id: 'empresa--erro',
            label: 'Erro',
            storyId: 'oltplan-cliente-gestao--empresa-erro'
          }
        ]
      }
    ]
  },
  {
    id: 'cliente-certificado',
    audience: 'cliente',
    label: 'Cliente · Certificado digital',
    items: [
      {
        id: 'certificado', label: 'Sem certificado cadastrado', storyId: 'oltplan-cliente-gestao--certificado-parceiros',
        variants: [
          { id: 'certificado--ajuda', label: 'Ajuda: o que é o certificado', storyId: 'oltplan-cliente-gestao--certificado-ajuda' },
          { id: 'certificado--validando', label: 'Validando o arquivo', storyId: 'oltplan-cliente-gestao--certificado-validando' },
          { id: 'certificado--erro-senha', label: 'Senha incorreta', storyId: 'oltplan-cliente-gestao--certificado-erro-senha' },
          { id: 'certificado--erro-arquivo', label: 'Arquivo inválido', storyId: 'oltplan-cliente-gestao--certificado-erro-arquivo' },
          { id: 'certificado--vazio', label: 'Sem parceiros', storyId: 'oltplan-cliente-gestao--certificado-vazio' },
          { id: 'certificado--carregando', label: 'Carregando', storyId: 'oltplan-cliente-gestao--certificado-carregando' },
          { id: 'certificado--erro', label: 'Erro ao carregar parceiros', storyId: 'oltplan-cliente-gestao--certificado-erro' },
        ],
      },
      {
        id: 'certificado--com-certificado', label: 'Certificado já cadastrado', storyId: 'oltplan-cliente-gestao--certificado-com-certificado',
        variants: [
          { id: 'certificado--sem', label: 'Sem certificado cadastrado', storyId: 'oltplan-cliente-gestao--certificado-parceiros' },
          { id: 'certificado--substituindo', label: 'Substituindo (escolher arquivo)', storyId: 'oltplan-cliente-gestao--certificado-substituindo' },
          { id: 'certificado--substituindo-arquivo', label: 'Substituindo com arquivo escolhido', storyId: 'oltplan-cliente-gestao--certificado-substituindo-arquivo' },
        ],
      },
    ],
  },
];
