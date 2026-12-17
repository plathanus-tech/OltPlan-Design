/** Notas para o time de desenvolvimento (regras, integrações, dados fictícios, pontos a definir). Não aparecem nas telas. */
export const notas = [
  {
    id: 'orc-duplicar', title: 'Duplicar orçamento (RF605)',
    text: 'PROPOSTA: estava fora do MVP e entrou a pedido do design. Disponível no menu ⋮ da lista (celular e desktop) e do detalhe. Abre o Novo orçamento com o cliente e os serviços (quantidade e valor) do original; validade, envio e nota fiscal começam vazios. O original não muda. No menu, Copiar link usa o ícone de link e Duplicar o de copiar, para não confundir.',
    screens: ['orcamentos', 'orcamento-detalhe', 'orcamento-novo'],
  },
  {
    id: 'serv-fiscal', title: 'Tipo de serviço para a nota fiscal',
    text: 'No cadastro do serviço, a pessoa escolhe o "Tipo de serviço" na lista que o Admin mantém (Parâmetros › Serviços, LC 116), com busca por nome ou código. A lista mostra só os serviços ligados às atividades (CNAE) cadastradas em Minha empresa (correlação CNAE × LC 116 SIMULADA para as atividades de exemplo; a conferir a tabela oficial). Se a pessoa muda as atividades, a lista muda junto; um tipo já escolhido continua aparecendo. Sem serviço para as atividades (ex.: só comércio), aparece um aviso. O mesmo filtro vale para o código ao emitir a nota. É dele que vem o código da nota: ao emitir, o código já vem preenchido (pode trocar). Os vínculos dos serviços de exemplo são fictícios. Saíram os campos da Nivelo (código nacional digitado, municipal, NBS, CNAE) e a identificação pela assistente: para MEI é coisa demais.',
    screens: ['servico-novo', 'servico-editar'],
  },
  {
    id: 'n-cliente-ativo', title: 'Cliente ativo e inativo (proposta, não pedida pela cliente)',
    text: 'Proposta de UX a validar: cliente pode ser inativado e reativado direto na lista (tabela e cartão), com modal de confirmação. A lista mostra todos os clientes, com os inativos por último; o filtro Situação separa ativos ou inativos. Inativo some da busca de novos orçamentos e notas, mas orçamentos e notas já criados continuam intactos. Não é exclusão. Regra de negócio a confirmar com a cliente antes de entrar no escopo.',
    screens: ['clientes'],
  },
  {
    id: 'orc-lista-acoes', title: 'Lista de orçamentos · menu ⋮ e nota fiscal',
    text: 'O menu ⋮ de cada cartão tem Baixar PDF (abre o PDF para salvar), Copiar link (só se o orçamento já foi enviado; sem link, a opção fica desabilitada) e Emitir nota fiscal (só para orçamento aprovado; abre a emissão com os dados do orçamento, simulada). Editar (RF605) e Duplicar (RF604) estão fora do MVP e por isso NÃO estão no menu: entram quando a spec for liberada. A linha da nota no cartão usa só o que o orçamento registra hoje (Integrar com NF): "Com emissão de nota" ou "Sem solicitação de nota". Para mostrar "Nota fiscal emitida" ou "Emissão pendente" falta o vínculo orçamento ↔ nota e o estado da emissão no cadastro; não foram inventados. Situações exibidas na lista: Aprovado, Reprovado, Cancelado e Aguardando aprovação (definição do design); "Rascunho" não aparece na lista nem no filtro. Divergência com a spec RF602 (rascunho/recusado/expirado): alinhar com a spec antes de implementar.',
    screens: ['orcamentos'],
  },
  {
    id: 'vendas-escopo', title: 'Escopo e perfil',
    text: 'Módulo só do perfil MEI (menu Vendas). Empregador (CPF) não vê estas telas. Editar (RF605) e duplicar (RF604) orçamento estão fora do MVP: não há esses botões.',
    screens: ['orcamentos', 'clientes', 'servicos'],
  },
  {
    id: 'vendas-dados-ficticios', title: 'Dados fictícios e simulações',
    text: 'Clientes, serviços, orçamentos, link único, PDF e envio de e-mail são simulados (mock.ts). "Hoje" nas telas é 08/12/2026. No produto tudo vem do backend; o download do PDF só mostra um aviso.',
    screens: ['orcamentos', 'orcamento-novo', 'orcamento-detalhe', 'clientes', 'servicos'],
  },
  {
    id: 'cli-busca', title: 'RF302 · Busca e filtro de clientes',
    text: 'A busca aceita CPF/CNPJ (só dígitos) e nome, nome fantasia e razão social, sem acento. Filtro: data de cadastro (período). Nome exibido: fantasia, senão razão social/nome. CPF aparece mascarado na lista (só o necessário); CNPJ inteiro. Paginação de 5 por página (valor de exemplo).',
    screens: ['clientes', 'clientes-sem-resultados'],
  },
  {
    id: 'cli-cnpj', title: 'RF301 · CNPJ preenche sozinho',
    text: 'Com 14 dígitos e DV válido, o app consulta a base de CNPJ e preenche razão social, nome fantasia e endereço (CEP resolvido pelo ViaCEP no AddressFields). Sem botão "Consultar". Se a consulta falhar, os campos continuam livres. Na story, só os CNPJs 11.222.333/0001-81 e 34.567.890/0001-30 são "encontrados"; 89.012.345/0001-69 simula a falha.',
    screens: ['cliente-novo', 'cliente-novo-cnpj', 'cliente-novo-manual'],
  },
  {
    id: 'cli-campos', title: 'RF301 · Campos obrigatórios',
    text: 'PF: CPF, nome completo, e-mail e telefone/WhatsApp obrigatórios; nascimento e endereço opcionais. PJ: CNPJ, razão social, e-mail e telefone/WhatsApp obrigatórios; fantasia, endereço e representante (nome, CPF) opcionais. Endereço é opcional no cadastro, mas necessário para emitir NF (avisar na emissão se faltar). RGN002: o e-mail do cadastro é só sugestão para o orçamento.',
    screens: ['cliente-novo', 'cliente-novo-pf', 'cliente-novo-erros'],
  },
  {
    id: 'cli-editar', title: 'RF303 · Edição',
    text: 'Mesmos campos do cadastro. CPF/CNPJ não são alteráveis (campo somente leitura com aviso). Salva ao tocar em "Salvar alterações" e volta para a lista com aviso de sucesso. Não há exclusão de cliente na spec.',
    screens: ['cliente-editar'],
  },
  {
    id: 'srv-campos', title: 'RF401 · Serviço',
    text: 'Campos: descrição (nome do serviço, usada na busca), valor unitário (sugestivo, editável no orçamento) e status ativo/inativo. Data de cadastro e de última atualização são automáticas e só aparecem na edição. Código de tributação saiu do escopo (reunião 08/12): não há campo.',
    screens: ['servico-novo', 'servico-editar'],
  },
  {
    id: 'srv-inativo', title: 'RF401/402 · Serviço inativo',
    text: 'Serviços inativos não aparecem na escolha do orçamento (RGN001). Filtros da lista: busca por nome/descrição e status ativo/inativo. A spec lista "Nome / descrição" como filtro, mas só existe um campo (Descrição): a busca olha esse campo.',
    screens: ['servicos', 'servico-novo'],
  },
  {
    id: 'orc-filtro-nota', title: 'Filtro por nota fiscal na lista de orçamentos',
    text: 'Filtro "Nota fiscal" com Todas, Com emissão de nota e Sem solicitação de nota (mesmos textos da coluna e dos cartões). Vale para o campo "Integrar com nota fiscal" do orçamento, não para o status da nota emitida.',
    screens: ['orcamentos'],
  },
  {
    id: 'orc-status', title: 'RF602 · Status e filtros',
    text: 'Status: rascunho, aguardando aprovação, aprovado, recusado, expirado. Filtros: status, cliente e período de emissão. O mock base do app (STATUS_ORCAMENTO) usa outros nomes (reprovado, cancelado) e sem rascunho/expirado; este módulo usa os da spec com mock próprio. A spec não diz como um rascunho é criado (o fluxo de RF601 salva direto): o status aparece na lista e no detalhe, mas não há botão "Salvar rascunho".',
    screens: ['orcamentos', 'orcamento-detalhe-rascunho'],
  },
  {
    id: 'orc-fluxo', title: 'RF601 · Fluxo curto em 3 passos',
    text: 'Cliente, Serviços e Envio (Stepper; "Continuar" valida o passo; o foco vai ao título do passo). A spec põe e-mail/WhatsApp logo após o cliente; aqui ficam no passo Envio, porque o e-mail só é obrigatório se "Enviar para aprovação = sim". Sugestão: preencher do cadastro do cliente. Validade: padrão hoje + 15 dias (valor de exemplo, regra a definir), não pode ser data passada.',
    screens: ['orcamento-novo', 'orcamento-novo-servicos', 'orcamento-novo-envio'],
  },
  {
    id: 'orc-cliente-rapido', title: 'RF601 · Cadastrar cliente na hora',
    text: 'Painel lateral (de baixo no celular) com o essencial: tipo, CPF/CNPJ, nome, e-mail e WhatsApp opcionais. O cliente já fica escolhido no orçamento e o resto pode ser completado depois em Clientes. Mesma consulta automática de CNPJ.',
    screens: ['orcamento-novo-cliente-rapido'],
  },
  {
    id: 'orc-linhas', title: 'RF601 · Linhas e total',
    text: 'Cada linha: serviço do catálogo (só ativos), quantidade (inteiro ≥ 1) e valor unitário (preenchido do catálogo e editável). Total da linha = quantidade × valor; total do orçamento = soma das linhas, recalculado na hora. Sem serviços ativos, a tela leva a cadastrar um.',
    screens: ['orcamento-novo-servicos', 'orcamento-novo-servicos-erros', 'orcamento-novo-sem-servicos'],
  },
  {
    id: 'orc-envio-nf', title: 'RF601 · Enviar para aprovação e Integrar com NF',
    text: 'RGN002: "Enviar = não" faz o orçamento nascer Aprovado. RGN005: "Enviar = sim" envia e-mail automático com o link único (e-mail obrigatório). RGN003/004: aprovado com "NF = sim" cria a venda e dispara a NFS-e; com "NF = não" só registra a venda no faturamento. A tela explica a consequência de cada escolha em texto simples; as duas escolhas não vêm pré-marcadas. Enviar = não + NF = sim: a nota sai ao salvar (aviso na tela).',
    screens: ['orcamento-novo-envio', 'orcamento-novo-envio-erros'],
  },
  {
    id: 'orc-whatsapp', title: 'RGN006 · WhatsApp manual',
    text: 'No MVP o compartilhamento por WhatsApp é manual: o app mostra o link com "Copiar link" e os passos (copiar, abrir a conversa, colar). O campo WhatsApp é opcional e só lembra para quem compartilhar; nada é enviado automaticamente (API da Meta é backlog).',
    screens: ['orcamento-detalhe', 'orcamento-enviado-sem-email'],
  },
  {
    id: 'orc-sucesso', title: 'Tela de sucesso',
    text: 'Depois de salvar não há tela própria: a pessoa cai no detalhe do orçamento e vê um toast de sucesso (enviado por e-mail, ou aprovado sem envio, dizendo o que acontece com a nota fiscal/venda). O link único e os passos do WhatsApp ficam no detalhe, enquanto aguarda aprovação. Se o e-mail falhar, o detalhe mostra um aviso fixo para copiar o link e enviar manualmente. Baixar PDF e Copiar link ficam no menu de três pontos.',
    screens: ['orcamento-enviado-ok', 'orcamento-enviado-sem-email', 'orcamento-aprovado-direto'],
  },
  {
    id: 'orc-pdf', title: 'PDF do orçamento',
    text: 'PROPOSTA de layout (a spec só pede o download do PDF). Folha A4 com o logotipo de quem emite em destaque (enviado em Empresa; sem logotipo entra o nome), azul-marinho do OltPlan como cor de apoio (faixa no topo, cabeçalho da tabela, total) e o OltPlan só discreto no rodapé (\u201cGerado com OltPlan\u201d). Inclui De/Para, serviços, total e, se houver link, como aprovar. O logotipo do exemplo é fictício. Baixar PDF abre a prévia antes de baixar. Em tabelas com muitos serviços, o PDF quebra em páginas e repete o cabeçalho da tabela.',
    screens: ['orcamento-pdf-com-logo', 'orcamento-pdf-sem-logo'],
  },
  {
    id: 'orc-whats', title: 'Enviar pelo WhatsApp',
    text: 'PROPOSTA: o botão abre o WhatsApp (link wa.me) na conversa com o número do cliente, já com uma mensagem contendo o número do orçamento e o link. Sem integração com a API do WhatsApp: a pessoa confere e envia por lá. Sem WhatsApp cadastrado, abre o WhatsApp para escolher a conversa.',
    screens: ['orcamento-detalhe-aguardando'],
  },
  {
    id: 'orc-detalhe', title: 'RF603 · Detalhe e histórico',
    text: 'Mostra todos os campos, serviços, total, link (enquanto aguardando) e histórico de status em ordem do mais novo para o mais antigo. O aceite do cliente é registrado com data, hora e IP (RGN001); o histórico mostra o IP mascarado. PDF pode ser baixado a qualquer momento (RGN007). Aprovado com NF leva às notas fiscais; sem NF, informa que a venda entrou no faturamento. Sem botões de editar/duplicar.',
    screens: ['orcamento-detalhe', 'orcamento-detalhe-aprovado', 'orcamento-detalhe-recusado', 'orcamento-detalhe-expirado'],
  },
  {
    id: 'orc-publico', title: 'Página pública do cliente final',
    text: 'Rota própria, sem o menu do app: o logotipo da empresa que enviou (ou o nome dela, se não enviou logotipo em Minha empresa) e o conteúdo (acesso por link único, sem login). "Ver detalhes" do serviço é só texto com seta, sem cartão. Link sem conteúdo mostra sempre "Link não disponível", no formato de estado vazio (ícone, título e explicação de link expirado), com o e-mail e o telefone de quem enviou e o botão "Conversar no WhatsApp" (wa.me com o telefone da empresa). PROPOSTA: o contato só aparece se o link ainda identifica quem enviou; um link que nunca existiu mostra só o texto padrão. "Aprovar" e "Recusar" têm o mesmo peso visual e abrem confirmação com rótulos específicos. O aceite registra data, hora e IP, e o texto avisa isso. Estados: aguardando, aprovado, recusado, expirado, carregando, link inválido e erro ao registrar. Não faz parte das rotas do app (rotas.tsx): a rota pública do site/app web deve renderizar OrcamentoPublico.',
    screens: ['orcamento-publico', 'publico-sem-logo', 'publico-aprovado', 'publico-recusado', 'publico-expirado', 'publico-link-invalido', 'publico-erro-resposta'],
  },
  {
    id: 'orc-expiracao', title: 'Expiração',
    text: 'Orçamento aguardando passa a Expirado quando a validade termina (regra do backend; o link deixa de aceitar resposta). A spec não define se o MEI é avisado nem se pode reabrir um orçamento expirado: fora do MVP.',
    screens: ['orcamento-detalhe-expirado', 'publico-expirado'],
  },
  {
    id: 'orc-editar', title: 'Editar orçamento: só antes da aprovação (PROPOSTA)',
    text: 'A ação Editar aparece na lista, no detalhe e no menu do celular. Só aparece em Rascunho e Aguardando aprovação; depois de aprovado, reprovado ou cancelado a opção nem é exibida (o caminho é duplicar). A edição reabre os 3 passos já preenchidos. Em orçamento já enviado, o link continua o mesmo e passa a mostrar a versão nova: a regra (reenviar aviso ao cliente? registrar no histórico?) precisa ser confirmada. Copiar o link e mandar à mão já cobre o reenvio, por isso não há ação separada de reenviar. SIMULAÇÃO: nas stories, salvar não altera os valores do exemplo.',
    screens: ['orcamentos', 'orcamento-detalhe-aguardando', 'orcamento-detalhe-aprovado'],
  },
];
