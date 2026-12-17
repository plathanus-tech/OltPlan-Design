/**
 * Dados de exemplo de Consultar guias pagas (valores declarados e pagos do DAE por competência e por empregador).
 * Nada aqui é real: no produto, declarado, pago, códigos de receita, juros e multa vêm do eSocial (a confirmar com a integração).
 * Os códigos de receita abaixo são ILUSTRATIVOS.
 */
import { colaboradoresDoPerfil, type Colaborador } from './mock';
import {
  COMPETENCIA_VIGENTE, MESES_FOLHA, calcularDae, folhaExiste, mesDe, remuneracaoDe, remuneracaoExcluida, situacaoFolha, totais, type Empregador,
} from './folhaDados';

/** "Hoje" do protótipo (a data usada nos acréscimos por atraso). */
export const HOJE = '2026-12-15';
export type SituacaoGuia = 'pago' | 'parcial' | 'pendente' | 'edicao';
export type Tributo = { chave: string; nome: string; codigo: string; valor: number };
export type GuiaPaga = { id: string; numero: string; pagoEm: string; valor: number; porTributo: Record<string, number> };
export type LinhaGuia = {
  id: string; competencia: string; empregador: Empregador; vencimento: string;
  /** Valor da folha encerrada; null enquanto a folha está em edição. */
  declarado: number | null;
  /** Só o que já foi processado como pago (sem juros e multa). */
  pago: number;
  jurosMulta: number;
  situacao: SituacaoGuia;
  tributos: Tributo[];
  pagas: GuiaPaga[];
};

const arred = (n: number) => Math.round(n * 100) / 100;
const CODIGOS = ['1600', '1601', '1602', '1603', '1604', '1605'];
const colabsDe = (e: Empregador): Colaborador[] => colaboradoresDoPerfil([e === 'mei' ? 'mei' : 'empregador']);

/** Vencimento: MEI no dia 20 do mês seguinte (regra do DAE do eSocial para o MEI, informada pela contabilidade); doméstico no dia 20, como no extrato do eSocial doméstico. */
export const vencimentoDe = (comp: string, _e: Empregador) => {
  const ano = Number(comp.slice(0, 4));
  const mes = Math.min(Number(mesDe(comp)), 12);
  const d = new Date(ano, mes, 20);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Tributos calculados da guia da competência (o que a folha encerrada declara). */
export const tributosDe = (comp: string, e: Empregador): Tributo[] => {
  const dados = colabsDe(e).filter((c) => !remuneracaoExcluida(c.id, comp)).map((c) => {
    const t = totais(remuneracaoDe(c, comp));
    return { salario: c.salario, vencimentos: t.vencimentos, inss: t.inss };
  });
  return calcularDae(dados, comp, e === 'mei').recolher.filter((r) => r.valor > 0).map((r, i) => ({ chave: `t${i}`, nome: r.nome, codigo: CODIGOS[i] ?? '1699', valor: r.valor }));
};

/** FGTS por trabalhador: só se escolhe incluir ou não; o valor não é editável. */
export const fgtsPorTrabalhador = (comp: string, e: Empregador) => colabsDe(e).filter((c) => !remuneracaoExcluida(c.id, comp)).map((c) => {
  const base = arred(totais(remuneracaoDe(c, comp)).vencimentos + (mesDe(comp) === '12' ? c.salario : 0));
  return { id: c.id, nome: c.nome, mensal: arred(base * 0.08), compensatorio: e === 'mei' ? 0 : arred(base * 0.032) };
});

/** Quanto do exemplo já foi pago: meses até setembro, pago; outubro, parcial e com atraso; novembro e dezembro ainda não processados. */
const fatorPago = (comp: string) => {
  if (comp.slice(0, 4) !== '2026' || mesDe(comp) === '13') return 1;
  const m = Number(mesDe(comp));
  return m <= 9 ? 1 : m === 10 ? 0.6 : 0;
};

export const linhasDoAno = (ano: number, empregadores: Empregador[]): LinhaGuia[] => {
  const comps = MESES_FOLHA.map((m) => `${ano}-${m.value}`).filter((c) => c <= COMPETENCIA_VIGENTE && folhaExiste(c));
  return comps.flatMap((comp) => empregadores.map((e) => {
    const emEdicao = situacaoFolha(comp, e) === 'edicao';
    const tributos = emEdicao ? [] : tributosDe(comp, e);
    const declarado = emEdicao ? null : arred(tributos.reduce((t, x) => t + x.valor, 0));
    const f = emEdicao ? 0 : fatorPago(comp);
    const pago = declarado === null ? 0 : arred(declarado * f);
    const situacao: SituacaoGuia = emEdicao ? 'edicao' : pago <= 0 ? 'pendente' : pago < (declarado ?? 0) ? 'parcial' : 'pago';
    const porTributo = Object.fromEntries(tributos.map((t) => [t.chave, arred(t.valor * f)]));
    const pagas: GuiaPaga[] = pago > 0 ? [{
      id: `${comp}-${e}-1`, numero: `${comp.slice(0, 4)}${mesDe(comp)}${e === 'mei' ? '01' : '02'}00170`, pagoEm: vencimentoDe(comp, e), valor: pago, porTributo,
    }] : [];
    return {
      id: `${comp}-${e}`, competencia: comp, empregador: e, vencimento: vencimentoDe(comp, e), declarado, pago,
      jurosMulta: situacao === 'parcial' ? arred(pago * 0.02) : 0, situacao, tributos, pagas,
    };
  })).sort((a, b) => b.competencia.localeCompare(a.competencia));
};

/** Acréscimos por atraso (estimativa do protótipo: no produto são calculados pelo eSocial na emissão). */
export const acrescimos = (valor: number, vencimento: string) => {
  const dias = Math.max(0, Math.round((new Date(HOJE).getTime() - new Date(vencimento).getTime()) / 86400000));
  const multa = arred(valor * Math.min(0.2, 0.0033 * dias));
  const juros = arred(valor * 0.01 * Math.ceil(dias / 30));
  return { dias, multa, juros, total: arred(multa + juros) };
};

/** Guias DAE já emitidas na lista (id da linha). No produto vem do eSocial; aqui guarda o estado enquanto o protótipo está aberto. */
export const guiasEmitidas = new Set<string>();

/** Competência e empregador da guia aberta em Abater ou editar. */
export const guiaSelecao: { competencia: string; empregador: Empregador } = { competencia: COMPETENCIA_VIGENTE, empregador: 'mei' };

