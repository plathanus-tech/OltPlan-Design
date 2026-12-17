/**
 * Rotas do módulo Vendas (perfil MEI). A página pública do orçamento (`OrcamentoPublico`) não entra aqui:
 * tem rota própria, fora da casca do app (ver `jornadas.ts` e as notas para o time de desenvolvimento).
 */
import type { Rotas } from '../tipos';
import { ClienteForm, ClientesLista } from './Clientes';
import { OrcamentoNovo } from './OrcamentoNovo';
import { OrcamentoDetalhe, OrcamentosLista } from './Orcamentos';
import { ServicoForm, ServicosLista } from './Servicos';

export const rotas: Rotas = {
  orcamentos: { ativo: 'orcamentos', render: (ctx) => <OrcamentosLista ctx={ctx} /> },
  'orcamento-novo': { ativo: 'orcamentos', render: (ctx) => <OrcamentoNovo ctx={ctx} /> },
  'orcamento-detalhe': { ativo: 'orcamentos', render: (ctx) => <OrcamentoDetalhe ctx={ctx} /> },
  clientes: { ativo: 'clientes', render: (ctx) => <ClientesLista ctx={ctx} /> },
  'cliente-novo': { ativo: 'clientes', render: (ctx) => <ClienteForm ctx={ctx} modo="novo" /> },
  'cliente-editar': { ativo: 'clientes', render: (ctx) => <ClienteForm ctx={ctx} modo="editar" /> },
  servicos: { ativo: 'servicos', render: (ctx) => <ServicosLista ctx={ctx} /> },
  'servico-novo': { ativo: 'servicos', render: (ctx) => <ServicoForm ctx={ctx} modo="novo" /> },
  'servico-editar': { ativo: 'servicos', render: (ctx) => <ServicoForm ctx={ctx} modo="editar" /> },
};
