/** Casca do site público (web, responsivo): cabeçalho com navegação, conteúdo e rodapé. Só compõe componentes da Base. */
import { ReactNode, useEffect, useRef, useState } from 'react';
import { AppleLogo, GooglePlayLogo, List } from '@phosphor-icons/react';

/** Endereços das lojas: ainda sem a ficha do app publicada, apontam para a página inicial de cada loja. */
export const URL_APP_STORE = 'https://apps.apple.com/br/';
export const URL_GOOGLE_PLAY = 'https://play.google.com/store/apps?hl=pt_BR';
import { AppHeader, Button, Drawer } from '../../../../index';
import { Logo } from '../../Logo';
import { abrirNoNavegador } from '../storyDaRota';
import styles from './Site.module.css';

/** Menu em gaveta até 1023px (celular e tablet): a navegação completa não cabe no cabeçalho em telas menores. */
function useMenuCompacto() {
  const q = '(max-width: 1023px)';
  const [v, setV] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setV(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return v;
}

export type RotaSite = 'site-inicio' | 'site-planos' | 'site-faq' | 'site-termos' | 'site-privacidade';
export interface SiteCtx {
  ir: (rota: RotaSite, ancora?: string) => void;
  /** Leva ao cadastro do app (fora do site). */
  criarConta: () => void;
  entrar: () => void;
}

const abrirApp = (storyId: string) => {
  // Dentro do Navegador de Protótipo, ele troca a tela; fora dele, abre a tela direto
  if (window.parent !== window) { abrirNoNavegador(storyId); return; }
  window.location.assign(`iframe.html?id=${storyId}&viewMode=story`);
};
export const criarContaNoApp = () => abrirApp('oltplan-cliente--cadastro-perfil');
export const entrarNoApp = () => abrirApp('oltplan-cliente--login-web');

const MENU: Array<{ rotulo: string; rota: RotaSite; ancora?: string }> = [
  { rotulo: 'Planos', rota: 'site-planos' },
  { rotulo: 'Perguntas frequentes', rota: 'site-faq' },
];

/** Link de navegação do site: é um <a> de verdade (abre em nova aba, teclado e leitor de tela), mas navega dentro do protótipo. */
export function LinkSite({ ctx, rota, ancora, className, children, aoClicar }: { ctx: SiteCtx; rota: RotaSite; ancora?: string; className?: string; children: ReactNode; aoClicar?: () => void }) {
  return (
    <a href={`#${rota}`} className={className} onClick={(e) => { e.preventDefault(); aoClicar?.(); ctx.ir(rota, ancora); }}>{children}</a>
  );
}

export function SiteShell({ rota, ctx, children }: { rota: RotaSite; ctx: SiteCtx; children: ReactNode }) {
  const celular = useMenuCompacto();
  const [menu, setMenu] = useState(false);
  const topo = useRef<HTMLDivElement>(null);
  useEffect(() => { setMenu(false); }, [rota, celular]);

  const logo = (
    <a href="#site-inicio" aria-label="Ir para a página inicial" className={styles.logoLink} onClick={(e) => { e.preventDefault(); ctx.ir('site-inicio'); }}><Logo /></a>
  );
  const nav = (aoClicar?: () => void, classe = styles.nav) => (
    <nav aria-label="Principal" className={classe}>
      {MENU.map((m) => <LinkSite key={m.rotulo} ctx={ctx} rota={m.rota} ancora={m.ancora} aoClicar={aoClicar} className={`${styles.navLink} ${m.rota === rota && !m.ancora ? styles.navAtivo : ''}`}>{m.rotulo}</LinkSite>)}
    </nav>
  );

  return (
    <div className={styles.site} ref={topo}>
      <a href="#conteudo-site" className={styles.pular}>Ir para o conteúdo</a>
      <AppHeader
        align="start" logo={logo}
        actions={celular ? (
          <span className={styles.acoesCelular}>
            <Button size="sm" onClick={ctx.criarConta}>Criar conta</Button>
            <Button variant="ghost" iconOnly aria-label="Abrir menu" aria-expanded={menu} iconLeft={<List size={24} />} onClick={() => setMenu(true)} />
          </span>
        ) : (
          <span className={styles.acoesDesktop}>
            {nav()}
            <Button variant="ghost" onClick={ctx.entrar}>Entrar</Button>
            <Button onClick={ctx.criarConta}>Criar conta</Button>
          </span>
        )}
      />
      <main id="conteudo-site" key={rota} className={`${styles.principal} ${styles.pagina}`}>{children}</main>
      <footer className={styles.rodape}>
        <div className={styles.contenedor}>
          <div className={styles.rodapeTopo}>
            <div className={styles.rodapeMarca}>
              {logo}
              <p className={styles.rodapeTexto}>Sua rotina fiscal e trabalhista, simples e no celular.</p>
              <div className={styles.lojas}>
                <a className={styles.loja} aria-label="Baixar na App Store (abre em nova aba)" href={URL_APP_STORE} target="_blank" rel="noopener noreferrer">
                  <AppleLogo size={28} weight="fill" aria-hidden="true" />
                  <span className={styles.lojaTextos}><span className={styles.lojaPequeno}>Baixar na</span><span className={styles.lojaNome}>App Store</span></span>
                </a>
                <a className={styles.loja} aria-label="Disponível no Google Play (abre em nova aba)" href={URL_GOOGLE_PLAY} target="_blank" rel="noopener noreferrer">
                  <GooglePlayLogo size={28} weight="fill" aria-hidden="true" />
                  <span className={styles.lojaTextos}><span className={styles.lojaPequeno}>Disponível no</span><span className={styles.lojaNome}>Google Play</span></span>
                </a>
              </div>
            </div>
            <nav aria-label="Rodapé" className={styles.rodapeLinks}>
              <LinkSite ctx={ctx} rota="site-planos" className={styles.navLink}>Planos</LinkSite>
              <LinkSite ctx={ctx} rota="site-faq" className={styles.navLink}>Perguntas frequentes</LinkSite>
              <LinkSite ctx={ctx} rota="site-termos" className={styles.navLink}>Termos de uso</LinkSite>
              <LinkSite ctx={ctx} rota="site-privacidade" className={styles.navLink}>Política de privacidade</LinkSite>
            </nav>
          </div>
          <p className={styles.direitos}>© 2026 OltPlan. Todos os direitos reservados.</p>
        </div>
      </footer>
      <Drawer open={menu} onClose={() => setMenu(false)} title="Menu" size="sm">
        <div className={styles.menuCelular}>
          {nav(() => setMenu(false), styles.navColuna)}
          <Button variant="secondary" onClick={() => { setMenu(false); ctx.entrar(); }}>Entrar</Button>
        </div>
      </Drawer>
    </div>
  );
}
