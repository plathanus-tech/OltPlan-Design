import { useEffect } from 'react';

/** "2026-11-30" -> "30/11/2026". */
export const dataBr = (iso: string) => {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
};

/** "2026-11" -> "11/2026". */
export const competenciaBr = (c: string) => {
  const [a, m] = c.split('-');
  return `${m}/${a}`;
};

const MESES_NOME = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
/** "2026-11" -> "novembro de 2026". */
export const competenciaExtenso = (c: string) => {
  const [a, m] = c.split('-');
  return `${MESES_NOME[Number(m) - 1]} de ${a}`;
};

/** Soma meses a uma data ISO, mantendo o dia (ou o último dia do mês, se o mês for mais curto). */
export const somarMeses = (iso: string, n: number) => {
  const [a, m, d] = iso.split('-').map(Number);
  const alvo = new Date(a, m - 1 + n, 1);
  const ultimo = new Date(alvo.getFullYear(), alvo.getMonth() + 1, 0).getDate();
  const mm = String(alvo.getMonth() + 1).padStart(2, '0');
  return `${alvo.getFullYear()}-${mm}-${String(Math.min(d, ultimo)).padStart(2, '0')}`;
};

/** CPF mascarado para listas: mostra só o miolo (privacidade). */
export const cpfMascarado = (cpf: string) => `•••.${cpf.slice(4, 11)}-••`;

/** Leva o foco ao título da página (h1) ao abrir uma tela interna ou trocar o estado dela. */
export function useFocoTitulo(chave: string = '') {
  useEffect(() => {
    const h = document.querySelector<HTMLElement>('main h1');
    if (!h) return;
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }, [chave]);
}
