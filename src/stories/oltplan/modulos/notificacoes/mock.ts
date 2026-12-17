/** Dados de exemplo das notificações (nada aqui é real). `destino` é o id da rota que a notificação abre. */
export type Grupo = 'Hoje' | 'Ontem' | 'Esta semana' | 'Anteriores';

export interface Notificacao {
  id: string;
  tipo: 'orcamento' | 'nota' | 'limite' | 'guia' | 'assinatura' | 'certificado' | 'ok';
  tom: 'info' | 'sucesso' | 'atencao' | 'erro';
  titulo: string;
  texto: string;
  quando: string;
  grupo: Grupo;
  lida: boolean;
  destino: string;
}

export const NOTIFICACOES_MEI: Notificacao[] = [
  { id: 'm1', tipo: 'orcamento', tom: 'sucesso', titulo: 'Orçamento 0042 aprovado', texto: 'Studio Aurora aprovou o orçamento. A nota fiscal foi enviada para emissão.', quando: 'Há 2 horas', grupo: 'Hoje', lida: false, destino: 'orcamento-detalhe' },
  { id: 'm2', tipo: 'nota', tom: 'sucesso', titulo: 'Nota fiscal 000128 emitida', texto: 'A nota de R$ 1.800,00 para Studio Aurora Ltda está pronta para baixar.', quando: 'Há 2 horas', grupo: 'Hoje', lida: false, destino: 'nota-detalhe' },
  { id: 'm3', tipo: 'limite', tom: 'atencao', titulo: 'Você usou 73% do limite anual', texto: 'Faltam R$ 22.100,00 para o limite do MEI neste ano.', quando: 'Ontem', grupo: 'Ontem', lida: false, destino: 'faturamento' },
  { id: 'm3a', tipo: 'limite', tom: 'atencao', titulo: 'Você chegou a 90% do limite anual', texto: 'Falta pouco para o limite do MEI neste ano. Veja a previsão até dezembro em Faturamento.', quando: 'Há 3 dias', grupo: 'Esta semana', lida: true, destino: 'faturamento' },
  { id: 'm3b', tipo: 'certificado', tom: 'atencao', titulo: 'Seu certificado digital vence em 30 dias', texto: 'O certificado A1 vence em 09/01/2027. Renove para continuar emitindo notas fiscais.', quando: 'Ontem', grupo: 'Ontem', lida: false, destino: 'certificado' },
  { id: 'm3c', tipo: 'guia', tom: 'atencao', titulo: 'Sua autorização do FGTS Digital vence em 13 dias', texto: 'Renove até 28/12/2026 para não interromper a consulta e a emissão das guias rescisórias.', quando: 'Hoje, 07:00', grupo: 'Hoje', lida: false, destino: 'guias' },
  { id: 'm4', tipo: 'guia', tom: 'info', titulo: 'Guia DAS vence em 3 dias', texto: 'A guia de dezembro vence dia 20. Veja o valor e pague em Débitos.', quando: 'Há 2 dias', grupo: 'Esta semana', lida: true, destino: 'debitos' },
  { id: 'm5', tipo: 'orcamento', tom: 'erro', titulo: 'Orçamento 0038 recusado', texto: 'Marcos Almeida recusou o orçamento.', quando: '28/11/2026', grupo: 'Anteriores', lida: true, destino: 'orcamentos' },
  { id: 'm6', tipo: 'nota', tom: 'erro', titulo: 'Não foi possível emitir a nota 000125', texto: 'A prefeitura recusou a emissão. Confira os dados do cliente e tente de novo.', quando: '25/11/2026', grupo: 'Anteriores', lida: true, destino: 'notas' },
];

export const NOTIFICACOES_EMPREGADOR: Notificacao[] = [
  { id: 'e1', tipo: 'guia', tom: 'atencao', titulo: 'Guia do eSocial vence em 2 dias', texto: 'A guia da competência 11/2026 vence dia 7. Veja os valores em Guias.', quando: 'Hoje, 08:30', grupo: 'Hoje', lida: false, destino: 'guias' },
  { id: 'e2', tipo: 'guia', tom: 'info', titulo: 'Guia do eSocial disponível', texto: 'A guia de novembro, com o FGTS e os demais encargos, já pode ser paga.', quando: 'Há 3 dias', grupo: 'Esta semana', lida: true, destino: 'guias' },
  { id: 'e3', tipo: 'ok', tom: 'sucesso', titulo: 'Assinatura renovada', texto: 'Seu plano foi renovado e o próximo ciclo começa em 15/01/2027.', quando: '15/11/2026', grupo: 'Anteriores', lida: true, destino: 'assinatura' },
];
