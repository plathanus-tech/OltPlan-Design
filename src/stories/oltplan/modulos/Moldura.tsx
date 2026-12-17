/**
 * Moldura das stories dos módulos: põe a tela dentro da casca do app (ClienteShell) e deixa navegar entre as
 * rotas do próprio módulo. O perfil vem do seletor do protótipo (`?perfil=mei|empregador|ambos`).
 * Só para stories e para o Sistema; não faz parte do produto final.
 */
import { useState } from 'react';
import type { Perfil } from '../mock';
import { ClienteShell, LimparAvisosAoTrocar, modoDaRota } from '../Shell';
import { Dashboard } from '../Dashboard';
import { Complementar } from '../Complementar';
import { rotasDoApp } from './registro';
import { voltarDe } from './hubs/Hubs';
import type { Rotas } from './tipos';
import { abrirNoNavegador, avisarNavegador } from './storyDaRota';
import { planoMinimoPara } from './perfisConta';

const POR_PERFIL: Record<string, Perfil[]> = { mei: ['mei'], empregador: ['empregador'], ambos: ['mei', 'empregador'] };

export function perfisDaUrl(padrao: 'mei' | 'empregador' | 'ambos' = 'mei'): Perfil[] {
  const p = new URLSearchParams(window.location.search).get('perfil') ?? '';
  return POR_PERFIL[p] ?? POR_PERFIL[padrao];
}

export function Moldura({ rotas, inicial, perfilPadrao = 'mei', pendentes }: { rotas: Rotas; inicial: string; perfilPadrao?: 'mei' | 'empregador' | 'ambos'; pendentes?: string[] }) {
  const base = perfisDaUrl(perfilPadrao);
  // Perfis e plano mudam dentro da story (Meu perfil → Alterar meus perfis); sem mudança, valem o seletor do protótipo
  const [conta, setConta] = useState<{ perfis: Perfil[]; plano: string } | null>(null);
  const perfis = conta?.perfis ?? base;
  const plano = conta?.plano ?? planoMinimoPara(base).id;
  const alterarPerfis = (p: Perfil[], pl?: string) => setConta({ perfis: p, plano: pl ?? plano });
  const [rota, setRota] = useState(inicial);
  // Navega também para telas de outros módulos (menu e abas funcionam como no app)
  const todas: Rotas = {
    ...rotasDoApp,
    inicio: { ativo: 'inicio', render: (c) => <Dashboard mei={c.perfis.includes('mei')} onNavigate={c.ir} /> },
    cadastro: { ativo: 'inicio', render: (c) => <Complementar perfis={c.perfis} feitos={[]} onNavigate={() => c.ir('inicio')} /> },
    ...rotas,
  };
  const ir = (id: string) => {
    if (id === 'sair') { abrirNoNavegador('oltplan-cliente--login-tela'); return; }
    if (todas[id]) { setRota(id); avisarNavegador(id); }
  };
  const atual = todas[rota];
  return (
    <ClienteShell
      key={base.join('-')} ativo={atual.ativo} perfis={perfis} onNavigate={ir}
      voltar={voltarDe(rota, atual.ativo, perfis) ? () => ir(todas[voltarDe(rota, atual.ativo, perfis)!] ? voltarDe(rota, atual.ativo, perfis)! : 'inicio') : undefined}
      modo={modoDaRota(rota)} subtela={rota !== atual.ativo}
    >
      <LimparAvisosAoTrocar chave={rota} />
      {atual.render({ perfis, ir, pendentes, plano, alterarPerfis })}
    </ClienteShell>
  );
}
