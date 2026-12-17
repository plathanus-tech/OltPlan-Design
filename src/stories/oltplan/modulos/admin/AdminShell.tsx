/**
 * Casca do Painel Admin (web): menu lateral à esquerda + conteúdo. Só compõe componentes da Base.
 * O destino de cada item é só demonstração (`onNavigate`).
 */
import { ReactNode, useEffect, useState } from 'react';
import { ArrowLeft, ChartLineUp, Certificate, CreditCard, List, Package, LockKey, SlidersHorizontal, UsersThree, X } from '@phosphor-icons/react';
import { AppHeader, Button, NavItemDef, Sidebar } from '../../../../index';
import { Logo } from '../../Logo';
import { TrilhaProvider, useCelular } from '../../Shell';
import styles from '../../Shell.module.css';
import adm from './Admin.module.css';
import { ADMIN } from './mock';
import { escolherTema } from '../../../../theme';

export const adminItens: NavItemDef[] = [
  { id: 'admin-dashboard', label: 'Dashboard', icon: <ChartLineUp size={16} />, href: '#admin-dashboard' },
  { id: 'admin-clientes', label: 'Clientes', icon: <UsersThree size={16} />, href: '#admin-clientes' },
  { id: 'admin-planos', label: 'Planos', icon: <Package size={16} />, href: '#admin-planos' },
  { id: 'admin-assinaturas', label: 'Assinaturas', icon: <CreditCard size={16} />, href: '#admin-assinaturas' },
  { id: 'admin-certificado', label: 'Certificado digital', icon: <Certificate size={16} />, href: '#admin-certificado' },
  {
    id: 'admin-parametros-grupo', label: 'Parâmetros', icon: <SlidersHorizontal size={16} />,
    children: [
      { id: 'admin-parametros', label: 'Gerais', href: '#admin-parametros' },
      { id: 'admin-servicos-nota', label: 'Serviços', href: '#admin-servicos-nota' },
      { id: 'admin-faq', label: 'Perguntas frequentes', href: '#admin-faq' },
      { id: 'admin-faq-categorias', label: 'Categorias de perguntas', href: '#admin-faq-categorias' },
      { id: 'admin-termos', label: 'Termos e privacidade', href: '#admin-termos' },
    ],
  },
  { id: 'admin-senha', label: 'Alterar senha', icon: <LockKey size={16} />, href: '#admin-senha' },
];

/** Trilha do desktop (igual à do app): a seção do menu (sem o grupo, que não é página) e, no fim, o título da tela. */
function trilhaAdmin(ativo: string, ir?: (id: string) => void) {
  for (const g of adminItens) {
    const item = g.id === ativo && !g.children ? g : g.children?.find((c) => c.id === ativo);
    if (item) return [{ label: item.label, onClick: () => ir?.(item.id) }];
  }
  return [];
}

export function AdminShell({ ativo, children, onNavigate, subtela = false }: {
  ativo: string; children: ReactNode; onNavigate?: (id: string) => void;
  /** Tela interna (novo, editar, detalhe): mostra a trilha acima do título. */
  subtela?: boolean;
}) {
  const celular = useCelular();
  const [aberto, setAberto] = useState(true);
  const [menuAberto, setMenuAberto] = useState(false);
  useEffect(() => { setMenuAberto(false); }, [ativo, subtela, celular]);
  useEffect(() => {
    if (!menuAberto) return undefined;
    const fechar = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuAberto(false); };
    document.addEventListener('keydown', fechar);
    return () => document.removeEventListener('keydown', fechar);
  }, [menuAberto]);
  const [escuro, setEscuro] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark');
  const trocarTema = (dark: boolean) => {
    setEscuro(dark);
    escolherTema(dark ? 'dark' : 'light');
  };
  const inicio = () => onNavigate?.('admin-dashboard');
  const logo = {
    full: <a href="#admin-dashboard" aria-label="Ir para o Dashboard" className={styles.logoLink} onClick={(e) => { e.preventDefault(); inicio(); }}><Logo fundo="escuro" /></a>,
    icon: <a href="#admin-dashboard" aria-label="Ir para o Dashboard" className={styles.logoLink} onClick={(e) => { e.preventDefault(); inicio(); }}><Logo somenteIcone fundo="escuro" /></a>,
  };
  if (celular) {
    const logoCelular = <a href="#admin-dashboard" aria-label="Ir para o Dashboard" className={styles.logoLink} onClick={(e) => { e.preventDefault(); inicio(); }}><Logo /></a>;
    return (
      <div className={styles.appTopo}>
        <div className={styles.cabecalhoApp}>
          <AppHeader
            align="start"
            logo={subtela
              ? <div className={styles.topoTitulo}><Button variant="ghost" iconOnly aria-label="Voltar" iconLeft={<ArrowLeft size={24} />} onClick={() => onNavigate?.(ativo)} />{logoCelular}</div>
              : logoCelular}
            actions={(
              <span className={styles.acaoTopo}>
                <Button
                  variant="ghost" iconOnly aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuAberto}
                  iconLeft={menuAberto ? <X size={24} /> : <List size={24} />} onClick={() => setMenuAberto((v) => !v)}
                />
              </span>
            )}
          />
        </div>
        {menuAberto && (
          <>
            <div className={`${styles.menuBackdrop} ${adm.menuSemBarra}`} onClick={() => setMenuAberto(false)} aria-hidden="true" />
            <div className={`${styles.menuPanel} ${adm.menuSemBarra}`}>
              <Sidebar
                variant="menu" logo={logo} items={adminItens} activeItem={ativo} onNavClick={(id) => { setMenuAberto(false); onNavigate?.(id); }}
                version="Admin v0.1.0" user={ADMIN} onLogout={() => onNavigate?.('admin-sair')} themeToggle={{ dark: escuro, onChange: trocarTema }}
              />
            </div>
          </>
        )}
        <main className={`${styles.mainApp} ${adm.paginaCelular}`}>{children}</main>
      </div>
    );
  }
  return (
    <div className={styles.shell}>
      <div className={styles.sidebarWrap}>
        <Sidebar
          items={adminItens} activeItem={ativo} onNavClick={(id) => onNavigate?.(id)} version="Admin v0.1.0" user={ADMIN}
          onLogout={() => onNavigate?.('admin-sair')} themeToggle={{ dark: escuro, onChange: trocarTema }}
          logo={logo} open={aberto} onToggle={() => setAberto((v) => !v)}
        />
      </div>
      <div className={styles.content}>
        <TrilhaProvider value={subtela ? trilhaAdmin(ativo, onNavigate) : null}>
          <main className={styles.main}>{children}</main>
        </TrilhaProvider>
      </div>
    </div>
  );
}
