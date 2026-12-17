/** Notas para o time de desenvolvimento (RF701–704, RF501–502, RF901). `screens` = ids de item/variante de jornadas.ts. */
export const notas = [
  {
    id: 'nf-provedor', title: 'NFS-e: campos fiscais provisórios',
    text: 'Spec RF701: status "to spec", depende do provedor (Technospeed, sem nfe ou outro). Campos plausíveis e PROVISÓRIOS: cliente, serviço, descrição, valor, data do serviço, código de tributação (lista de exemplo) e ISS retido. Ajustar à API do provedor e aos códigos de tributação do MEI que a Jaquyline enviar. Cliente e serviço vêm dos cadastros de Clientes e Serviços.',
    screens: ['nota-nova', 'nota-nova-erros', 'nota-nova-orcamento'],
  },
  {
    id: 'nf-emissao-completa', title: 'Emissão simples ou completa (PROPOSTA)',
    text: 'Na etapa Fiscal o MEI escolhe Simples (padrão) ou Completa, com botão de informação explicando quando usar a completa. Completa pede: ISS retido na fonte; cidade da prestação (pergunta "foi na cidade da empresa?": Sim usa a cidade da empresa e não pede nada; Não pede UF e depois a cidade, listada só com as cidades da UF; lista de municípios do IBGE guardada no projeto, atualizar quando o IBGE publicar); local da prestação (endereço) só quando exigido: subitens da LC 116 com ISS devido no local (art. 3º, lista resumida em emissaoCompleta.ts); serviço em outra cidade, de outro tipo, só informa a cidade (PROPOSTA: não temos confirmação de que o endereço seja exigido nesse caso, conferir com o provedor); dados da obra (CNO, 12 números) só para códigos de construção civil (07.02, 07.04, 07.05). A lista de códigos é SIMULAÇÃO, A CONFERIR com o provedor/NFS-e nacional. Confirmar com o provedor quais campos ele exige e se a retenção de ISS se aplica ao MEI no município.',
    screens: ['nota-nova', 'nota-nova-completa', 'nota-nova-completa-obra', 'nota-nova-completa-fora', 'nota-nova-completa-erros'],
  },
  {
    id: 'nf-endereco-local', title: 'Endereço da prestação e dados da obra: só para certos serviços (PROPOSTA, A CONFERIR)',
    text: "Na emissão completa, o bloco \"Local da prestação\" (CEP, rua, número, complemento e bairro; cidade e UF vêm da pergunta anterior, por isso ficam escondidas) aparece SÓ quando o código de tributação escolhido na própria etapa é de um serviço cobrado no local onde foi feito (ISS devido no local, LC 116 art. 3º): 03.05, 07.02, 07.04, 07.05, 07.09, 07.10, 07.11, 07.12, 07.16, 07.17, 07.19, 11.02, 11.04, 12.01, 16.01, 17.05 e 17.10 (lista em emissaoCompleta.ts, CODIGOS_LOCAL_PRESTACAO, resumida e SIMULADA). Serviço em outra cidade com código fora dessa lista pede só UF e cidade, sem endereço. É uma PROPOSTA do design, ainda sem confirmação do provedor ou da prefeitura de que o endereço não seja exigido nesse caso. Se o provedor exigir o endereço sempre que a cidade for outra, basta voltar a condição \"fora da cidade\" em localExigido. A regra segue o código escolhido no dropdown (que pode ser trocado), não o serviço cadastrado. \"Dados da obra\" (CNO, 12 números) aparece só para 07.02, 07.04 e 07.05 (CODIGOS_OBRA), e o CNO é obrigatório nesses casos. O endereço exige CEP, rua e número. Se o CEP for de cidade diferente da cidade da prestação, mostra um aviso (não bloqueia nem troca a cidade). No produto: trazer do provedor ou da NFS-e padrão nacional a lista de códigos e as exigências de cada município, em vez de lista fixa.",
    screens: ['nota-nova-completa', 'nota-nova-completa-obra', 'nota-nova-completa-fora', 'nota-nova-completa-erros'],
  },
  {
    id: 'nf-cadastro-pendente', title: 'Cadastro complementar pedido ao emitir nota',
    text: 'O cartão "Complete seu cadastro" no Início diz que as informações são pedidas quando uma função precisar. Aqui é esse ponto: se o grupo Dados do MEI não foi concluído, "Nova nota fiscal" mostra um aviso com "Completar agora" (leva ao cadastro complementar) e "Agora não" (volta ao início) em vez do formulário. Ao concluir o grupo, a função libera. Não bloqueia outras telas.',
    screens: ['nota-nova-cadastro-pendente'],
  },
  {
    id: 'nf-certificado', title: 'Bloqueio sem certificado A1 (RGN001)',
    text: 'A emissão exige certificado digital A1 do MEI. Sem ele, "Nova nota" mostra esta tela, que leva para "certificado" (ou "empresa"). Em Notas, a rota nota-nova deve decidir entre o fluxo e o bloqueio conforme o certificado cadastrado.',
    screens: ['nota-nova-bloqueio'],
  },
  {
    id: 'nf-orcamento', title: 'Emissão a partir de orçamento aprovado (RGN003)',
    text: 'Só ocorre se o orçamento tem "Integrar com NF" ligado. Em Orçamentos, a ação "Emitir nota fiscal" (lista e detalhe) abre um modal que pede a Data do serviço, porque o orçamento não guarda essa data; ao confirmar, a nota segue para emissão com cliente e serviços do orçamento. A rota nota-nova-orcamento continua como o caminho de conferência: chega pré-preenchida (cliente e serviços do orçamento) na etapa de revisão. A escolha de cliente e de serviços na nota é a mesma do orçamento (cadastro rápido de cliente e linhas de serviço com quantidade e valor). Se a emissão for totalmente automática no backend, esta tela vira só o caminho de falha/ajuste. A confirmar com o cliente.',
    screens: ['nota-nova-orcamento'],
  },
  {
    id: 'nf-emissao', title: 'Emissão: estados e erro do provedor (CTA001/CTA002)',
    text: 'Emitindo é assíncrono (resposta do provedor). Sucesso devolve XML e PDF, guardados pelo sistema (RGN002) e com status "Emitida". Erro: exibir o motivo retornado pelo provedor em linguagem simples (texto de exemplo na tela; mapear códigos de erro reais). Falha de emissão não gera lançamento no faturamento.',
    screens: ['nota-nova-emitindo', 'nota-nova-sucesso', 'nota-nova-erro'],
  },
  {
    id: 'nf-arquivos', title: 'Baixar XML/PDF e compartilhar (RF703)',
    text: 'Download simulado por Toast. Compartilhar usa o compartilhamento nativo do aparelho (Web Share) e, onde não existir, orienta a baixar o PDF.',
    screens: ['nota-nova-sucesso', 'nota-detalhe'],
  },
  {
    id: 'nf-codigo-ajuda', title: 'Código de tributação vem do cadastro do serviço',
    text: 'A pessoa não precisa saber o código: cada serviço dela tem um tipo escolhido na lista do Admin (LC 116), e a nota usa esse código, já preenchido na etapa fiscal e ao emitir a partir de um orçamento. Se os serviços tiverem códigos diferentes, aparece um aviso (a nota leva um código só; regra A CONFIRMAR com o contador). Substitui a identificação pela assistente.',
    screens: ['nota-nova-padrao'],
  },
  {
    id: 'nf-lista', title: 'Lista e detalhe de notas (RF702)',
    text: 'Situações como na Nivelo: Em processamento (PENDING, aviso), Autorizada (ISSUED, sucesso), Rejeitada (REJECTED, erro, com o motivo da prefeitura e “Corrigir e emitir de novo”) e Cancelada (CANCELLED, erro). Denegada fica de fora (só existe em NF-e). PDF, XML e código de verificação só em autorizada e cancelada; cancelar só em autorizada. Filtros: situação e período, mais busca. Dados fictícios. O detalhe de exemplo mostra sempre a mesma nota (a rota não recebe id nesta versão). Substituição de NF está fora do escopo (RGN004), não há tela.',
    screens: ['notas-lista', 'notas-vazia', 'notas-sem-resultado', 'nota-detalhe'],
  },
  {
    id: 'nf-cancelar', title: 'Cancelar NFS-e (RF704)',
    text: 'Ação destrutiva com Dialog de confirmação. O cancelamento vai ao provedor por API e só funciona se o município suportar; quando não suporta, mostrar o aviso e orientar a procurar a prefeitura. Pergunta aberta: dá para saber isso ANTES do clique (esconder o botão) ou só pela resposta da API? A tela atual assume só pela resposta.',
    screens: ['nota-detalhe-cancelar', 'nota-detalhe-sem-api', 'nota-detalhe-cancelada', 'nota-detalhe-varios-servicos'],
  },
  {
    id: 'fat-bloqueado', title: 'Faturamento: itens bloqueados na spec (RF501/RF502)',
    text: 'Os dois RF estão como "block" no backlog: RGN001 (pedido sem NF x orçamento com "integra com NF" desligado) e quais fontes compõem o extrato (NF emitidas + registros manuais) não foram definidos. PROPOSTA de design (ainda não validada): a tela repete os cartões do Início (Faturamento com limite e Orçamentos aprovados) e o extrato lista orçamentos aprovados, com ou sem nota, no desenho da lista de Orçamentos. Não se chama "extrato de receitas" para não passar a ideia de que não emitir nota é aceito. Validar antes de construir.',
    screens: ['faturamento'],
  },
  {
    id: 'fat-limite', title: 'Limite do MEI e avisos',
    text: 'Limite parametrizável no Painel Admin (exemplo: R$ 81.000,00). Aviso amarelo a partir de 70% e vermelho a partir de 90% (limiares do pedido, fora da spec). O Progress já muda de cor nesses pontos. Acumulado do ano e extrato são fictícios. Notas canceladas não deveriam somar: confirmar a regra.',
    screens: ['faturamento', 'faturamento-baixo', 'faturamento-critico'],
  },
  {
    id: 'deb-consulta', title: 'Consulta de débitos (RF901)',
    text: 'Consulta via API SERPRO por CNPJ (MEI) ou CPF (empregador); disponibilidade e escopo a validar pelo Gabriel (RGN003). O app só consulta e redireciona: parcelamento e pagamento são feitos fora (RGN001). Links são do e-CAC (Receita) e do Regularize (PGFN); no e-CAC o usuário entra com certificado ou gov.br (RGN002). O valor do débito não aparece porque a spec não diz que a API o retorna.',
    screens: ['debitos', 'debitos-consultando', 'debitos-receita', 'debitos-pgfn', 'debitos-ambos', 'debitos-erro'],
  },
  {
    id: 'deb-origem', title: 'Dois órgãos, links distintos (RGN004)',
    text: 'O app identifica a origem do débito (Receita Federal e/ou PGFN) e mostra um cartão e um link para cada. A API deve informar a origem.',
    screens: ['debitos-receita', 'debitos-pgfn', 'debitos-ambos'],
  },
  {
    id: 'deb-inscricao', title: 'Dados da inscrição em Dívida Ativa (PROPOSTA)',
    text: 'O cartão da PGFN mostra os dados da inscrição como no portal da Receita/PGFN: número da inscrição, situação, processo, data de inscrição, tipo de devedor, devedor principal, tributo e PFN responsável. Os valores da tela são FICTÍCIOS e os campos dependem do que a API devolver: confirmar com o Gabriel o retorno real da consulta (RGN003). O cartão da Receita Federal segue só com o link para o e-CAC porque ainda não sabemos quais dados a consulta traz para esse órgão. O botão continua dizendo para onde leva e o que faz (RGN001).',
    screens: ['debitos-pgfn', 'debitos-ambos'],
  },
  {
    id: 'deb-assistente', title: 'Link para o Assistente nos débitos (PROPOSTA)',
    text: 'O aviso de débito traz o link "Tirar dúvidas sobre pagamento e parcelamento com o Assistente", que abre o Assistente. As respostas da demonstração são fictícias: o app não paga nem parcela, só orienta e aponta o e-CAC ou o Regularize.',
    screens: ['debitos-receita', 'debitos-pgfn', 'debitos-ambos', 'debitos-empregador'],
  },
  {
    id: 'deb-receita-dados', title: 'Dados do débito na Receita Federal (PROPOSTA)',
    text: 'Cada débito vira um bloco com o saldo devedor atualizado em destaque e, em grade: código de receita, período de apuração, vencimento, valor original e multa e juros. O que a consulta não trouxer não aparece. Valores e códigos são FICTÍCIOS; confirmar com o Gabriel o que a API devolve (RGN003). Situação: Em aberto ou Suspenso. Parcelamento e a lista de parcelas ficam fora por enquanto (a tela de parcelas foi retirada).',
    screens: ['debitos-receita', 'debitos-ambos', 'debitos-empregador'],
  },
  {
    id: 'deb-perfil', title: 'Débitos para os dois perfis',
    text: 'Disponível para MEI e empregador CPF. A tela usa CNPJ ou CPF conforme o perfil. ATENÇÃO: o menu do app para quem é só empregador (Shell) hoje não tem o item Débitos; a spec manda incluir (Folha, Débitos, Assinatura e Minha conta).',
    screens: ['debitos-empregador'],
  },
  {
    id: 'nf-rejeitadas-primeiro', title: 'Notas rejeitadas primeiro e Corrigir nota (PROPOSTA)',
    text: 'Na lista, as notas rejeitadas pela prefeitura aparecem sempre no topo, antes das demais (que seguem da mais recente para a mais antiga), e têm a ação Corrigir nota. Cancelar vale para nota autorizada, em processamento e rejeitada, sempre com confirmação. Rejeitada: nada foi emitido, então o cancelamento é só do OltPlan e a nota fica Cancelada, sem número nem arquivos. Em processamento: o app pede à prefeitura para interromper a emissão (comportamento a confirmar com o provedor; se a nota for autorizada antes, segue o cancelamento normal). Baixar PDF e XML vale só para nota que chegou a ser emitida (autorizada ou cancelada com número). SIMULAÇÃO: Corrigir abre a emissão em branco; no produto deve abrir já preenchida com os dados da nota rejeitada. No detalhe em desktop não há mais o botão Voltar para as notas (o caminho de volta é o menu e o caminho de pão); no celular ele continua.',
    screens: ['notas', 'nota-detalhe-rejeitada'],
  },
  {
    id: 'nf-corrigir-nota', title: 'Corrigir nota rejeitada: página única preenchida (PROPOSTA)',
    text: 'Corrigir nota (na lista ou no detalhe) abre uma página só, sem etapas, com todos os dados da nota rejeitada já preenchidos e um aviso fixo no topo com o motivo que a prefeitura devolveu, para a pessoa ir direto ao campo com problema. Ela pode editar qualquer campo (não há como garantir que só o campo com problema fique habilitado). DEV: confirmar se a rejeição devolve um código e um texto, e se a nota corrigida substitui a rejeitada (some da lista) ou convive com ela. SIMULAÇÃO: o cliente e o serviço são achados pelo documento e pelo nome.',
    screens: ['nota-nova-corrigir'],
  },
  {
    id: 'fat-previsao', title: 'Previsão até dezembro (PROPOSTA, DEV CONFIRMAR)',
    text: 'Gráfico de linha só na tela Faturamento (não aparece na Início): faturamento acumulado mês a mês, continuação tracejada no ritmo atual e linha do limite. Conta usada: média dos meses já fechados vezes os meses que faltam, sem sazonalidade, e a tela avisa que é uma estimativa. DEV CONFIRMAR: (1) se o mês corrente entra na média ou só os meses fechados; (2) como tratar quem abriu o MEI no meio do ano (o limite é proporcional aos meses de atividade, a definir com o contador); (3) de onde vem o faturamento por mês (hoje: notas autorizadas do CNPJ do MEI). SIMULAÇÃO: cada cenário usa um mês de referência diferente só para mostrar as faixas; as outras telas seguem em dezembro de 2026.',
    screens: ['faturamento', 'faturamento-baixo', 'faturamento-critico', 'faturamento-acima100', 'faturamento-acima120'],
  },
  {
    id: 'fat-faixas', title: 'Avisos do limite por faixa (PROPOSTA, DEV CONFIRMAR)',
    text: 'Os avisos aparecem onde o aviso já existia: no topo de Faturamento (todas as faixas) e na Início (a partir de 90%). Faixas: 70% (atenção), 90% (alerta), 100% a 120% (estourou) e acima de 120% (estourou em mais de 20%). Os dois textos acima de 100% dizem que o limite estourou; a diferença é que acima de 120% o texto avisa que o enquadramento como MEI pode mudar. A barra de progresso mostra "limite estourado" a partir de 100%. Só avisa: nada é bloqueado, inclusive a emissão de notas. Acima de 100%, o texto reforça que a pessoa deve continuar emitindo nota de tudo que prestar, para não soar como incentivo a deixar de emitir. DEV CONFIRMAR com o contador: a regra de cada faixa (excesso de até 20% e acima de 20% têm tratamentos diferentes) e o texto final. Também a notificação por faixa (RNF006).',
    screens: ['faturamento', 'faturamento-critico', 'faturamento-acima100', 'faturamento-acima120'],
  },
  {
    id: 'dctf-escopo', title: 'Equipe → Guias → aba DCTFWeb: acompanhamento, sem DARF (REGRA DA CONTABILIDADE)',
    text: 'A DCTFWeb deixou de ser página de Fiscal: é uma aba de Equipe → Guias (DAE, DCTFWeb e FGTS Digital), porque nasce da folha e se paga no DAE. O menu Fiscal vai direto para Notas fiscais, no desktop e no celular (sem tela de entrada). A aba DCTFWeb só existe para o MEI com funcionário; o doméstico não tem DCTFWeb (o recolhimento dele é pelo DAE do eSocial Doméstico). REGRA: o MEI com empregado NÃO gera DARF nem guia no FGTS Digital mês a mês. A DCTFWeb do MEI é gerada e transmitida AUTOMATICAMENTE a partir do eSocial, quando a folha é encerrada (S-1299), e tudo é pago numa guia única, o DAE do eSocial (INSS do empregado, INSS patronal de 3%, FGTS mensal de 8% e IRRF do empregado, quando houver), com vencimento no dia 20 do mês seguinte (antecipado se não for dia útil). Por isso a tela é só de acompanhamento: lista por ano (período, categoria, situação, débitos, data da transmissão e "Pelo DAE") e detalhe com os débitos por código de receita. NÃO há emitir DARF, baixar DARF nem botão de transmitir: a DCTFWeb do MEI não depende de ação da pessoa, e o card Pagamento leva à aba DAE. O OltPlan não recalcula tributo, não tem campo para o usuário digitar valor e não guarda senha do gov.br. VALORES: todos os dados são de exemplo; os códigos de receita são ILUSTRATIVOS.',
    screens: ['guias', 'dctfweb-detalhe'],
  },
  {
    id: 'dctf-integracao', title: 'DCTFWeb: o que depende de integração (NADA É REAL NESTE PROTÓTIPO)',
    text: 'Nenhuma operação desta tela tem integração implementada. A confirmar com a integração (o projeto já consulta débitos via API SERPRO, ver nota de Débitos; conferir se o contrato cobre a DCTFWeb): (1) consultar declarações e sua situação; (2) consultar débitos por código de receita. A emissão de DARF e a transmissão manual foram retiradas: para o MEI, a DCTFWeb segue automática a partir do eSocial e o pagamento é pelo DAE. Qualquer operação que a integração não ofereça deve virar um redirecionamento ao serviço oficial, nunca uma simulação.',
    screens: ['guias', 'dctfweb-detalhe', 'dctfweb-sem-autorizacao'],
  },
  {
    id: 'dctf-origem', title: 'DCTFWeb: dependência da folha e do eSocial',
    text: 'A declaração só existe depois que a folha é encerrada no eSocial e processada pela Receita. Por isso há o estado "Aguardando processamento" (folha enviada ao eSocial, a DCTFWeb ainda não recebeu; sem valores). Depois ela fica "Ativa" (gerada e transmitida automaticamente) ou "Retificada" (substituída por outra, só histórico). O OltPlan não cria um segundo cálculo de folha: os débitos vêm todos do eSocial e o link Ver folha de pagamento leva à folha existente. DEV CONFIRMAR: nomes oficiais das situações e categorias que a integração devolve, e se o MEI pode ter declaração por outras origens (EFD-Reinf, MIT), que o desenho atual não considera.',
    screens: ['dctfweb-det-aguardando', 'dctfweb-det-retificada'],
  },
  {
    id: 'dctf-perfis', title: 'DCTFWeb: variantes por perfil',
    text: 'MEI sem funcionário: não vê a aba (a área Guias inteira explica que precisa de um funcionário cadastrado e leva ao cadastro). MEI com funcionário: lista e detalhe de acompanhamento, com o pagamento sempre pelo DAE, em Guias. Empregador doméstico (só empregador): a página DCTFWeb não aparece para ele; o recolhimento é pelo DAE do eSocial Doméstico, em Guias. Quem tem MEI e empregador doméstico vê a página pelo perfil MEI. DEV CONFIRMAR com o escritório se o doméstico chega a ter alguma declaração.',
    screens: ['dctfweb'],
  },
  {
    id: 'dctf-acesso', title: 'DCTFWeb: acesso à Receita Federal (sem guardar credenciais)',
    text: 'Um momento pede sair do OltPlan: autorizar o OltPlan a consultar a DCTFWeb (estado "Autorização insuficiente"), dado pela pessoa no e-CAC. Antes de sair, uma janela explica o que vai acontecer e que a entrada é por certificado digital ou conta gov.br; o OltPlan nunca vê nem guarda senha. Modelo de autorização (procuração eletrônica, certificado) a definir com a integração, como na autorização do FGTS Digital em Guias. Falha de consulta tem estado próprio com Tentar de novo.',
    screens: ['dctfweb-sem-autorizacao', 'dctfweb-erro'],
  },
];
