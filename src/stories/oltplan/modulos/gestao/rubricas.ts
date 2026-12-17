/**
 * Rubricas que a pessoa pode acrescentar na remuneração do mês (vencimentos e descontos).
 * Nomes, códigos e explicações vêm do Anexo 1 (Tabela de Rubricas e Incidências) do Manual do Empregador Doméstico do eSocial, versão 13/08/2026.
 * Ficam de fora as rubricas que o sistema calcula sozinho (salário, INSS, IR), as de rescisão, as pagas pelo INSS e as de retroativos.
 * Gerado a partir do manual; confirmar com a cliente quais rubricas o MEI também usa.
 */
export type Rubrica = { codigo: string; nome: string; tipo: 'vencimento' | 'desconto'; info: string };
export const RUBRICAS: Rubrica[] = [
  {
    "codigo": "eSocial1100",
    "nome": "Horas extras",
    "tipo": "vencimento",
    "info": "Valor referente às horas trabalhadas além da jornada contratada acrescidas de percentual, nunca inferior a 50%."
  },
  {
    "codigo": "eSocial1101",
    "nome": "Horas extras noturnas",
    "tipo": "vencimento",
    "info": "Valor referente às horas extras trabalhadas em período noturno acrescidas de percentual, nunca inferior a 50%."
  },
  {
    "codigo": "eSocial1102",
    "nome": "Horas extras em dobro",
    "tipo": "vencimento",
    "info": "Valor referente ao dobro das horas extras, em razão de trabalho em DSR realizado além da jornada diária normal."
  },
  {
    "codigo": "eSocial1103",
    "nome": "Horas extras noturnas em dobro",
    "tipo": "vencimento",
    "info": "Valor referente ao dobro das horas extras noturnas, em razão de trabalho em DSR realizado além da jornada diária normal."
  },
  {
    "codigo": "eSocial1120",
    "nome": "Horas extras - Banco de Horas",
    "tipo": "vencimento",
    "info": "Valor referente às horas extras, inicialmente destinadas para o banco de horas, e que não foram compensadas."
  },
  {
    "codigo": "eSocial1130",
    "nome": "Adicional noturno",
    "tipo": "vencimento",
    "info": "Valor referente ao adicional por trabalho realizado em período noturno, nunca inferior a 20% do valor da hora normal para trabalhador urbano/doméstico e a 25% para trabalhador rural."
  },
  {
    "codigo": "eSocial1131",
    "nome": "Adicional noturno em dobro",
    "tipo": "vencimento",
    "info": "Valor referente ao dobro do adicional noturno, em razão de trabalho em período noturno realizado em DSR."
  },
  {
    "codigo": "eSocial1140",
    "nome": "Intervalo para repouso e alimentação, quando não concedido integralmente",
    "tipo": "vencimento",
    "info": "Valor referente à remuneração do intervalo para repouso e alimentação, quando não concedido integralmente, acrescida de percentual nunca inferior a 50%."
  },
  {
    "codigo": "eSocial1150",
    "nome": "Intervalo entre duas jornadas de trabalho, quando não concedido integralmente",
    "tipo": "vencimento",
    "info": "Valor referente à remuneração das horas não concedidas do intervalo mínimo entre duas jornadas de trabalho, acrescida de percentual nunca inferior a 50%."
  },
  {
    "codigo": "eSocial1200",
    "nome": "DSR - Descanso Semanal Remunerado",
    "tipo": "vencimento",
    "info": "Valor referente ao salário dos dias de descanso semanal e feriados do mês pago ao empregado contratado por hora, dia ou semana, ou referente ao DSR devido na rescisão quando da última semana integralmente trabalhada pelo empregado contratado por mês ou quinzena."
  },
  {
    "codigo": "eSocial1210",
    "nome": "DSR - Descanso Semanal Remunerado - sobre Horas Extras",
    "tipo": "vencimento",
    "info": "Valor referente ao reflexo das horas extras devidas no mês sobre o DSR."
  },
  {
    "codigo": "eSocial1211",
    "nome": "DSR - Descanso Semanal Remunerado - sobre Adicional Noturno",
    "tipo": "vencimento",
    "info": "Valor referente ao reflexo do adicional noturno devido no mês sobre o DSR."
  },
  {
    "codigo": "eSocial1212",
    "nome": "DSR - Descanso Semanal Remunerado - sobre Adicional de Viagem do empregado doméstico",
    "tipo": "vencimento",
    "info": "Valor referente ao reflexo do adicional de viagem do empregado doméstico devido no mês sobre o DSR."
  },
  {
    "codigo": "eSocial1220",
    "nome": "Descanso Semanal e/ou feriado trabalhados",
    "tipo": "vencimento",
    "info": "Valor referente ao dobro do salário, relativo ao trabalho não compensado prestado em dias de descanso semanal e feriados."
  },
  {
    "codigo": "eSocial1340",
    "nome": "Adicional de viagem do empregado doméstico",
    "tipo": "vencimento",
    "info": "Valor referente ao adicional de viagem do empregado doméstico, nunca inferior a 25% do valor da hora normal."
  },
  {
    "codigo": "eSocial1350",
    "nome": "Outros adicionais",
    "tipo": "vencimento",
    "info": "Valor referente a outros adicionais não previstos nos itens anteriores."
  },
  {
    "codigo": "eSocial1410",
    "nome": "Gratificações",
    "tipo": "vencimento",
    "info": "Valor referente a gratificações pagas ao trabalhador."
  },
  {
    "codigo": "eSocial1550",
    "nome": "Vale-Transporte - Adiantamento pago em dinheiro",
    "tipo": "vencimento",
    "info": "Valor pago antecipadamente ao empregado, em dinheiro, para custeio das passagens decorrentes do deslocamento residência- trabalho e vice-versa. 167 NOME TIPO M - Mensal 13 - 13º Salário R - Rescisória BASE DE CÁLCULO *"
  },
  {
    "codigo": "eSocial1620",
    "nome": "Abono legal",
    "tipo": "vencimento",
    "info": "Valor referente às importâncias relativas a título de ganhos eventuais e a abonos expressamente desvinculados do salário, por força da lei."
  },
  {
    "codigo": "eSocial1720",
    "nome": "Salário família",
    "tipo": "vencimento",
    "info": "Valor referente ao benefício previdenciário devido em virtude da faixa salarial e do número de filhos ou equiparados menores de 14 anos, ou inválidos de qualquer idade."
  },
  {
    "codigo": "eSocial1721",
    "nome": "Diferença de Salário-família retroativo",
    "tipo": "vencimento",
    "info": "Valor referente à diferença de Salário-família relativa a mês(es) anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial1730",
    "nome": "Salário- família – Complemento",
    "tipo": "vencimento",
    "info": "Valor excedente ao valor do salário-família fixado pela Previdência Social, pago pelo empregador."
  },
  {
    "codigo": "eSocial1800",
    "nome": "13º salário - Adiantamento",
    "tipo": "vencimento",
    "info": "Valor referente ao adiantamento do 13º salário, cujo pagamento deve ocorrer entre fevereiro e novembro."
  },
  {
    "codigo": "eSocial1810",
    "nome": "13º salário",
    "tipo": "vencimento",
    "info": "Valor referente à gratificação salarial, equivalente à remuneração do mês de dezembro, cujo pagamento deve ocorrer até 20 de dezembro."
  },
  {
    "codigo": "eSocial1820",
    "nome": "Diferença de reflexo da remuneração variável no 13º salário",
    "tipo": "vencimento",
    "info": "Valor referente ao 13° salário complementar, devido a diferenças apuradas no mês de dezembro e não consideradas na folha de 13° salário, cujo pagamento deve ocorrer até 10 de janeiro do ano seguinte."
  },
  {
    "codigo": "eSocial1840",
    "nome": "Insuficiência de Saldo",
    "tipo": "vencimento",
    "info": "Valor referente ao saldo devedor do recibo de pagamento ou do termo de rescisão, a fim de que o valor líquido não fique negativo."
  },
  {
    "codigo": "eSocial1900",
    "nome": "Adiantamento de férias",
    "tipo": "vencimento",
    "info": "Valor referente ao adiantamento da remuneração de férias, desconsiderado o terço constitucional."
  },
  {
    "codigo": "eSocial1901",
    "nome": "Adiantamento do adicional de 1/3 sobre férias",
    "tipo": "vencimento",
    "info": "Valor referente ao adiantamento da remuneração do terço constitucional de férias."
  },
  {
    "codigo": "eSocial1910",
    "nome": "Férias - Gozadas no mês",
    "tipo": "vencimento",
    "info": "Valor referente à remuneração a que o empregado faz jus na época da concessão de férias, desconsiderado o terço constitucional, proporcional aos dias de férias no mês."
  },
  {
    "codigo": "eSocial1920",
    "nome": "Férias - Adicional 1/3 sobre férias gozadas no mês",
    "tipo": "vencimento",
    "info": "Valor referente ao terço constitucional de férias gozadas no mês."
  },
  {
    "codigo": "eSocial1925",
    "nome": "Férias - Pagamento prorrogado - Adicional 1/3 sobre férias - MP 1.046/2021",
    "tipo": "vencimento",
    "info": "Valor referente ao terço constitucional de férias gozadas previsto pela Medida Provisória 1.046/2021 para pagamento até 20/12/2021. Competência máxima para utilizar: novembro/2021"
  },
  {
    "codigo": "eSocial1930",
    "nome": "Férias - Abono pecuniário de férias",
    "tipo": "vencimento",
    "info": "Valor referente à conversão em dinheiro de 1/3 dos dias de férias a que o empregado possui direito."
  },
  {
    "codigo": "eSocial1940",
    "nome": "Férias - Adicional 1/3 sobre abono pecuniário",
    "tipo": "vencimento",
    "info": "Valor referente ao terço constitucional de férias, incidente sobre o abono pecuniário de férias no mês."
  },
  {
    "codigo": "eSocial1945",
    "nome": "Férias - Pagamento prorrogado - Abono pecuniário de férias + 1/3 - MP 1.046/2021",
    "tipo": "vencimento",
    "info": "Valor referente à conversão em dinheiro de 1/3 dos dias a que o empregado possui direito e do seu terço constitucional de férias, incidente sobre o abono pecuniário de férias no mês, previsto pela Medida Provisória 1.046/2021 para pagamento até 20/12/2021. Competência máxima para utilizar: novembro/2021"
  },
  {
    "codigo": "eSocial1950",
    "nome": "Férias - O dobro na vigência do contrato",
    "tipo": "vencimento",
    "info": "Valor referente à dobra da remuneração de férias gozadas no mês, por terem sido concedidas após o prazo legal, inclusive o terço constitucional."
  },
  {
    "codigo": "eSocial1955",
    "nome": "Abono pecuniário de férias – O dobro na vigência do contrato",
    "tipo": "vencimento",
    "info": "Valor referente à dobra do abono pecuniário de férias, por ter sido concedido após o prazo legal, inclusive o terço constitucional."
  },
  {
    "codigo": "eSocial2000",
    "nome": "Ajuda Compensatória – MP 1.045/2021",
    "tipo": "vencimento",
    "info": "Ajuda compensatória paga pelo empregador ao empregado durante período de suspensão do contrato de trabalho ou redução proporcional de salário e jornada. Competência máxima para utilizar: novembro/2021"
  },
  {
    "codigo": "eSocial3508",
    "nome": "Diferença de férias gozadas",
    "tipo": "vencimento",
    "info": "Valor referente à diferença de férias, relativa a mês(es) atual ou anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial3509",
    "nome": "Diferença do adicional de 1/3 sobre férias gozadas",
    "tipo": "vencimento",
    "info": "Valor referente à diferença do terço constitucional de férias, relativa a mês(es) atual ou anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial3510",
    "nome": "Diferença de abono pecuniário de férias",
    "tipo": "vencimento",
    "info": "Valor referente à diferença de abono pecuniário de férias, desconsiderado o terço constitucional, relativa a mês(es) atual ou anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial3511",
    "nome": "Diferença do adicional de 1/3 sobre abono pecuniário",
    "tipo": "vencimento",
    "info": "Valor referente à diferença do terço constitucional de férias incidente sobre o abono pecuniário de férias, relativa a mês(es) atual ou anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial3512",
    "nome": "Diferença da dobra de férias na vigência do contrato",
    "tipo": "vencimento",
    "info": "Valor referente à diferença da dobra da remuneração de férias gozadas, inclusive o terço constitucional, relativa a mês(es) atual ou anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial3513",
    "nome": "Diferença da dobra de abono pecuniário de férias",
    "tipo": "vencimento",
    "info": "Valor referente à diferença da dobra do abono pecuniário de férias, inclusive o terço constitucional, relativa a mês(es) atual ou anterior(es), paga retroativamente."
  },
  {
    "codigo": "eSocial5029",
    "nome": "Desconto de adiantamento de férias e adicional de 1/3 no mês",
    "tipo": "desconto",
    "info": "Desconto referente ao pagamento das férias ocorrido no mês anterior, inclusive terço constitucional, proporcional aos dias de férias no mês."
  },
  {
    "codigo": "eSocial5030",
    "nome": "Desconto de adiantamento de férias e adicional de 1/3 no mês",
    "tipo": "desconto",
    "info": "Desconto referente ao pagamento das férias ocorrido no mês anterior, inclusive terço constitucional, proporcional aos dias de férias no mês."
  },
  {
    "codigo": "eSocial5031",
    "nome": "Desconto de pagamento de férias gozadas e abono pecuniário",
    "tipo": "desconto",
    "info": "Desconto referente ao pagamento de férias gozadas e abono pecuniário, inclusive respectivos terços constitucionais."
  },
  {
    "codigo": "eSocial5032",
    "nome": "Desconto de pagamento de férias gozadas/vendidas",
    "tipo": "desconto",
    "info": "Desconto referente ao pagamento de férias gozadas e abono pecuniário, inclusive respectivos terços constitucionais, em caso de antecipação de férias em período aquisitivo em curso."
  },
  {
    "codigo": "eSocial5035",
    "nome": "Estorno para prorrogação pgto. adicional de 1/3 de férias - MP 1.046/2021",
    "tipo": "desconto",
    "info": "Valor referente ao estorno do terço constitucional de férias gozadas previsto pela Medida Provisória 1.046/2021 para pagamento até 20/12/2021. Competência máxima para utilizar: dezembro/2021"
  },
  {
    "codigo": "eSocial5036",
    "nome": "Estorno para prorrogação pgto. abono pecuniário de férias + 1/3 - MP 1.046/2021",
    "tipo": "desconto",
    "info": "Valor referente ao estorno da conversão em dinheiro de 1/3 dos dias a que o empregado possui direito e do seu terço constitucional de férias, incidente sobre o abono pecuniário de férias no mês, previsto pela Medida Provisória 1.046/2021 para pagamento até 20/12/2021. Competência máxima para utilizar: dezembro/2021"
  },
  {
    "codigo": "eSocial5040",
    "nome": "13º salário – Desconto do adiantamento",
    "tipo": "desconto",
    "info": "Desconto referente à antecipação do 13º salário, realizada entre os meses de fevereiro e novembro."
  },
  {
    "codigo": "eSocial5048",
    "nome": "13º salário complementar – Desconto",
    "tipo": "desconto",
    "info": "Desconto referente ao 13° salário complementar, devido a diferenças apuradas no mês de dezembro e não consideradas na folha de 13º salário."
  },
  {
    "codigo": "eSocial5050",
    "nome": "Atrasos",
    "tipo": "desconto",
    "info": "Desconto referente às horas/minutos de atraso do empregado no mês."
  },
  {
    "codigo": "eSocial5060",
    "nome": "Faltas",
    "tipo": "desconto",
    "info": "Desconto referente aos dias de falta do empregado no mês."
  },
  {
    "codigo": "eSocial5070",
    "nome": "DSR sobre faltas e atrasos",
    "tipo": "desconto",
    "info": "Desconto referente ao salário dos dias de descanso semanal e feriados do mês quando, sem justo motivo, a jornada da semana anterior não for integralmente cumprida."
  },
  {
    "codigo": "eSocial5090",
    "nome": "Vale-Transporte – Desconto",
    "tipo": "desconto",
    "info": "Desconto referente à participação do empregado no custeio do vale-transporte (até 6% do salário contratual, limitado ao valor do benefício pago)."
  },
  {
    "codigo": "eSocial5095",
    "nome": "Vale-Transporte - Devolução de valor pago a maior",
    "tipo": "desconto",
    "info": "Restituição de vale-transporte em virtude de concessão do benefício em valor maior que o devido."
  },
  {
    "codigo": "eSocial5098",
    "nome": "Desconto do adiantamento de salário",
    "tipo": "desconto",
    "info": "Desconto referente a adiantamento salarial."
  },
  {
    "codigo": "eSocial5099",
    "nome": "Desconto de Férias - Antecipação de pagamento",
    "tipo": "desconto",
    "info": "Desconto referente às férias pagas no mês anterior."
  },
  {
    "codigo": "eSocial5140",
    "nome": "Danos causados pelo empregado – Desconto",
    "tipo": "desconto",
    "info": "Desconto referente ao reparo de danos e prejuízos causados pelo empregado."
  },
  {
    "codigo": "eSocial5150",
    "nome": "Previdência privada – Desconto",
    "tipo": "desconto",
    "info": "Desconto referente à participação do empregado no custeio do plano de previdência privada."
  },
  {
    "codigo": "eSocial5160",
    "nome": "Seguro de vida – Desconto",
    "tipo": "desconto",
    "info": "Desconto referente à participação do empregado no custeio do seguro de vida."
  },
  {
    "codigo": "eSocial5166",
    "nome": "Assistência Médica e/ou Odontológica – Desconto (empregado doméstico)",
    "tipo": "desconto",
    "info": "Desconto referente à participação do empregado doméstico no custeio dos planos de assistência médico-hospitalar e/ou odontológica."
  },
  {
    "codigo": "eSocial5170",
    "nome": "Habitação (empregado doméstico)",
    "tipo": "desconto",
    "info": "Desconto referente à participação do empregado doméstico no custeio da habitação, desde que a moradia seja em local diverso da prestação de serviço. 170 171 NOME TIPO M - Mensal 13 - 13º Salário R - Rescisória BASE DE CÁLCULO *"
  },
  {
    "codigo": "eSocial5183",
    "nome": "Compensação de provisão de INSS no mês – Férias",
    "tipo": "desconto",
    "info": "Valor referente à compensação da contribuição previdenciária já descontada no recibo de férias, proporcional aos dias de férias no mês. 169 NOME TIPO M - Mensal 13 - 13º Salário R - Rescisória BASE DE CÁLCULO *"
  }
];
