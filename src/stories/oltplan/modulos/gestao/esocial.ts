/**
 * Opções do cadastro do trabalhador no eSocial (evento S-2200), como nas telas de referência enviadas pela cliente.
 * Os códigos seguem as tabelas do eSocial; os textos de apoio do tipo de jornada são PROVISÓRIOS (a cliente vai mandar).
 */
const op = (pares: Array<[string, string]>) => pares.map(([value, texto]) => ({ value, label: `${value} · ${texto}` }));

export const SEXO = [{ value: 'F', label: 'F · Feminino' }, { value: 'M', label: 'M · Masculino' }];

export const RACA_COR = op([['1', 'Branca'], ['2', 'Preta'], ['3', 'Parda'], ['4', 'Amarela'], ['5', 'Indígena'], ['6', 'Não informado']]);

export const ESTADO_CIVIL = op([['1', 'Solteiro(a)'], ['2', 'Casado(a)'], ['3', 'Divorciado(a)'], ['4', 'Separado(a)'], ['5', 'Viúvo(a)']]);

export const GRAU_INSTRUCAO = op([
  ['01', 'Analfabeto'],
  ['02', 'Até o 5º ano incompleto do ensino fundamental'],
  ['03', '5º ano completo do ensino fundamental'],
  ['04', 'Do 6º ao 9º ano do ensino fundamental incompleto'],
  ['05', 'Ensino fundamental completo'],
  ['06', 'Ensino médio incompleto'],
  ['07', 'Ensino médio completo'],
  ['08', 'Educação superior incompleta'],
  ['09', 'Educação superior completa'],
  ['10', 'Pós-graduação completa'],
]);

/** Alguns países da tabela do eSocial (lista completa vem da API). */
export const PAISES = op([
  ['105', 'Brasil'], ['063', 'Argentina'], ['097', 'Bolívia'], ['169', 'Colômbia'], ['341', 'Haiti'], ['586', 'Paraguai'],
  ['589', 'Peru'], ['607', 'Portugal'], ['845', 'Uruguai'], ['850', 'Venezuela'],
]);

export const DEFICIENCIAS = [
  { id: 'fisica', label: 'Deficiência física' },
  { id: 'visual', label: 'Deficiência visual' },
  { id: 'auditiva', label: 'Deficiência auditiva' },
  { id: 'mental', label: 'Deficiência mental' },
  { id: 'intelectual', label: 'Deficiência intelectual' },
  { id: 'reabilitado', label: 'Reabilitado ou readaptado' },
] as const;

export const CATEGORIAS = op([
  ['101', 'Empregado: geral'],
  ['103', 'Empregado: aprendiz'],
  ['104', 'Empregado: doméstico'],
  ['105', 'Empregado: contrato a termo (Lei 9.601/1998)'],
  ['111', 'Empregado: contrato de trabalho intermitente'],
]);

export const REGIME_PREVIDENCIARIO = op([
  ['1', 'Regime Geral de Previdência Social (RGPS)'],
  ['2', 'Regime Próprio de Previdência Social (RPPS)'],
  ['3', 'Regime de previdência social no exterior'],
]);

const comDescricao = (lista: Array<{ value: string; label: string }>, textos: Record<string, string>) => lista.map((o) => ({ ...o, description: textos[o.value] }));

export const TIPO_ADMISSAO = comDescricao(op([
  ['1', 'Admissão'],
  ['2', 'Transferência de empresa do mesmo grupo econômico ou entre órgãos do mesmo ente federativo'],
  ['3', 'Transferência de empresa consorciada ou de consórcio'],
  ['4', 'Transferência por motivo de sucessão, incorporação, cisão ou fusão'],
  ['6', 'Mudança de CPF'],
  ['7', 'Transferência quando a empresa sucedida é considerada inapta por inexistência de fato'],
]), {
  '1': 'Contratação normal: o colaborador está começando agora. Use na maioria dos casos',
  '2': 'Veio transferido de outra empresa do mesmo grupo, mantendo o contrato',
  '3': 'Veio transferido de uma empresa do mesmo consórcio',
  '4': 'Veio de uma empresa que foi comprada, incorporada, dividida ou unida a esta (sucessão)',
  '6': 'O colaborador trocou de CPF: o contrato é o mesmo, só muda o número',
  '7': 'Veio de empresa sucedida que a Receita considerou inexistente de fato',
});

export const INDICATIVO_ADMISSAO = op([['1', 'Normal'], ['2', 'Decorrente de ação fiscal'], ['3', 'Decorrente de decisão judicial']]);

export const MES_DATA_BASE = op([
  ['01', 'Janeiro'], ['02', 'Fevereiro'], ['03', 'Março'], ['04', 'Abril'], ['05', 'Maio'], ['06', 'Junho'],
  ['07', 'Julho'], ['08', 'Agosto'], ['09', 'Setembro'], ['10', 'Outubro'], ['11', 'Novembro'], ['12', 'Dezembro'],
]);

/** Unidade de pagamento (tabela 14 do eSocial). */
export const UNIDADE_PAGAMENTO = comDescricao(op([
  ['1', 'Por hora'], ['2', 'Por dia'], ['3', 'Por semana'], ['4', 'Por quinzena'], ['5', 'Por mês'], ['6', 'Por tarefa'], ['7', 'Não aplicável (salário exclusivamente variável)'],
]), {
  '1': 'O salário informado é o valor de UMA hora (horista)',
  '2': 'Valor de UM dia de trabalho (diarista)',
  '3': 'Valor da semana',
  '4': 'Valor de 15 dias',
  '5': 'Salário mensal. É o caso mais comum',
  '6': 'Paga por peça ou serviço feito',
  '7': 'Não tem salário fixo, só variável (ex.: só comissão). Pede a descrição do salário variável',
});

/** Tempo parcial: rótulos do eSocial + texto de apoio PROVISÓRIO, como no tipo da jornada. */
export const TEMPO_PARCIAL: Array<{ value: string; label: string; description: string }> = ([
  ['0', 'Não é contrato em tempo parcial', 'Jornada normal, de até 44 horas por semana'],
  ['1', 'Limitado a 25 horas semanais', 'Tempo parcial de até 25 horas por semana'],
  ['2', 'Limitado a 30 horas semanais', 'Tempo parcial de até 30 horas por semana, sem hora extra'],
  ['3', 'Limitado a 26 horas semanais', 'Tempo parcial de até 26 horas por semana, com até 6 horas extras'],
] as Array<[string, string, string]>).map(([value, texto, description]) => ({ value, label: `${value} · ${texto}`, description }));

/**
 * CBO (Classificação Brasileira de Ocupações): lista CURTA DE EXEMPLO, com ocupações comuns em MEI e em casa.
 * A lista completa (milhares de ocupações) vem da tabela oficial; o campo é pesquisável por nome ou código.
 */
export const CBOS = ([
  ['512105', 'Empregado doméstico nos serviços gerais'], ['512110', 'Empregado doméstico arrumador'], ['512115', 'Empregado doméstico faxineiro'],
  ['512120', 'Empregado doméstico diarista'], ['516205', 'Babá'], ['516210', 'Cuidador de idosos'], ['516215', 'Cuidador em saúde'], ['513205', 'Cozinheiro geral'],
] as Array<[string, string]>).map(([value, texto]) => ({ value, label: `${value.slice(0, 4)}-${value.slice(4)} · ${texto}` }));

export const NATUREZA_ATIVIDADE = comDescricao(op([['1', 'Trabalho urbano'], ['2', 'Trabalho rural']]), {
  '1': 'Comércio, indústria, serviços, escritório. Caso usual',
  '2': 'Lavoura, criação de animais, atividade agropecuária (Lei 5.889/73)',
});

export const REGIME_JORNADA = op([
  ['1', 'Submetido a horário de trabalho (Cap. II da CLT)'],
  ['2', 'Atividade externa (inciso I do art. 62 da CLT)'],
  ['3', 'Funções do inciso II do art. 62 da CLT'],
  ['4', 'Teletrabalho (inciso III do art. 62 da CLT)'],
]);

/** Tipo da jornada: rótulo do eSocial + texto de apoio de cada opção (tooltips_eSocial). */
export const TIPO_JORNADA: Array<{ value: string; label: string; description: string }> = ([
  ['2', 'Jornada 12 x 36', '12x36: trabalha 12 horas seguidas e descansa 36 horas'],
  ['3', 'Horário diário fixo e folga variável', 'Horário igual todo dia, mas a folga muda de dia (escala)'],
  ['4', 'Horário diário fixo e folga fixa (no domingo)', 'Horário igual todo dia e folga sempre no domingo. Comum em escritório e comércio'],
  ['5', 'Horário diário fixo e folga fixa (exceto no domingo)', 'Horário igual todo dia e folga sempre num dia fixo que não é domingo'],
  ['6', 'Horário diário fixo e folga fixa em outro dia, com folga adicional periódica no domingo', 'Horário igual, folga fixa num dia da semana e, de tempos em tempos, folga também no domingo'],
  ['7', 'Turno ininterrupto de revezamento', 'Turnos que mudam (manhã, tarde, noite) sem parar a produção (indústria)'],
  ['9', 'Demais tipos de jornada', 'Qualquer outra jornada que não se encaixa nas opções. Descreva no campo de descrição'],
  ['14', 'Um DSR sempre no domingo e o outro em dia variável', 'Duas folgas por semana: uma sempre no domingo e outra em dia que muda'],
  ['17', 'Dois DSR em dias variáveis, nunca coincidentes com o domingo', 'Duas folgas em dias que mudam, nunca no domingo'],
  ['19', 'Regime compensatório diferente do 5x2, com média mínima de duas folgas semanais', 'Escala de compensação diferente do 5x2, prevista em acordo ou convenção, com pelo menos 2 folgas por semana em média'],
] as Array<[string, string, string]>).map(([value, texto, description]) => ({ value, label: `${value} · ${texto}`, description }));

/** Tipo do dependente (tabela 07 do eSocial). */
export const TIPO_DEPENDENTE = op([
  ['01', 'Cônjuge'],
  ['02', 'Companheiro(a) com quem tenha filho ou viva há mais de 5 anos, ou com união estável'],
  ['03', 'Filho(a) ou enteado(a)'],
  ['04', 'Filho(a) ou enteado(a) universitário(a) ou em escola técnica de 2º grau'],
  ['06', 'Irmão(ã), neto(a) ou bisneto(a) sem arrimo dos pais, de quem tenha a guarda judicial'],
  ['09', 'Pais, avós e bisavós'],
  ['10', 'Menor pobre de quem tenha a guarda judicial'],
  ['11', 'Pessoa absolutamente incapaz, de quem seja tutor ou curador'],
  ['12', 'Ex-cônjuge'],
  ['99', 'Agregado ou outros'],
]);

export const rotuloDe = (lista: Array<{ value: string; label: string }>, v: string) => lista.find((o) => o.value === v)?.label ?? '';

/**
 * Motivos de afastamento temporário (tabela do eSocial), como na tela de referência da cliente.
 * A captura mostrava só parte da lista (de 01 a 25): os demais códigos faltam. A CONFERIR com a tabela completa.
 */
export const MOTIVOS_AFASTAMENTO = op([
  ['01', 'Acidente/doença do trabalho'],
  ['03', 'Acidente/doença não relacionada ao trabalho'],
  ['05', 'Afastamento/licença de servidor público ou militar prevista em estatuto, sem remuneração'],
  ['06', 'Aposentadoria por invalidez'],
  ['07', 'Acompanhamento - Licença para acompanhamento de membro da família enfermo'],
  ['10', 'Afastamento/licença de servidor público ou militar prevista em estatuto, com remuneração'],
  ['11', 'Cárcere'],
  ['12', 'Candidato a cargo eletivo - Lei 7.664/1988'],
  ['13', 'Cargo eletivo - Candidato a cargo eletivo - Art. 1º, inciso II, alínea "l", da Lei Complementar 64/1990'],
  ['15', 'Férias ou Recesso'],
  ['16', 'Licença remunerada'],
  ['17', 'Licença maternidade'],
  ['18', 'Licença maternidade - Prorrogação por 60 dias (Empresa Cidadã)'],
  ['19', 'Licença maternidade - Aborto não criminoso'],
  ['20', 'Licença maternidade - Cônjuge sobrevivente ou decorrente de adoção ou guarda judicial'],
  ['21', 'Licença não remunerada ou sem vencimento'],
  ['22', 'Mandato eleitoral'],
  ['24', 'Mandato sindical'],
  ['25', 'Mulher vítima de violência - Lei 11.340/2006'],
]);

/**
 * Motivos de desligamento: tabela do Mapeamento eSocial (S-2299, páginas 47 e 48), com os códigos e a redação resumida do mapeamento.
 * Só os que se aplicam a MEI e empregador doméstico: ficaram de fora servidor público, militar, aprendiz, transferência entre empresas,
 * mandato, agrupamento de contratos, contrato nulo e mudança de CPF (esta pede um campo a mais). O código 34 não existe no mapeamento.
 * DEV: a tabela completa vem do backend; confirmar com a contabilidade se algum dos omitidos precisa voltar.
 */
export const MOTIVOS_DESLIGAMENTO = op([
  ['01', 'Demissão por justa causa (falta grave do empregado)'],
  ['02', 'Demissão sem justa causa pela empresa'],
  ['03', 'A empresa encerrou antes do prazo um contrato com data para acabar (ex.: experiência)'],
  ['04', 'O empregado encerrou antes do prazo um contrato com data para acabar'],
  ['05', 'Culpa recíproca (reconhecida pela Justiça)'],
  ['06', 'O contrato com prazo chegou ao fim na data combinada (ex.: fim da experiência)'],
  ['07', 'Pedido de demissão: o empregado decidiu sair'],
  ['08', 'O empregado saiu por motivo previsto em lei (ex.: gestante em trabalho que faz mal à gravidez)'],
  ['09', 'O empregador pessoa física ou doméstico faleceu e o empregado optou por sair'],
  ['10', 'Falecimento do empregado'],
  ['14', 'Fechamento da empresa ou de parte dela, ou falecimento do empregador sem continuar a atividade'],
  ['17', 'Rescisão indireta: a Justiça reconheceu falta grave da empresa'],
  ['19', 'Aposentadoria por idade'],
  ['20', 'Aposentadoria por idade e tempo de contribuição'],
  ['26', 'Empresa paralisada por ato de autoridade (municipal, estadual ou federal)'],
  ['27', 'Força maior: acontecimento imprevisível que impede a continuidade (ex.: desastre)'],
  ['33', 'Acordo entre empresa e empregado (art. 484-A da CLT)'],
  ['35', 'Fim do contrato intermitente'],
  ['38', 'Aposentadoria (exceto por invalidez)'],
  ['47', 'Fechamento da empresa, de estabelecimento ou de parte das atividades'],
  ['48', 'Falecimento do empregador individual sem continuação da atividade'],
  ['49', 'Falecimento do empregador doméstico sem continuação da atividade'],
]);

/**
 * Motivos que dão direito a saque do FGTS (lista da contabilidade, nos códigos do Mapeamento eSocial): 02 sem justa causa; 17 rescisão indireta;
 * 03 rescisão antecipada pela empresa de contrato com prazo; 06 término de contrato com prazo; 05 culpa recíproca; 27 força maior;
 * 33 acordo (saque de até 80%); 48 e 49 falecimento do empregador individual ou doméstico sem continuidade.
 * Para o MEI, só neles o FGTS da rescisão e a multa de 40% saem pela guia (GFD) do FGTS Digital; nos demais (ex.: justa causa e pedido de
 * demissão) o FGTS da rescisão continua no DAE. DEV CONFIRMAR com a contabilidade: 09, 14 e 47 (falecimento do empregador com opção de sair e
 * fechamento da empresa) também costumam dar saque, mas não estavam na lista.
 */
export const MOTIVOS_COM_SAQUE = ['02', '03', '05', '06', '17', '27', '33', '48', '49'];
export const temDireitoASaque = (motivo: string) => MOTIVOS_COM_SAQUE.includes(motivo);
