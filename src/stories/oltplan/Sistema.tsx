/**
 * Sistema do cliente de ponta a ponta (demonstração), app first: abre no login.
 * Login → (sem conta) cadastro → área logada. “Esqueci minha senha” usa a jornada de Acesso da Base.
 * Tudo é simulado e nada é salvo.
 */
import { useState } from 'react';
import { ToastProvider } from '../../index';
import { CodeScreen, NewPasswordScreen, RecoverScreen } from '../telas/acesso/AcessoTelas';
import { Cadastro } from './Cadastro';
import { Complementar, GrupoId, gruposDe } from './Complementar';
import { Dashboard } from './Dashboard';
import { Login } from './Login';
import { Splash } from './Splash';
import { ClienteShell, LimparAvisosAoTrocar, modoDaRota } from './Shell';
import { rotasDoApp } from './modulos/registro';
import { voltarDe } from './modulos/hubs/Hubs';
import type { Perfil } from './mock';

type Tela = 'splash' | 'login' | 'cadastro' | 'recuperar' | 'codigo' | 'nova-senha' | 'app';

export function Sistema({ perfisIniciais, comecarLogado = false }: { perfisIniciais?: Perfil[]; comecarLogado?: boolean }) {
  const [tela, setTela] = useState<Tela>(comecarLogado ? 'app' : 'splash');
  const [perfis, setPerfis] = useState<Perfil[]>(perfisIniciais ?? ['mei']);
  const [email, setEmail] = useState<string | undefined>();
  const [atual, setAtual] = useState('inicio');
  const [senhaAlterada, setSenhaAlterada] = useState(false);
  const [feitos, setFeitos] = useState<GrupoId[]>([]);

  const acesso = (to: string, dados?: { email?: string }) => {
    if (dados?.email) setEmail(dados.email);
    setSenhaAlterada(to === 'login-senha-alterada');
    setTela(to.startsWith('login') ? 'login' : (to as Tela));
  };

  return (
    <ToastProvider>
      {tela === 'splash' && <Splash onFim={() => setTela('login')} />}
      {tela === 'login' && <Login senhaAlterada={senhaAlterada} onEntrar={() => setTela('app')} onCriarConta={() => setTela('cadastro')} onEsqueci={() => setTela('recuperar')} />}
      {tela === 'cadastro' && (
        <Cadastro onVoltarLogin={() => setTela('login')} onConcluir={(p) => { setPerfis(p.length ? p : ['mei']); setTela('app'); }} />
      )}
      {tela === 'recuperar' && <RecoverScreen onNavigate={acesso} />}
      {tela === 'codigo' && <CodeScreen email={email} onNavigate={acesso} />}
      {tela === 'nova-senha' && <NewPasswordScreen onNavigate={acesso} />}
      {tela === 'app' && (
        <ClienteShell
          ativo={rotasDoApp[atual]?.ativo ?? atual} perfis={perfis}
          voltar={atual === 'cadastro' ? () => setAtual('inicio') : voltarDe(atual, rotasDoApp[atual]?.ativo ?? atual, perfis) ? () => { const pai = voltarDe(atual, rotasDoApp[atual]?.ativo ?? atual, perfis)!; setAtual(rotasDoApp[pai] ? pai : 'inicio'); } : undefined}
          modo={modoDaRota(atual)} subtela={atual !== (rotasDoApp[atual]?.ativo ?? atual)} onNavigate={(id) => (id === 'sair' ? setTela('login') : setAtual(id))}>
          <LimparAvisosAoTrocar chave={atual} />
          {atual === 'cadastro'
            ? <Complementar perfis={perfis} feitos={feitos} onSalvar={(id) => setFeitos((x) => [...new Set([...x, id])])} onNavigate={setAtual} />
            : rotasDoApp[atual]
              ? rotasDoApp[atual].render({ perfis, pendentes: comecarLogado ? [] : gruposDe(perfis).filter((g) => !feitos.includes(g.id)).map((g) => g.id), ir: (id) => { if (id === 'sair') setTela('login'); else if (id === 'inicio' || id === 'cadastro' || rotasDoApp[id]) setAtual(id); } })
              : <Dashboard mei={perfis.includes('mei')} onNavigate={setAtual} grupos={comecarLogado ? undefined : gruposDe(perfis)} feitos={feitos} />}
        </ClienteShell>
      )}
    </ToastProvider>
  );
}
