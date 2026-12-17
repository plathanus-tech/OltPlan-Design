/**
 * Máscaras brasileiras usadas pelo `Input` (prop `mask`). Ficam aqui, fora do componente, para poderem
 * ser usadas também na exibição (ex.: formatar um CPF numa célula de tabela) e testadas isoladamente.
 * Para datas, use o `DatePicker`, que já formata a digitação.
 */
export type InputMask = 'cpf' | 'cnpj' | 'cpf-cnpj' | 'phone' | 'cep' | 'currency';

export const onlyDigits = (value: string) => value.replace(/\D/g, '');

/** `9` marca uma posição de dígito; o resto é literal e só aparece quando há dígito depois dele. */
function applyPattern(digits: string, pattern: string) {
  let out = '';
  let i = 0;
  for (const ch of pattern) {
    if (i >= digits.length) break;
    if (ch === '9') out += digits[i++];
    else out += ch;
  }
  return out;
}

const MAX_DIGITS: Record<InputMask, number> = {
  cpf: 11, cnpj: 14, 'cpf-cnpj': 14, phone: 11, cep: 8, currency: 15,
};

function patternFor(mask: Exclude<InputMask, 'currency'>, digits: string) {
  switch (mask) {
    case 'cpf': return '999.999.999-99';
    case 'cnpj': return '99.999.999/9999-99';
    case 'cpf-cnpj': return digits.length <= 11 ? '999.999.999-99' : '99.999.999/9999-99';
    // Fixo (10 dígitos) e celular (11) no mesmo campo: o formato acompanha o que foi digitado
    case 'phone': return digits.length <= 10 ? '(99) 9999-9999' : '(99) 99999-9999';
    case 'cep': return '99999-999';
  }
}

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export interface MaskResult {
  /** Texto exibido no campo. */
  formatted: string;
  /** Valor sem formatação: só dígitos; em `currency`, número com ponto decimal (`"1234.56"`). */
  raw: string;
  /** Dígitos considerados (já limitados ao máximo da máscara). */
  digits: string;
}

/** Formata a partir dos dígitos (o que o usuário digitou ou colou). */
export function formatDigits(mask: InputMask, input: string): MaskResult {
  let digits = onlyDigits(input).slice(0, MAX_DIGITS[mask]);
  if (mask === 'currency') {
    digits = digits.replace(/^0+/, '');
    if (!digits) return { formatted: '', raw: '', digits: '' };
    const cents = Number(digits);
    return { formatted: brl.format(cents / 100), raw: (cents / 100).toFixed(2), digits };
  }
  return { formatted: applyPattern(digits, patternFor(mask, digits)), raw: digits, digits };
}

/**
 * Formata um valor vindo de fora (prop `value`/`defaultValue`): aceita tanto o valor cru quanto o formatado.
 * Em `currency`, `"1234.5"` e `1234.5` viram R$ 1.234,50; textos com “R$” ou vírgula são lidos como formatados.
 */
export function formatValue(mask: InputMask, value: string): MaskResult {
  if (mask === 'currency' && value !== '' && !/[R$,]/.test(value)) {
    const n = Number(value);
    if (!Number.isNaN(n)) return formatDigits(mask, String(Math.round(n * 100)));
  }
  return formatDigits(mask, value);
}

/** Índice logo após o n-ésimo dígito (posição do cursor nas máscaras que crescem da esquerda). */
export function caretAfterDigits(formatted: string, n: number) {
  if (n <= 0) return 0;
  let count = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (/\d/.test(formatted[i]) && ++count === n) return i + 1;
  }
  return formatted.length;
}

/** Índice que deixa `n` dígitos à direita do cursor (moeda cresce da direita para a esquerda). */
export function caretBeforeLastDigits(formatted: string, n: number) {
  let count = 0;
  for (let i = formatted.length; i > 0; i--) {
    if (count === n) return i;
    if (/\d/.test(formatted[i - 1])) count++;
  }
  return 0;
}

/** Atributos que ajudam o preenchimento: teclado numérico no celular e autocomplete do navegador. */
export const maskInputAttrs: Record<InputMask, { inputMode: 'numeric' | 'tel'; autoComplete?: string }> = {
  cpf: { inputMode: 'numeric' },
  cnpj: { inputMode: 'numeric' },
  'cpf-cnpj': { inputMode: 'numeric' },
  phone: { inputMode: 'tel', autoComplete: 'tel' },
  cep: { inputMode: 'numeric', autoComplete: 'postal-code' },
  currency: { inputMode: 'numeric' },
};

/** Valida CPF pelos dígitos verificadores. A máscara só garante o formato; use isto na validação do formulário. */
export function isValidCpf(value: string) {
  const d = onlyDigits(value);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const check = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return check(9) === Number(d[9]) && check(10) === Number(d[10]);
}

/** Valida CNPJ pelos dígitos verificadores. */
export function isValidCnpj(value: string) {
  const d = onlyDigits(value);
  if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
  const check = (len: number) => {
    const weights = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = weights.reduce((acc, w, i) => acc + Number(d[i]) * w, 0);
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return check(12) === Number(d[12]) && check(13) === Number(d[13]);
}
