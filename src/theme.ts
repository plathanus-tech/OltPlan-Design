/**
 * Tema claro/escuro escolhido por quem usa (no app, no Navegador de Protótipo ou na barra do Storybook).
 * A escolha fica guardada no navegador e vale para todas as telas e iframes da mesma origem: trocar de tela ou
 * recarregar não volta ao claro. Sem escolha guardada, vale o padrão da barra do Storybook.
 */
export type Tema = 'light' | 'dark';
export const CHAVE_TEMA = 'oltplan-tema';

export function temaEscolhido(): Tema | null {
  try {
    const t = localStorage.getItem(CHAVE_TEMA);
    return t === 'dark' || t === 'light' ? t : null;
  } catch {
    return null;
  }
}

export function aplicarTema(tema: string): void {
  document.body.setAttribute('data-theme', tema);
  document.documentElement.setAttribute('data-theme', tema);
}

/** Guarda a escolha e aplica nesta página; as outras páginas abertas recebem pelo evento `storage`. */
export function escolherTema(tema: Tema): void {
  try { localStorage.setItem(CHAVE_TEMA, tema); } catch { /* sem armazenamento: vale só nesta página */ }
  aplicarTema(tema);
}
