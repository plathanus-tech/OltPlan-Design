/** Moldura das stories do Admin: põe a tela dentro da casca e deixa navegar entre as rotas. Só para stories e para o Sistema. */
import { useState, type ReactNode } from 'react';
import { AdminShell } from './AdminShell';
import { LimparAvisosAoTrocar } from '../../Shell';
import { rotas as rotasPadrao } from './rotas';
import type { AdminCtx, AdminRotas } from './tipos';
import { abrirNoNavegador, avisarNavegador } from '../storyDaRota';

export function MolduraAdmin({ rotas = {}, inicial }: { rotas?: AdminRotas; inicial: string }) {
  const [rota, setRota] = useState(inicial);
  const todas: AdminRotas = { ...rotasPadrao, ...rotas };
  const ir = (id: string) => {
    if (id === 'admin-sair') { abrirNoNavegador('oltplan-admin-acesso--login-tela'); return; }
    if (todas[id]) { setRota(id); avisarNavegador(id); }
  };
  const ctx: AdminCtx = { ir };
  const atual = todas[rota];
  return <AdminShell ativo={atual.ativo} onNavigate={ir} subtela={rota !== atual.ativo}><LimparAvisosAoTrocar chave={rota} />{atual.render(ctx) as ReactNode}</AdminShell>;
}
