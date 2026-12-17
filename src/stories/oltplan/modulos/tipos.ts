/**
 * Contrato dos módulos da área logada (cada módulo é uma pasta em `modulos/`).
 * Uma "rota" é uma tela do app; o id dela é o que `ir(id)` usa para navegar. Ids de menu já existentes
 * (inicio, orcamentos, notas, clientes, servicos, faturamento, debitos, colaboradores, folha, guias,
 * assistente, certificado, perfil, empresa, assinatura, termos) podem ser usados como id de rota; telas
 * internas usam ids próprios com o prefixo do módulo (ex.: 'orcamento-novo', 'cliente-editar').
 */
import type { ReactNode } from 'react';
import type { Perfil } from '../mock';

export interface RotaCtx {
  /** Perfis do cliente logado. */
  perfis: Perfil[];
  /** Navega para outra rota (id). Ids que o módulo não conhece são ignorados nas stories. */
  ir: (id: string) => void;
  /** Grupos do cadastro complementar ainda por completar ("pessoal", "empresa", "trabalho"). A função que depende de um deles pede o cadastro antes. */
  pendentes?: string[];
  /** Plano atual da conta (id). Sem valor, vale o plano de exemplo da Assinatura. */
  plano?: string;
  /** Efetiva a mudança de perfis (e, se vier, de plano): menu, módulos e permissões passam a seguir os novos perfis. */
  alterarPerfis?: (perfis: Perfil[], plano?: string) => void;
}

export interface Rota {
  /** Item do menu que fica marcado enquanto a tela está aberta. */
  ativo: string;
  render: (ctx: RotaCtx) => ReactNode;
}

export type Rotas = Record<string, Rota>;
