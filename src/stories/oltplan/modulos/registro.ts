/** Junta as rotas de todos os módulos da área logada (usado pelo Sistema). */
import type { Rotas } from './tipos';
import { rotas as conta } from './conta/rotas';
import { rotas as financeiro } from './financeiro/rotas';
import { rotas as gestao } from './gestao/rotas';
import { rotas as hubs } from './hubs/rotas';
import { rotas as notificacoes } from './notificacoes/rotas';
import { rotas as vendas } from './vendas/rotas';

export const rotasDoApp: Rotas = { ...conta, ...financeiro, ...gestao, ...vendas, ...notificacoes, ...hubs };
