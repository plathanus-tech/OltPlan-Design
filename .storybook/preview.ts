import type { Preview } from '@storybook/react';
import { addons } from '@storybook/preview-api';
import '../src/tokens/tokens.css';
import './preview.css';
import { aplicarTema as aplicar, escolherTema, temaEscolhido, CHAVE_TEMA } from '../src/theme';

// Fontes servidas localmente (nenhuma requisição a terceiros — privacidade/LGPD).
// Devem coincidir com --font-display e --font-body em src/tokens/brand.css.
// Ao trocar de identidade: `npm i @fontsource/<fonte>` e troque estas importações.
import '@fontsource/raleway/500.css';
import '@fontsource/raleway/600.css';
import '@fontsource/raleway/700.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

/** A escolha guardada de quem usa (app, protótipo) vale mais que o padrão da barra do Storybook. */
function applyTheme(theme: string) {
  aplicar(temaEscolhido() ?? theme);
}
// Outra página (ex.: o Navegador de Protótipo) trocou o tema: esta acompanha ao vivo
window.addEventListener('storage', (e) => {
  if (e.key === CHAVE_TEMA && (e.newValue === 'dark' || e.newValue === 'light')) aplicar(e.newValue);
});

/**
 * Stories que a página Docs mostra num iframe próprio (`docs.story.inline: false`, ex.: Dialog, TimePicker) não
 * recebem o tema da barra de ferramentas. Dentro da Docs, esse iframe herda o tema da página que o contém e acompanha
 * a troca claro/escuro ao vivo. No Canvas comum o pai é a interface do Storybook (sem data-theme) e nada muda.
 */
function parentDocsTheme(): string | null {
  try {
    if (window.parent === window) return null;
    return window.parent.document.documentElement.getAttribute('data-theme');
  } catch {
    return null;   // pai de outra origem
  }
}
/**
 * Aplica o tema também fora do decorator: numa página Docs em que todas as stories abrem em iframe próprio
 * (ex.: Dialog), nenhum decorator roda no documento da Docs — sem isto, ele ficava sem tema e os iframes
 * internos não tinham de quem herdar. Eventos do canal do Storybook: carga inicial e troca na barra.
 */
const channel = addons.getChannel();
/** Tema atual guardado pelo Storybook (o valor da barra). Os iframes internos da Docs também emitem eventos de globals
 *  no mesmo canal — com o tema padrão —, então o payload do evento não é confiável; a fonte é o store deste preview. */
function storeTheme(): string | undefined {
  const preview = (window as unknown as { __STORYBOOK_PREVIEW__?: { storyStoreValue?: { userGlobals?: { get?: () => Record<string, unknown> } } } }).__STORYBOOK_PREVIEW__;
  const t = preview?.storyStoreValue?.userGlobals?.get?.()?.['theme'];
  return typeof t === 'string' ? t : undefined;
}
let ultimaBarra: string | undefined;
const syncTheme = () => {
  // Depois do evento, quando o store já foi atualizado
  setTimeout(() => {
    const barra = storeTheme();
    // Trocou o tema na barra do Storybook: vira a escolha guardada (a carga inicial com o padrão não conta)
    if (barra && ultimaBarra !== undefined && barra !== ultimaBarra && window.parent === window) escolherTema(barra as 'light' | 'dark');
    if (barra) ultimaBarra = barra;
    const t = parentDocsTheme() ?? barra;
    if (t) applyTheme(t);
  }, 0);
};
channel.on('setGlobals', syncTheme);
channel.on('globalsUpdated', syncTheme);
channel.on('docsRendered', syncTheme);

let watchingParent = false;
function followParentDocsTheme() {
  if (watchingParent) return;
  try {
    if (window.parent === window) return;
    const parentHtml = window.parent.document.documentElement;
    if (!parentHtml.hasAttribute('data-theme')) return;
    new MutationObserver(() => {
      const t = parentHtml.getAttribute('data-theme');
      if (t) applyTheme(t);
    }).observe(parentHtml, { attributes: true, attributeFilter: ['data-theme'] });
    watchingParent = true;
  } catch {
    /* pai de outra origem */
  }
}

/**
 * O iframe.html do Storybook traz <base target="_parent">: um link só com #hash que não cancela o clique abriria a tela
 * no lugar do Navegador de Protótipo (a página-mãe). Links internos do protótipo (#orcamentos, #notas...) são só de
 * demonstração: a navegação é feita pelas telas, então o clique nunca deve sair do quadro.
 */
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented) return;
    const a = (e.target as Element | null)?.closest?.('a[href]');
    if (a && a.getAttribute('href')?.startsWith('#') && !a.hasAttribute('target')) e.preventDefault();
  });
}

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Tema',
      description: 'Tema claro ou escuro',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun',  title: 'Claro' },
          { value: 'dark',  icon: 'moon', title: 'Escuro' },
        ],
        showName: true,
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    (StoryFn, context) => {
      applyTheme(parentDocsTheme() ?? (context.globals['theme'] as string) ?? 'light');
      followParentDocsTheme();
      return StoryFn();
    },
  ],

  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: 'todo' },
    options: {
      // Barra lateral: seções fixas e, dentro delas, componentes em ordem alfabética.
      // Stories do mesmo componente mantêm a ordem do arquivo (Default primeiro).
      // Precisa ser autocontida e sem tipos (o Storybook a avalia isoladamente).
      storySort: (a, b) => {
        if (a.title === b.title) return 0;
        const order = ['Getting Started', 'Foundations', 'Components', 'Patterns'];
        const rank = (t) => { const i = order.indexOf(t.split('/')[0]); return i === -1 ? order.length : i; };
        return rank(a.title) - rank(b.title) || a.title.localeCompare(b.title, 'pt-BR');
      },
    },
  },
};

export default preview;
