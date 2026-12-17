/**
 * Peças compartilhadas do cadastro e da complementação cadastral (OltPlan). Tudo aqui é SIMULAÇÃO ou
 * conteúdo PROVISÓRIO: o definitivo vem do backend e da área comercial.
 */

export type Busca = 'parado' | 'buscando' | 'ok' | 'falha';
export interface Cnae { value: string; label: string }

/** Consulta pública e gratuita de CNPJ (BrasilAPI, sem chave). Falhou? A pessoa preenche à mão. */
export async function consultarCnpj(cnpj: string, sinal: AbortSignal) {
  const r = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`, { signal: sinal });
  if (!r.ok) throw new Error('indisponível');
  const d = await r.json();
  const cnae = (c: number | string) => String(c).padStart(7, '0').replace(/^(\d{4})(\d)(\d{2})$/, '$1-$2/$3');
  return {
    razao: String(d.razao_social ?? ''), fantasia: String(d.nome_fantasia ?? ''), inicio: String(d.data_inicio_atividade ?? ''),
    principal: { value: cnae(d.cnae_fiscal), label: `${cnae(d.cnae_fiscal)} – ${d.cnae_fiscal_descricao ?? ''}` } as Cnae,
    secundarias: ((d.cnaes_secundarios ?? []) as Array<{ codigo: number; descricao: string }>)
      .filter((c) => c.codigo).map((c) => ({ value: cnae(c.codigo), label: `${cnae(c.codigo)} – ${c.descricao}` })) as Cnae[],
  };
}

/** Regras obrigatórias da senha (SIMULAÇÃO de política: a definitiva vem do backend). */
export const regrasSenha = (s: string) => ({
  tamanho: s.length >= 8,
  maiuscula: /[A-ZÀ-Ý]/.test(s),
  minuscula: /[a-zà-ÿ]/.test(s),
  numero: /\d/.test(s),
});
export const forcaSenha = (s: string): 0 | 1 | 2 | 3 | 4 => {
  if (!s) return 0;
  const r = regrasSenha(s);
  const pontos = [r.tamanho, r.maiuscula && r.minuscula, r.numero, /[^A-Za-z0-9À-ÿ]/.test(s) || s.length >= 12].filter(Boolean).length;
  return Math.max(1, pontos) as 1 | 2 | 3 | 4;
};

/** Apoio do local de trabalho do empregador doméstico (Minha conta e Completar cadastro). */
export const APOIO_LOCAL_TRABALHO = 'Informe o endereço da residência onde o empregado doméstico realizará suas atividades.';

/**
 * PLANOS FICTÍCIOS: nomes, valores, descontos e benefícios ainda NÃO estão definidos pela área comercial (os valores são só para ver o visual).
 * A divisão dos módulos entre os planos abaixo é só um exemplo para testar a tela.
 */
export interface PlanoMock { id: string; nome: string; resumo: string; beneficios: string[]; mensal: number; anual: number }
export const PLANOS: PlanoMock[] = [
  { id: 'plano-1', nome: 'Essencial', resumo: 'Para o empregador doméstico', beneficios: ['Cadastro e gestão de colaboradores', 'Folha de pagamento e recibos', 'Afastamentos e desligamento', 'Guia DAE do empregador', 'Consulta de débitos', 'Assistente com inteligência artificial'], mensal: 49.9, anual: 499 },
  { id: 'plano-2', nome: 'MEI', resumo: 'Para o microempreendedor', beneficios: ['Orçamentos por link, com clientes e serviços', 'Notas fiscais de serviço, com certificado digital A1', 'Faturamento e limite do MEI, com previsão', 'Consulta de débitos', 'Assistente com inteligência artificial', 'Avisos de orçamentos, notas e limite'], mensal: 89.9, anual: 899 },
  { id: 'plano-3', nome: 'MEI Completo', resumo: 'Para o MEI com funcionário', beneficios: ['Tudo do plano MEI, e mais', 'Colaboradores e folha de pagamento', 'Guia DAE mensal, com INSS e FGTS', 'Acompanhamento da DCTFWeb', 'FGTS rescisório pelo FGTS Digital', 'Afastamentos e desligamento'], mensal: 129.9, anual: 1299 },
];
