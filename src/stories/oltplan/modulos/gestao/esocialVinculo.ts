/**
 * Vínculo com o eSocial (PROPOSTA): estado guardado fora das telas para continuar valendo quando a pessoa sai e volta.
 * Cada empregador (MEI com CNPJ, doméstico com CPF) tem o seu vínculo. Nada aqui é real: não há integração com o eSocial.
 * pendente = ainda não vinculado · enviado = aguardando a confirmação do eSocial · confirmado · rejeitado.
 */
import { useSyncExternalStore } from 'react';
import type { Vinculo } from './mock';

export type EstadoVinculo = 'pendente' | 'enviado' | 'confirmado' | 'rejeitado';

const estados: Record<Vinculo, EstadoVinculo> = { mei: 'confirmado', domestico: 'confirmado' };
/** Certificado A1 enviado, um por tipo de empregador (o do MEI, com CNPJ, não serve para o doméstico, com CPF). */
const certificados: Record<Vinculo, boolean> = { mei: true, domestico: true };
let versao = 0;
const ouvintes = new Set<() => void>();
const avisar = () => { versao += 1; ouvintes.forEach((f) => f()); };

export function definirVinculoEsocial(v: Vinculo, e: EstadoVinculo) { estados[v] = e; avisar(); }
export function definirCertificado(v: Vinculo, enviado: boolean) { certificados[v] = enviado; avisar(); }
/** Volta ao estado inicial de uma story (por padrão tudo vinculado, para as telas que não tratam disso ficarem como estavam). */
export function reiniciarEsocial(inicial: { mei?: EstadoVinculo; domestico?: EstadoVinculo; certificado?: Partial<Record<Vinculo, boolean>> } = {}) {
  estados.mei = inicial.mei ?? 'confirmado';
  estados.domestico = inicial.domestico ?? 'confirmado';
  certificados.mei = inicial.certificado?.mei ?? true;
  certificados.domestico = inicial.certificado?.domestico ?? true;
  versao += 1;
}
/** Faz a tela reagir às mudanças do vínculo. */
export function useEsocial() {
  useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, () => versao);
  return { estado: (v: Vinculo) => estados[v], certificado: (v: Vinculo) => certificados[v] };
}

/** Tag do vínculo na lista e no detalhe do colaborador. */
export const TAG_ESOCIAL = {
  pendente: { label: 'eSocial pendente', status: 'warning' },
  enviado: { label: 'Enviado ao eSocial', status: 'info' },
  confirmado: { label: 'Vinculado ao eSocial', status: 'success' },
  rejeitado: { label: 'Rejeitado pelo eSocial', status: 'error' },
} as const;

