/**
 * Só para o protótipo (não faz parte do produto): agrupa, dentro de cada jornada, as telas de um mesmo assunto
 * em um épico (ex.: tudo de Clientes, tudo de Orçamentos), como nível da árvore do Navegador de Protótipo.
 * Telas que não estão em nenhum grupo continuam soltas. Objetos puros: não importa de `src/prototype`.
 */
type Tela = { id: string; label: string; storyId?: string; variants?: unknown[]; type?: string };
type Jornada = { id: string; items: Array<Tela | { id: string; type: 'flow'; label: string; screens: Tela[] }> } & Record<string, unknown>;

/** jornada → épicos: [nome do épico, ids das telas que entram nele, na ordem]. */
export const EPICOS: Record<string, Array<[string, string[]]>> = {
  'cliente-vendas': [
    ['Orçamentos', ['orcamentos', 'orcamento-novo', 'orcamento-detalhe']],
    ['Clientes', ['clientes', 'cliente-novo', 'cliente-editar']],
  ],
  'cliente-financeiro-notas': [['Notas fiscais', ['notas-lista', 'nota-nova', 'nota-detalhe']]],
  'cliente-gestao': [
    ['Colaboradores', ['colaboradores', 'colaborador-novo', 'colaborador-detalhe']],
    ['Folha de pagamento', ['folha', 'folha-detalhe', 'folha-encerrar', 'folha-gerar']],
    ['Assinatura', ['assinatura', 'assinatura-plano', 'assinatura-plano-perfil', 'assinatura-cartao', 'assinatura-reativar', 'assinatura-bloqueada']],
  ],
  'cliente-conta': [
    ['Serviços', ['servicos', 'servico-novo', 'servico-editar']],
    ['Minha conta', ['perfil', 'perfil-senha', 'conta-excluir']],
  ],
  'admin-dashboard-clientes': [['Clientes', ['admin-clientes', 'admin-cliente-detalhe']]],
  'admin-planos-assinaturas': [
    ['Planos', ['admin-planos', 'admin-plano-editar']],
    ['Assinaturas', ['admin-assinaturas', 'admin-assinatura-detalhe']],
  ],
  'admin-certificado-grupo': [['Parceiros de certificado', ['admin-certificado', 'admin-parceiro-novo', 'admin-parceiro-editar']]],
  'admin-servicos-nota-grupo': [['Serviços', ['admin-servicos-nota', 'admin-servico-nota-novo', 'admin-servico-nota-editar']]],
  'admin-conteudo-parametros': [['Perguntas frequentes (FAQ)', ['admin-faq', 'admin-faq-novo', 'admin-faq-editar']]],
};

export function comEpicos<T>(jornadas: T[]): T[] {
  return (jornadas as unknown as Jornada[]).map((j) => {
    const grupos = EPICOS[j.id];
    if (!grupos) return j;
    const usados = new Set<string>();
    const itens: Jornada['items'] = [];
    const porId = new Map(j.items.map((i) => [i.id, i]));
    for (const item of j.items) {
      if (usados.has(item.id)) continue;
      const g = grupos.find(([, ids]) => ids.includes(item.id));
      if (!g) { itens.push(item); continue; }
      const telas = g[1].map((id) => porId.get(id)).filter((t): t is Tela => !!t && (t as Tela).type !== 'flow');
      telas.forEach((t) => usados.add(t.id));
      itens.push({ id: `epico-${g[1][0]}`, type: 'flow', label: g[0], screens: telas });
    }
    return { ...j, items: itens };
  }) as unknown as T[];
}
