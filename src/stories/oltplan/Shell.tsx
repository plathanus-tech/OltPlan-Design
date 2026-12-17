/**
 * Casca da área logada (cliente do OltPlan): menu lateral à esquerda + conteúdo.
 * Desktop: Sidebar fixa, recolhível. Celular (< 768px): cabeçalho com botão de menu e painel sobre o conteúdo.
 * Só compõe componentes da Base. O destino de cada item é só demonstração (`onNavigate`).
 */
import { ReactElement, ReactNode, cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, Bell, Certificate, Coins, DotsThree, House, Receipt, Sparkle, Storefront, UserCircle, UsersThree,
} from '@phosphor-icons/react';
import logoEmpresa from '../../assets/exemplo/logo-marina-duarte-icone.svg';
import { AppHeader, BottomNav, Breadcrumb, BreadcrumbItem, Button, NavItemDef, Sidebar, useToast } from '../../index';
import { Logo } from './Logo';
import { Perfil, USUARIO } from './mock';
import { escolherTema } from '../../theme';
import styles from './Shell.module.css';

/** Itens do menu. Subitens sem ícone (a linha da árvore já mostra a hierarquia). */
export function menuItens(perfis: Perfil[]): NavItemDef[] {
  const temMei = perfis.includes('mei');
  const itens: NavItemDef[] = [
    { id: 'inicio', label: 'Início', icon: <House size={16} />, href: '#inicio' },
  ];
  if (temMei) {
    itens.push(
      {
        id: 'vendas', label: 'Vendas', icon: <Storefront size={16} />,
        children: [
          { id: 'orcamentos', label: 'Orçamentos', href: '#orcamentos' },
          { id: 'clientes', label: 'Clientes', href: '#clientes' },
        ],
      },
      { id: 'notas', label: 'Fiscal', icon: <Receipt size={16} />, href: '#notas' },
      {
        id: 'financeiro', label: 'Financeiro', icon: <Coins size={16} />,
        children: [
          { id: 'faturamento', label: 'Faturamento e limite', href: '#faturamento' },
          { id: 'debitos', label: 'Débitos', href: '#debitos' },
        ],
      },
    );
  }
  const soEmpregador = !temMei;
  // Quem é só empregador doméstico não tem Fiscal (notas fiscais); o recolhimento dele é pelo DAE, em Guias
  itens.push({
    id: "pessoal", label: "Equipe", icon: <UsersThree size={16} />,
    children: [
      { id: "colaboradores", label: "Colaboradores", href: "#colaboradores" },
      { id: "folha", label: "Folha de pagamento", href: "#folha" },
      { id: "guias", label: "Guias", href: "#guias" },
    ],
  });
  // Quem é só empregador usa Início, Folha de pagamento, Débitos tributários e Minha conta (que inclui a Assinatura).
  if (soEmpregador) itens.push({ id: "debitos", label: "Débitos", icon: <Coins size={16} />, href: "#debitos" });
  itens.push({ id: "assistente", label: "Assistente", icon: <Sparkle size={16} />, href: "#assistente" });
  if (!soEmpregador) itens.push({ id: "certificado", label: "Certificado digital", icon: <Certificate size={16} />, href: "#certificado" });
  itens.push({
    id: "conta", label: "Minha conta", icon: <UserCircle size={16} />,
    children: [
      { id: "perfil", label: "Meu perfil", href: "#perfil" },
      { id: "perfil-senha", label: "Alterar senha", href: "#perfil-senha" },
      ...(soEmpregador ? [] : [
        { id: "empresa", label: "Minha empresa", href: "#empresa" },
        { id: "servicos", label: "Serviços", href: "#servicos" },
      ]),
      { id: "assinatura", label: "Assinatura", href: "#assinatura" },
      { id: "termos", label: "Termos e privacidade", href: "#termos" },
    ],
  });
  return itens;
}

/** Logo da marca (monograma + nome). Versão compacta: só o monograma. */
/** O logo é sempre um atalho para o Início. */
function LogoInicio({ ir, children }: { ir: () => void; children: ReactNode }) {
  return (
    <a
      href="#inicio" aria-label="Ir para o Início" className={styles.logoLink}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); ir(); }}
    >{children}</a>
  );
}
const logoDe = (ir: () => void) => ({
  full: <LogoInicio ir={ir}><Logo fundo="escuro" /></LogoInicio>,
  icon: <LogoInicio ir={ir}><Logo somenteIcone fundo="escuro" /></LogoInicio>,
});

/**
 * Barra inferior do celular: cinco áreas fixas (Início, Orçamentos, Fiscal, Equipe, Mais). Orçamentos e Fiscal abrem direto a lista (Notas fiscais). Cada aba lista as telas que
 * pertencem a ela, para continuar marcada nas páginas internas. "Mais" reúne o que não está nas outras quatro.
 * Só empregador não tem Orçamentos nem Fiscal: usa Início, Folha, Débitos, Minha conta e Mais.
 */
function abasCelular(perfis: Perfil[]): Array<{ id: string; label: string; icon: ReactNode; grupo: string[] }> {
  const inicio = { id: "inicio", label: "Início", icon: <House size={24} />, grupo: ["inicio"] };
  const pessoal = (label: string) => ({ id: "pessoal", label, icon: <UsersThree size={24} />, grupo: ["pessoal", "colaboradores", "folha", "guias"] });
  if (!perfis.includes("mei")) {
    return [
      inicio, pessoal("Folha"),
      { id: "debitos", label: "Débitos", icon: <Coins size={24} />, grupo: ["debitos"] },
      { id: "perfil", label: "Conta", icon: <UserCircle size={24} />, grupo: ["perfil", "perfil-senha", "assinatura", "termos"] },
    ];
  }
  return [
    inicio,
    { id: "orcamentos", label: "Orçamentos", icon: <Storefront size={24} />, grupo: ["orcamentos"] },
    { id: "notas", label: "Fiscal", icon: <Receipt size={24} />, grupo: ["notas"] },
    pessoal("Equipe"),
  ];
}

const VERSAO = 'v0.1.0';
const CHAVE_MENU = 'oltplan-menu-aberto';

/** true no celular e no tablet (≤1023px): o conteúdo usa o layout do celular (listas em cartões, espaçamentos e botões do celular). No tablet o menu lateral continua. */
export function useCompacto() {
  const [compacto, setCompacto] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const on = () => setCompacto(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return compacto;
}

/** true só no celular (≤767px): troca a casca (barra superior e barra inferior no lugar do menu lateral). */
export function useCelular() {
  const [celular, setCelular] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setCelular(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return celular;
}

/** No celular, telas internas mostram o título da página no topo (ao lado da seta Voltar). A página avisa o título por aqui. */
const TopoContext = createContext<{ topo: boolean; celular: boolean; definir: (titulo: string) => void; definirAcao: (acao: ReactNode) => void; definirAbas: (abas: ReactNode) => void }>({
  topo: false, celular: false, definir: () => {}, definirAcao: () => {}, definirAbas: () => {},
});

/** Permite a uma página trocar a ação do canto direito do cabeçalho do app (ex.: no lugar do sino, quando já está em Notificações). */
export function useAcaoTopo() {
  const { celular, definirAcao, definirAbas } = useContext(TopoContext);
  return { celular, definirAcao, definirAbas };
}

/** Desktop: trilha das telas de terceiro nível (Área › Seção › Tela). A página só acrescenta o título dela no fim. */
const TrilhaContext = createContext<BreadcrumbItem[] | null>(null);
/** Outras cascas (ex.: Admin) fornecem a trilha do mesmo jeito; o PageHeader a mostra no desktop. */
export const TrilhaProvider = TrilhaContext.Provider;

/** Caminho do item ativo no menu: [grupo, seção] ou só [seção]. O grupo leva à primeira seção dele. */
function trilhaDe(ativo: string, perfis: Perfil[], ir: (id: string) => void): BreadcrumbItem[] {
  for (const g of menuItens(perfis)) {
    if (g.id === ativo && !g.children) return [{ label: g.label, onClick: () => ir(g.id) }];
    const filho = g.children?.find((c) => c.id === ativo);
    // O grupo (ex.: Vendas) não é uma página: fica de fora da trilha, que só leva a telas que existem
    if (filho) return [{ label: filho.label, onClick: () => ir(filho.id) }];
  }
  return [];
}

export interface ClienteShellProps {
  /** Item ativo do menu. */
  ativo: string;
  /** Perfis do usuário: define quais áreas aparecem. */
  perfis?: Perfil[];
  children: ReactNode;
  onNavigate?: (id: string) => void;
  /** Tela interna (não é uma aba/menu): mostra a seta Voltar no cabeçalho do celular. */
  voltar?: () => void;
  /** Tipo de tela interna no celular: `detalhe` (fundo branco, cartões cinza bem claro) ou `form` (formulário direto na tela, sem cartões). */
  modo?: 'detalhe' | 'form';
  /** Tela de terceiro nível (novo, editar, detalhe): no desktop mostra a trilha Área › Seção › Tela acima do título. */
  subtela?: boolean;
}

export function ClienteShell({ ativo, perfis = ['mei'], children, onNavigate, voltar, modo, subtela }: ClienteShellProps) {
  const celular = useCelular();
  const [aberto, setAberto] = useState(() => {
    try { return localStorage.getItem(CHAVE_MENU) !== 'false'; } catch { return true; }
  });
  const [tituloTopo, setTituloTopo] = useState('');
  const [acaoTopo, setAcaoTopo] = useState<ReactNode>(null);
  const [abasTopo, setAbasTopo] = useState<ReactNode>(null);
  const [escuro, setEscuro] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark');
  const itens = menuItens(perfis);

  const alternar = () => {
    setAberto((v) => {
      try { localStorage.setItem(CHAVE_MENU, String(!v)); } catch { /* sem armazenamento */ }
      return !v;
    });
  };
  const trocarTema = (dark: boolean) => {
    setEscuro(dark);
    escolherTema(dark ? 'dark' : 'light');
  };
  const navegar = (id: string) => onNavigate?.(id);

  const logo = logoDe(() => navegar('inicio'));
  const comum = {
    items: itens, activeItem: ativo, onNavClick: navegar, version: VERSAO,
    // MEI: o avatar é o logotipo da empresa (o mesmo do PDF do orçamento, enviado em Minha empresa)
    user: perfis.includes('mei') ? { ...USUARIO, avatar: logoEmpresa } : USUARIO, onLogout: () => onNavigate?.('sair'),
    themeToggle: { dark: escuro, onChange: trocarTema },
  };

  if (celular) {
    const abas = abasCelular(perfis);
    const emAba = abas.some((a) => a.grupo.includes(ativo));
    return (
      <TopoContext.Provider value={{ topo: !!voltar, celular: true, definir: setTituloTopo, definirAcao: setAcaoTopo, definirAbas: setAbasTopo }}>
      <div className={styles.appTopo}>
        <div className={styles.cabecalhoApp}>
        <AppHeader
          align="start"
          logo={voltar
            ? (
              <div className={styles.topoTitulo}>
                <Button variant="ghost" iconOnly aria-label="Voltar" iconLeft={<ArrowLeft size={24} />} onClick={voltar} />
                <span className={styles.topoTexto}>{tituloTopo}</span>
              </div>
            )
            : <LogoInicio ir={() => navegar('inicio')}><Logo /></LogoInicio>}
          actions={acaoTopo ? <span className={styles.acaoLink}>{acaoTopo}</span> : <span className={styles.acaoTopo}><Button variant="ghost" iconOnly aria-label="Notificações (5 novas)" iconLeft={<Bell size={24} />} onClick={() => onNavigate?.('notificacoes')} /></span>}
        />
        {abasTopo && <div className={styles.abasTopo}>{abasTopo}</div>}
        </div>
        <main className={`${styles.mainApp} ${modo === 'form' ? styles.plano : modo === 'detalhe' ? styles.detalhe : ''}`}>{children}</main>
        <BottomNav
          onSelect={navegar}
          items={[
            ...abas.map((a) => {
              const ativa = a.grupo.includes(ativo);
              return { id: a.id, label: a.label, icon: cloneElement(a.icon as ReactElement<{ weight?: string }>, { weight: ativa ? 'fill' : 'regular' }), active: ativa };
            }),
            { id: "mais", label: "Mais", icon: <DotsThree size={24} weight="bold" />, active: !emAba },
          ]}
        />
      </div>
      </TopoContext.Provider>
    );
  }

  return (
    <div className={styles.shell}>
      <div className={styles.sidebarWrap}>
        <Sidebar {...comum} logo={logo} open={aberto} onToggle={alternar} />
      </div>
      <div className={styles.content}>
        <TrilhaContext.Provider value={subtela ? trilhaDe(ativo, perfis, navegar) : null}>
          <main className={styles.main}>{children}</main>
        </TrilhaContext.Provider>
      </div>
    </div>
  );
}

/** Cabeçalho de página: título (h1), apoio e ações. */
export function PageHeader({ titulo, apoio, acoes, compacto: junto, tituloNaPagina }: { titulo: string; apoio?: ReactNode; acoes?: ReactNode; /** Celular: o título (heading 6) fica na página, ao lado das ações, e não na barra do topo. */ tituloNaPagina?: boolean; /** Listagens: filtros logo abaixo, com menos espaço. */ compacto?: boolean }) {
  const celular = useCelular();
  const { topo, definir } = useContext(TopoContext);
  const trilha = useContext(TrilhaContext);
  useEffect(() => { if (topo) definir(tituloNaPagina ? '' : titulo); }, [topo, titulo, tituloNaPagina, definir]);
  // No celular o botão de criar vira só o ícone ao lado do título (o rótulo segue como nome acessível).
  const compacto = (el: ReactElement<{ children?: ReactNode; iconLeft?: ReactNode; iconOnly?: boolean }>) => (
    el.props.iconLeft && typeof el.props.children === 'string'
      ? cloneElement(el, { iconOnly: true, 'aria-label': el.props.children, children: undefined } as never)
      : el
  );
  const botao = useCompacto() && isValidElement<{ children?: ReactNode; iconLeft?: ReactNode }>(acoes) ? compacto(acoes) : acoes;
  return (
    <>
    {!celular && trilha && trilha.length > 0 && <div className={styles.trilha}><Breadcrumb items={[...trilha, { label: titulo }]} /></div>}
    <header className={`${styles.pageHeader} ${topo && !tituloNaPagina && !apoio && !botao ? styles.pageHeaderVazio : ''} ${junto ? styles.pageHeaderJunto : ''}`}>
      <h1 className={`${styles.pageTitle} ${topo && !tituloNaPagina ? styles.tituloNoTopo : ''} ${tituloNaPagina ? styles.pageTitleNaPagina : ''}`}>{titulo}</h1>
      {apoio && <p className={styles.pageSubtitle}>{apoio}</p>}
      {botao && <div className={styles.pageActions}>{botao}</div>}
    </header>
    </>
  );
}

/** Classifica a rota para o modo da tela interna no celular. */
export function modoDaRota(id: string): 'detalhe' | 'form' | undefined {
  if (id.includes('detalhe')) return 'detalhe';
  if (/(novo|nova|editar|senha|excluir|plano|cadastro)/.test(id)) return 'form';
  return undefined;
}

/** Ao mudar `chave` (a tela atual), fecha os avisos persistentes da tela anterior (ex.: "Falta preencher alguns campos"). Renderize dentro do ToastProvider. */
export function LimparAvisosAoTrocar({ chave }: { chave: string }) {
  const { clearPersistent } = useToast();
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    clearPersistent();
  }, [chave]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
