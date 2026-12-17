/**
 * KIT DE PROTÓTIPO — NÃO FAZ PARTE DO PRODUTO.
 * Leva o protótipo de uma tela para outra (ex.: "Entrar" → "Código de verificação").
 *  - Dentro do Navegador de Protótipo: avisa o navegador, que troca a tela e atualiza a árvore.
 *  - Fora dele (story aberta no Storybook): pede ao Storybook para abrir a story de destino.
 * No produto, as telas recebem callbacks (`onNavigate`) e quem liga é o roteador do produto, nunca esta função.
 */
import { addons } from '@storybook/preview-api';

export const PROTO_MESSAGE = 'ds-prototype-nav';

/** A tela está aberta dentro do Navegador de Protótipo? */
function insideNavigator(): boolean {
  try {
    return window.parent !== window && Boolean(window.parent.document.querySelector('[data-prototype-nav]'));
  } catch {
    return false;   // pai de outra origem
  }
}

export function goToStory(storyId: string) {
  if (insideNavigator()) {
    window.parent.postMessage({ source: PROTO_MESSAGE, storyId }, window.location.origin);
    return;
  }
  // Mesmo evento que o addon de links do Storybook usa: o menu lateral acompanha a troca
  addons.getChannel().emit('selectStory', { storyId });
}
