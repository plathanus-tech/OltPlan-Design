export interface AdminCtx { ir: (id: string) => void }
export interface AdminRota { ativo: string; render: (ctx: AdminCtx) => import('react').ReactNode }
export type AdminRotas = Record<string, AdminRota>;
/** Registro selecionado entre telas (lista → detalhe/edição). SIMULAÇÃO. */
export const fluxo = { clienteId: 'c1', assinaturaId: 'a1', planoId: 'p1', parceiroId: 'r1', faqId: 'f1' };
