/**
 * Par de ícones padrão para ativar e inativar um cadastro (cliente, serviço…), em qualquer tela:
 * bloqueio para inativar, círculo com check para ativar. Assim a pessoa aprende uma vez só.
 */
import { CheckCircle, Prohibit } from '@phosphor-icons/react';

export const iconeInativar = (tamanho = 20) => <Prohibit size={tamanho} aria-hidden="true" />;
export const iconeAtivar = (tamanho = 20) => <CheckCircle size={tamanho} aria-hidden="true" />;
export const iconeSituacao = (ativo: boolean, tamanho = 20) => (ativo ? iconeInativar(tamanho) : iconeAtivar(tamanho));
