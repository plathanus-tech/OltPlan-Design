/** Telas de entrada das áreas (celular): Equipe e Mais. Ficam marcadas na barra inferior com o id da própria área. */
import type { Rotas } from '../tipos';
import { Mais, Pessoal } from './Hubs';

export const rotas: Rotas = {
  pessoal: { ativo: 'pessoal', render: (ctx) => <Pessoal ctx={ctx} /> },
  mais: { ativo: 'mais', render: (ctx) => <Mais ctx={ctx} /> },
};
