/**
 * Termos de uso e Política de privacidade em HTML (o formato do RichTextEditor). O Admin edita e salva aqui; o app mostra
 * com RichTextView. SIMULAÇÃO: no produto, o HTML fica no servidor (e é sanitizado antes de ir ao app).
 */
import { PRIVACIDADE, TERMOS } from './conta/mock';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = (itens: Array<{ titulo: string; texto: string }>) => itens.map((i) => `<h2>${esc(i.titulo)}</h2><p>${esc(i.texto)}</p>`).join('');

/** Guarda o texto enquanto a pessoa navega pelo protótipo (some ao recarregar a página). */
export const TEXTOS_LEGAIS = { termos: html(TERMOS), privacidade: html(PRIVACIDADE), atualizado: '10/11/2026' };
