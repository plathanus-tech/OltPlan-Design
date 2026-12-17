/**
 * Limite anual do MEI: faixas de aviso e previsão simples até dezembro (PROPOSTA, a confirmar com o contador).
 * Os valores por mês são fictícios, só para o protótipo mostrar cada cenário.
 */
import { LIMITE_ANUAL_MEI } from '../../mock';

export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** Faturamento de cada mês fechado, por cenário (soma = acumulado do cenário). */
export const SERIE = {
  baixo: [3000, 4200, 3800, 4500, 4100, 3900, 4700, 4200],
  atencao: [7200, 8100, 9000, 8400, 8800, 8200, 9200],
  critico: [7000, 8200, 8500, 9000, 8300, 8800, 8600, 9100, 9000],
  acima100: [7000, 8200, 8500, 9000, 8300, 8800, 8600, 9100, 9000, 7700],
  acima120: [7500, 8800, 9200, 9600, 9000, 9400, 9300, 9700, 9500, 9100, 9700],
};
export const soma = (xs: number[]) => xs.reduce((s, x) => s + x, 0);

export type Faixa = 0 | 70 | 90 | 100 | 120;
/** Faixa pela proporção real (não pelo número arredondado que a pessoa vê). */
export const faixaDoLimite = (acumulado: number): Faixa => {
  const r = acumulado / LIMITE_ANUAL_MEI;
  return r >= 1.2 ? 120 : r >= 1 ? 100 : r >= 0.9 ? 90 : r >= 0.7 ? 70 : 0;
};

/**
 * Texto do aviso de cada faixa. Só avisa (não bloqueia nada) e, acima do limite, lembra de continuar emitindo nota
 * de tudo que for prestado: o aviso não pode soar como incentivo a deixar de emitir.
 */
export function avisoDoLimite(acumulado: number): { tipo: 'warning' | 'error'; titulo: string; mensagem: string; assistente?: boolean } | null {
  const pct = Math.round((acumulado / LIMITE_ANUAL_MEI) * 100);
  switch (faixaDoLimite(acumulado)) {
    case 70: return { tipo: 'warning', titulo: `Você já usou ${pct}% do limite anual`, mensagem: 'Vale ficar de olho: planeje os próximos meses para não passar do limite do MEI.' };
    case 90: return { tipo: 'error', titulo: `Você já usou ${pct}% do limite anual`, mensagem: 'Falta pouco para o limite do MEI. Converse com o seu contador sobre os próximos passos e continue emitindo nota de todos os serviços que prestar.' };
    case 100: return { tipo: 'error', titulo: 'Você estourou o limite anual do MEI', mensagem: 'Seu faturamento do ano passou de R$ 81.000. Continue emitindo nota de todos os serviços que prestar e converse com o seu contador sobre o que muda para você.', assistente: true };
    case 120: return { tipo: 'error', titulo: 'Você estourou o limite do MEI em mais de 20%', mensagem: 'Seu faturamento do ano está mais de 20% acima de R$ 81.000. Continue emitindo nota de todos os serviços que prestar e fale com o seu contador o quanto antes: o seu enquadramento como MEI pode mudar.', assistente: true };
    default: return null;
  }
}

/** Previsão simples: média dos meses já fechados vezes os meses que faltam. Não considera sazonalidade. */
export function previsao(meses: number[]) {
  const n = meses.length;
  const total = soma(meses);
  const media = n ? total / n : 0;
  const restantes = 12 - n;
  const fim = total + media * restantes;
  let mesCruza: number | null = null; // 1 a 12
  if (total < LIMITE_ANUAL_MEI) {
    for (let k = 1; k <= restantes; k += 1) if (total + media * k >= LIMITE_ANUAL_MEI) { mesCruza = n + k; break; }
  }
  return { n, total, media, restantes, fim, mesCruza };
}
