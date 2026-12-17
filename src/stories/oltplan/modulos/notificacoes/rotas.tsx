import type { Rotas } from '../tipos';
import { Notificacoes } from './Notificacoes';

/** A tela abre a partir do sino do cabeçalho; "Início" fica marcado e a seta volta para ele. */
export const rotas: Rotas = {
  notificacoes: { ativo: 'inicio', render: (ctx) => <Notificacoes ctx={ctx} /> },
};
