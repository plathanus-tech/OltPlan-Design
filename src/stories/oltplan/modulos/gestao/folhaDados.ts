/** Dados de exemplo da folha de pagamento por mês e por colaborador (remuneração, rubricas, totais). Nada aqui é real. */
import type { Colaborador, Vinculo } from './mock';
import { selecao } from './mock';

/** Competência em aberto: a folha do mês atual, que ainda pode ser editada. */
export const COMPETENCIA_VIGENTE = '2026-12';
export const ANOS_FOLHA = [2026, 2025, 2024];
const NOMES_MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
/** "13" é a folha do 13º salário do ano. */
export const MESES_FOLHA = [...NOMES_MES.map((m, i) => ({ value: String(i + 1).padStart(2, '0'), label: m })), { value: '13', label: '13º salário' }];

export const anoDe = (c: string) => c.slice(0, 4);
export const mesDe = (c: string) => c.slice(5, 7);
/** "2026-12" -> "Dezembro de 2026"; "2026-13" -> "13º salário de 2026". */
export const tituloCompetencia = (c: string) => (mesDe(c) === '13' ? `13º salário de ${anoDe(c)}` : `${NOMES_MES[Number(mesDe(c)) - 1]} de ${anoDe(c)}`);
/** "2026-12" -> "12/2026"; "2026-13" -> "13º salário/2026". */
export const referencia = (c: string) => (mesDe(c) === '13' ? `13º salário/${anoDe(c)}` : `${mesDe(c)}/${anoDe(c)}`);

/** Só o 13º salário do ano em curso ainda não tem folha gerada. */
export const folhaExiste = (c: string) => c !== '2026-13' && c <= '2026-13';
export type SituacaoFolha = 'edicao' | 'concluida';
/** A folha é de um empregador: o MEI (um colaborador) ou o empregador doméstico (vários). Cada um encerra a sua, com a sua guia. */
export type Empregador = Vinculo;
export const NOME_EMPREGADOR: Record<Empregador, string> = { mei: 'MEI Marina Duarte', domestico: 'Pessoa física' };
const chaveFolha = (c: string, e: Empregador) => `${c}|${e}`;
/** Em edição: o mês atual ainda não encerrado, ou um mês que foi reaberto. Os demais são concluídos (só consulta). */
export const situacaoFolha = (c: string, e: Empregador): SituacaoFolha => (reabertas.has(chaveFolha(c, e)) || (c === COMPETENCIA_VIGENTE && !encerradas.has(chaveFolha(c, e))) ? 'edicao' : 'concluida');

/** Matrícula do colaborador no eSocial (fictícia). */
export const MATRICULAS: Record<string, string> = { c1: '000125', c2: '000087', c3: '000142' };
export const matriculaDe = (id: string) => MATRICULAS[id] ?? '000001';

export type ItemRemuneracao = { codigo: string; nome: string; valor: number };
export type Remuneracao = { vencimentos: ItemRemuneracao[]; descontos: ItemRemuneracao[]; pagamento: string };

/** Alíquota simulada do INSS do empregado (só para ver o layout; no produto o cálculo vem do backend). */
const INSS = 0.075;
const arred = (n: number) => Math.round(n * 100) / 100;
export const somaItens = (itens: ItemRemuneracao[]) => arred(itens.reduce((t, i) => t + i.valor, 0));
export const inssDe = (vencimentos: ItemRemuneracao[]) => arred(somaItens(vencimentos) * INSS);
/** Rubricas de salário-família (eSocial 1720, 1721 e 1730): é o que a tabela mostra na coluna "Salário família". */
const RUBRICAS_SALARIO_FAMILIA = ['eSocial1720', 'eSocial1721', 'eSocial1730'];
export const salarioFamiliaDe = (r: Remuneracao) => arred(r.vencimentos.filter((i) => RUBRICAS_SALARIO_FAMILIA.includes(i.codigo)).reduce((t, i) => t + i.valor, 0));
export const totais = (r: Remuneracao) => {
  const venc = somaItens(r.vencimentos);
  const inss = inssDe(r.vencimentos);
  const desc = arred(inss + somaItens(r.descontos));
  return { vencimentos: venc, inss, descontos: desc, liquido: arred(venc - desc) };
};

const ultimoDia = (c: string) => {
  const a = Number(anoDe(c));
  if (mesDe(c) === '13') return `${a}-12-20`;
  const m = Number(mesDe(c));
  return `${a}-${String(m).padStart(2, '0')}-${String(new Date(a, m, 0).getDate()).padStart(2, '0')}`;
};

const salvas = new Map<string, Remuneracao>();
const excluidas = new Set<string>();
const chave = (id: string, c: string) => `${id}|${c}`;

export const remuneracaoDe = (c: Colaborador, comp: string): Remuneracao =>
  salvas.get(chave(c.id, comp)) ?? { vencimentos: [{ codigo: 'eSocial1000', nome: 'Salário', valor: c.salario }], descontos: [], pagamento: ultimoDia(comp) };
/** Salvar (informar ou recalcular) uma remuneração tira o colaborador do estado "Sem remuneração". */
export const salvarRemuneracao = (id: string, comp: string, r: Remuneracao) => { salvas.set(chave(id, comp), r); excluidas.delete(chave(id, comp)); };
/** Exclui só a remuneração daquela competência: o colaborador continua cadastrado e vinculado. Não é o mesmo que remuneração zerada (R$ 0,00 salvo). */
export const excluirRemuneracao = (id: string, comp: string) => { excluidas.add(chave(id, comp)); salvas.delete(chave(id, comp)); };
export const remuneracaoExcluida = (id: string, comp: string) => excluidas.has(chave(id, comp));
/** Remuneração em branco para "Informar manualmente": só a rubrica de salário, zerada, para a pessoa preencher. */
export const remuneracaoEmBranco = (comp: string): Remuneracao => ({ vencimentos: [{ codigo: 'eSocial1000', nome: 'Salário', valor: 0 }], descontos: [], pagamento: ultimoDia(comp) });

/** Como o detalhe abre: consulta/edição normal, com a sugestão recalculada (não salva) ou em branco para informar à mão. */
export type ModoDetalhe = 'normal' | 'recalcular' | 'manual';
/** Competência aberta no detalhe (a pessoa vem de `selecao.id`). */
export const abrirDetalheFolha = (id: string, competencia: string, modo: ModoDetalhe = 'normal') => { selecao.id = id; folhaSelecao.competencia = competencia; folhaSelecao.modo = modo; };
/** `empregador`: de qual empregador é a folha aberta em Encerrar folha. */
export const folhaSelecao: { competencia: string; modo: ModoDetalhe; empregador: Empregador } = { competencia: COMPETENCIA_VIGENTE, modo: 'normal', empregador: 'domestico' };

/** "R$ 1.650,00" -> 1650 (valor vindo do campo com máscara de moeda). */
export const paraNumero = (s: string) => Number(s.replace(/\D/g, '')) / 100;

/* ---------- Encerramento da folha e prévia do DAE ---------- */
const encerradas = new Set<string>();
const reabertas = new Set<string>();
export const encerrarFolha = (comp: string, e: Empregador) => { encerradas.add(chaveFolha(comp, e)); reabertas.delete(chaveFolha(comp, e)); };
/** Reabrir uma folha encerrada para alterar remunerações; depois é preciso encerrar de novo. */
export const reabrirFolha = (comp: string, e: Empregador) => { encerradas.delete(chaveFolha(comp, e)); reabertas.add(chaveFolha(comp, e)); };
/** Aviso de sucesso a mostrar na lista depois de salvar uma remuneração. */
export const avisoFolha: { msg: string | null } = { msg: null };
/** Só para o protótipo: volta ao estado inicial ao abrir cada story. */
export const reiniciarFolha = () => { salvas.clear(); excluidas.clear(); encerradas.clear(); reabertas.clear(); avisoFolha.msg = null; folhaSelecao.competencia = COMPETENCIA_VIGENTE; folhaSelecao.modo = 'normal'; };

const arredonda = (n: number) => Math.round(n * 100) / 100;
/** Valores simulados da guia (alíquotas só para ver o layout; no produto vêm do eSocial). */
export const calcularDae = (dados: Array<{ salario: number; vencimentos: number; inss: number }>, comp: string, /** Só MEI (sem empregador doméstico): DAE do MEI, sem GILRAT nem FGTS compensatório. O IRRF do empregado, quando houver, vai no mesmo DAE (sem DARF separado) */ soMei = false) => {
  const soma = (f: (d: (typeof dados)[number]) => number) => arredonda(dados.reduce((t, d) => t + f(d), 0));
  const base = soma((d) => d.vencimentos);
  const segunda13 = mesDe(comp) === '12' ? soma((d) => d.salario) : 0;
  const fgtsBase = arredonda(base + segunda13);
  const recolher = soMei ? [
    { nome: 'Contribuição Previdenciária Patronal', valor: arredonda(base * 0.03) },
    { nome: 'Contribuição Previdenciária do Empregado (INSS)', valor: soma((d) => d.inss) },
    { nome: 'FGTS', valor: arredonda(fgtsBase * 0.08) },
    { nome: 'Imposto de Renda Retido na Fonte (IRRF) do empregado', valor: 0 },
  ] : [
    { nome: 'Contribuição Previdenciária do Empregador Doméstico', valor: arredonda(base * 0.08) },
    { nome: 'Contribuição Previdenciária do Empregado Doméstico (INSS)', valor: soma((d) => d.inss) },
    { nome: 'GILRAT Empregador Doméstico', valor: arredonda(base * 0.008) },
    { nome: 'FGTS', valor: arredonda(fgtsBase * 0.08) },
    { nome: 'FGTS Compensatório', valor: arredonda(fgtsBase * 0.032) },
    { nome: 'Imposto de Renda Retido na Fonte Mensal - Doméstico', valor: 0 },
  ];
  const ano = Number(anoDe(comp));
  const mes = Math.min(Number(mesDe(comp)), 12);
  const diaVenc = soMei ? 20 : 7; // MEI: dia 20 do mês seguinte (a prévia do doméstico ainda usa dia 7, a reconciliar)
  const venc = new Date(ano, mes, diaVenc);
  const vencimento = `${venc.getFullYear()}-${String(venc.getMonth() + 1).padStart(2, '0')}-${String(diaVenc).padStart(2, '0')}`;
  return { base, segunda13, fgtsBase, recolher, total: arredonda(recolher.reduce((t, r) => t + r.valor, 0)), vencimento };
};
