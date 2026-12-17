/**
 * Painel Admin de ponta a ponta (demonstração): login → painel. “Esqueci minha senha” usa a jornada de Acesso da Base.
 * Tudo é simulado e nada é salvo. Senha de demonstração: a mesma do login do app.
 */
import { useState } from 'react';
import { ToastProvider } from '../../../../index';
import { CodeScreen, NewPasswordScreen, RecoverScreen } from '../../../telas/acesso/AcessoTelas';
import { Login } from '../../Login';
import { AdminShell } from './AdminShell';
import { LimparAvisosAoTrocar } from '../../Shell';
import { rotas } from './rotas';

type Tela = 'login' | 'recuperar' | 'codigo' | 'nova-senha' | 'app';

export function SistemaAdmin({ comecarLogado = false }: { comecarLogado?: boolean }) {
  const [tela, setTela] = useState<Tela>(comecarLogado ? 'app' : 'login');
  const [atual, setAtual] = useState('admin-dashboard');
  const [email, setEmail] = useState<string | undefined>();
  const [senhaAlterada, setSenhaAlterada] = useState(false);
  const acesso = (to: string, dados?: { email?: string }) => {
    if (dados?.email) setEmail(dados.email);
    setSenhaAlterada(to === 'login-senha-alterada');
    setTela(to.startsWith('login') ? 'login' : (to as Tela));
  };
  const ir = (id: string) => { if (id === 'admin-sair') setTela('login'); else if (rotas[id]) setAtual(id); };
  return (
    <ToastProvider>
      {tela === 'login' && <Login admin web senhaAlterada={senhaAlterada} onEntrar={() => setTela('app')} onEsqueci={() => setTela('recuperar')} />}
      {tela === 'recuperar' && <RecoverScreen onNavigate={acesso} />}
      {tela === 'codigo' && <CodeScreen email={email} onNavigate={acesso} />}
      {tela === 'nova-senha' && <NewPasswordScreen onNavigate={acesso} />}
      {tela === 'app' && <AdminShell ativo={rotas[atual].ativo} onNavigate={ir} subtela={atual !== rotas[atual].ativo}><LimparAvisosAoTrocar chave={atual} />{rotas[atual].render({ ir })}</AdminShell>}
    </ToastProvider>
  );
}
