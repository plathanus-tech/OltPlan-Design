/**
 * Só para o protótipo (não faz parte do produto): descobre qual story do Navegador de Protótipo corresponde a uma rota,
 * para a árvore e a miniatura acompanharem a tela em que a pessoa está.
 */
import { jornadas as jConta } from './conta/jornadas';
import { jornadas as jFin } from './financeiro/jornadas';
import { jornadas as jGestao } from './gestao/jornadas';
import { jornadas as jVendas } from './vendas/jornadas';
import { jornadas as jNotif } from './notificacoes/jornadas';
import { jornadas as jNav } from './hubs/jornadas';
import { jornadas as jAdmin } from './admin/jornadas';
import { jornadas as jSite } from './site/jornadas';

type No = { id?: string; storyId?: string; items?: No[]; screens?: No[]; variants?: No[] };

/** Rotas cujo id difere do id da jornada. */
const mapa = new Map<string, string>([['inicio', 'oltplan-cliente--inicio-mei'], ['notas', 'oltplan-cliente-financeiro--notas-lista']]);
const coletar = (nos: No[] = []) => {
  for (const n of nos) {
    if (n.id && n.storyId && !mapa.has(n.id)) mapa.set(n.id, n.storyId);
    coletar(n.items); coletar(n.screens); coletar(n.variants);
  }
};
coletar([...jConta, ...jFin, ...jGestao, ...jVendas, ...jNotif, ...jNav, ...jAdmin, ...jSite] as unknown as No[]);

export const storyDaRota = (rota: string) => mapa.get(rota);

/** Pede ao Navegador de Protótipo (se a tela estiver dentro dele) para abrir outra tela, como o botão Sair levando ao login. */
export function abrirNoNavegador(storyId: string) {
  if (window.parent === window) return;
  try { window.parent.postMessage({ source: 'ds-prototype-nav', storyId }, window.location.origin); } catch { /* fora do navegador */ }
}

/** Avisa o Navegador de Protótipo (se a tela estiver dentro dele) qual tela está aberta agora, sem recarregá-la. */
export function avisarNavegador(rota: string) {
  const storyId = storyDaRota(rota);
  if (!storyId || window.parent === window) return;
  try { window.parent.postMessage({ source: 'ds-prototype-nav', storyId, sync: true }, window.location.origin); } catch { /* fora do navegador */ }
}
