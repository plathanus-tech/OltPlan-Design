import { ComponentType, MouseEvent, ReactElement, ReactNode, useEffect, useId, useRef, useState } from 'react';
import { SignOut, CaretDown, CaretLeft, CaretRight, Moon, Sun } from '@phosphor-icons/react';
import { Avatar } from '../Avatar/Avatar';
import { Tooltip } from '../Tooltip/Tooltip';
import { Popover } from '../Popover/Popover';
import { cx } from '../../utils/cx';
import styles from './Sidebar.module.css';

export type NavItemDef = {
  id: string;
  label: string;
  icon: ReactNode;
  /**
   * URL de destino. Quando presente, o item é renderizado como link real (`<a>`, ou
   * `linkComponent` quando informado) — preserva Ctrl/Cmd+clique, abrir em nova aba, etc.
   * Sem `href`, o item é um `<button>` (ação local, sem navegação real).
   */
  href?: string;
  /** Mostra ponto de notificação */
  dot?: boolean;
  /** Texto para leitores de tela quando há `dot` (ex.: "Novas notificações"). */
  dotLabel?: string;
  /**
   * Subitens. O item vira um grupo recolhível (accordion): clicar nele só expande/recolhe e a
   * navegação acontece nos subitens (recuados, em fonte menor, ícone opcional). Com o menu recolhido,
   * clicar no grupo abre os subitens num popover ao lado do item (o menu continua recolhido). Um nível apenas; `href` do grupo é ignorado.
   */
  children?: NavSubItemDef[];
};

/** Subitem de um grupo: mesma identificação e navegação do item; o ícone é opcional. */
export type NavSubItemDef = Pick<NavItemDef, 'id' | 'label' | 'href'> & {
  /** Ícone opcional. Prefira sem: a linha da árvore já mostra a hierarquia. Se usar, use em todos os subitens do grupo. */
  icon?: ReactNode;
};

export type SidebarUser = {
  name: string;
  email?: string;
  /** Imagem do avatar (ex.: logotipo da empresa). Sem ela, mostra as iniciais do nome. */
  avatar?: string;
};

/** Props recebidas pelo componente de link para itens com `href` (compatível com `<a>` nativo). */
export type SidebarLinkProps = {
  href: string;
  className?: string;
  title?: string;
  'aria-label'?: string;
  'aria-current'?: 'page';
  onClick?: () => void;
  children?: ReactNode;
};

/** Seletor de tema claro/escuro exibido no pé do menu. */
export type SidebarThemeToggle = {
  /** Tema atual: `true` = escuro. */
  dark: boolean;
  /** Recebe o tema escolhido (`true` = escuro). */
  onChange: (dark: boolean) => void;
  /** Textos para i18n. Padrão: `{ group: 'Tema', light: 'Claro', dark: 'Escuro' }`. */
  labels?: { group: string; light: string; dark: string };
};

export type SidebarProps = {
  /** Itens de navegação. A filtragem por papel/permissão é responsabilidade do produto. */
  items: NavItemDef[];
  /** Logo do produto: `full` (menu aberto) e `icon` (menu recolhido; se omitido, usa `full`). Não aparece em `variant="menu"`. */
  logo: { full: ReactNode; icon?: ReactNode };
  open?: boolean;
  onToggle?: () => void;
  /** `id` do item (ou subitem) ativo. O grupo que contém o subitem ativo abre automaticamente. */
  activeItem?: string;
  /** Chamado ao clicar em qualquer item ou subitem (com ou sem `href`) — ex.: fechar o menu no mobile. */
  onNavClick?: (id: string) => void;
  user?: SidebarUser;
  /** Se omitido, o item de saída não é exibido. */
  onLogout?: () => void;
  /**
   * Seletor de tema claro/escuro (controle segmentado com `aria-pressed`) no pé do menu.
   * Com o menu recolhido, mostra só os ícones. Sem `themeToggle`, o controle não é exibido.
   */
  themeToggle?: SidebarThemeToggle;
  /**
   * Versão do produto (ex.: `v1.0.0`), em texto pequeno na parte inferior do menu, abaixo de “Sair”; aparece também
   * com o menu recolhido. **Obrigatória:** informe a versão do build (ex.: `package.json`).
   */
  version: string;
  /** Textos para i18n. */
  labels?: { nav: string; open: string; close: string; logout: string };
  /**
   * Componente de link do roteador da aplicação (ex.: adaptador para o `Link` do React Router
   * ou do Next.js), usado no lugar de `<a>` para itens com `href`. Padrão: `<a>` nativo.
   */
  linkComponent?: ComponentType<SidebarLinkProps>;
  /**
   * `rail` (padrão): barra lateral recolhível com logo, usuário e saída.
   * `menu`: só a lista de links, em largura total e sempre aberta, para o painel de menu mobile
   * aberto abaixo do header (sem logo e sem botão de recolher; usuário e saída ficam no pé).
   */
  variant?: 'rail' | 'menu';
};

const DEFAULT_LABELS = {
  nav: 'Navegação principal',
  open: 'Abrir menu',
  close: 'Fechar menu',
  logout: 'Sair',
};

const DEFAULT_THEME_LABELS = { group: 'Tema', light: 'Claro', dark: 'Escuro' };

/** Navegação lateral recolhível para áreas logadas (dashboards, painéis administrativos). */
export function Sidebar({
  items,
  logo,
  open: openProp = true,
  onToggle,
  activeItem,
  onNavClick,
  user,
  onLogout,
  themeToggle,
  version,
  labels = DEFAULT_LABELS,
  linkComponent,
  variant = 'rail',
}: SidebarProps) {
  const isMenu = variant === 'menu';
  const open = isMenu || openProp;
  const LinkTag = linkComponent ?? 'a';
  const baseId = useId();

  // Grupos abertos. Começa aberto o grupo que contém o item ativo e, ao navegar para um subitem,
  // o grupo dele é aberto (o usuário pode recolher manualmente depois).
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => Object.fromEntries(
    items.filter(i => i.children?.some(c => c.id === activeItem)).map(i => [i.id, true]),
  ));
  useEffect(() => {
    const parent = items.find(i => i.children?.some(c => c.id === activeItem));
    if (parent) setExpanded(e => (e[parent.id] ? e : { ...e, [parent.id]: true }));
  }, [activeItem, items]);

  // Menu recolhido: grupo cujo popover de subitens está aberto, e o botão onde ele ancora
  const [popGroup, setPopGroup] = useState<string | null>(null);
  const popAnchor = useRef<HTMLElement>(null);
  useEffect(() => { if (open) setPopGroup(null); }, [open]);

  /** Menu recolhido: o nome do item aparece num Tooltip à direita (no hover e no foco por teclado). O item já tem o
   *  nome em `aria-label`, então a dica não vira descrição (o leitor de tela não repete o texto). */
  const withTip = (label: string, node: ReactElement, key?: string, fullWidth = true) =>
    open ? node : (
      <Tooltip key={key} content={label} placement="right" describe={false} fullWidth={fullWidth}>{node}</Tooltip>
    );

  const renderGroup = (item: NavItemDef & { children: NavSubItemDef[] }) => {
    const hasActiveChild = item.children.some(c => c.id === activeItem);
    const isOpen = open && !!expanded[item.id];
    const groupId = `${baseId}-group-${item.id}`;
    const toggleGroup = (e: MouseEvent<HTMLButtonElement>) => {
      if (!open) { // recolhido: os subitens abrem num popover ao lado, sem expandir o menu
        (popAnchor as { current: HTMLElement | null }).current = e.currentTarget;
        setPopGroup(g => (g === item.id ? null : item.id));
        return;
      }
      setExpanded(x => ({ ...x, [item.id]: !x[item.id] }));
    };
    return (
      <div key={item.id} className={cx(styles.group, isOpen && styles.groupOpen)}>
        {withTip(item.label, <button
          className={cx(
            styles.navItem,
            hasActiveChild && (open ? styles.navItemParentActive : styles.navItemActive),
          )}
          onClick={toggleGroup}
          aria-label={!open ? item.label : undefined}
          aria-expanded={open ? isOpen : popGroup === item.id}
          aria-haspopup={open ? undefined : 'dialog'}
          aria-controls={open ? groupId : undefined}
          type="button"
        >
          <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
          {open && (
            <>
              <span className={styles.navLabel}>{item.label}</span>
              <span className={cx(styles.chevron, isOpen && styles.chevronOpen)} aria-hidden="true">
                <CaretDown size={16} />
              </span>
            </>
          )}
        </button>)}
        {/* Sempre no DOM (com o menu aberto) para animar abrir e fechar; fechado fica oculto */}
        {open && (
          <div className={cx(styles.subWrap, isOpen && styles.subWrapOpen)}>
          <div className={styles.subClip}>
          <div id={groupId} role="group" aria-label={item.label} className={styles.subList}>
            {item.children.map(child => {
              const childActive = child.id === activeItem;
              const cls = cx(
                styles.navItem,
                styles.subItem,
                !child.icon && styles.subItemPlain,
                childActive && styles.navItemActive,
              );
              const label = (
                <>
                  {child.icon && <span className={styles.navIcon} aria-hidden="true">{child.icon}</span>}
                  <span className={styles.navLabel}>{child.label}</span>
                </>
              );
              return child.href ? (
                <LinkTag
                  key={child.id}
                  href={child.href}
                  className={cls}
                  onClick={() => onNavClick?.(child.id)}
                  aria-current={childActive ? 'page' : undefined}
                >
                  {label}
                </LinkTag>
              ) : (
                <button
                  key={child.id}
                  className={cls}
                  onClick={() => onNavClick?.(child.id)}
                  aria-current={childActive ? 'page' : undefined}
                  type="button"
                >
                  {label}
                </button>
              );
            })}
          </div>
          </div>
          </div>
        )}
        {!open && (
          <Popover open={popGroup === item.id} onClose={() => setPopGroup(null)} anchorRef={popAnchor} label={item.label} side="right" fit>
            <p className={styles.popTitulo}>{item.label}</p>
            {item.children.map(child => {
              const childActive = child.id === activeItem;
              const cls = cx(styles.popItem, childActive && styles.popItemActive);
              const choose = () => { setPopGroup(null); onNavClick?.(child.id); };
              return child.href ? (
                <LinkTag key={child.id} href={child.href} className={cls} onClick={choose} aria-current={childActive ? 'page' : undefined}>{child.label}</LinkTag>
              ) : (
                <button key={child.id} className={cls} onClick={choose} aria-current={childActive ? 'page' : undefined} type="button">{child.label}</button>
              );
            })}
          </Popover>
        )}
      </div>
    );
  };

  const renderThemeToggle = (toggle: SidebarThemeToggle) => {
    const t = toggle.labels ?? DEFAULT_THEME_LABELS;
    const seg = (isDark: boolean, label: string, icon: ReactNode) => withTip(label, (
      <button
        key={label}
        className={cx(styles.themeSeg, toggle.dark === isDark && styles.themeSegActive)}
        onClick={() => toggle.onChange(isDark)}
        aria-label={!open ? label : undefined}
        aria-pressed={toggle.dark === isDark}
        type="button"
      >
        <span className={cx(styles.navIcon, styles.themeIcon)} aria-hidden="true">{icon}</span>
        {open && <span>{label}</span>}
      </button>
    ), label, false);
    return (
      <div className={styles.themeSwitch} role="group" aria-label={t.group}>
        {seg(false, t.light, <Sun size={14} />)}
        {seg(true, t.dark, <Moon size={14} />)}
      </div>
    );
  };

  return (
    <aside className={cx(styles.sidebar, isMenu ? styles.menu : open ? styles.open : styles.closed)}>
      {!isMenu && (
        <div className={styles.logoRow}>
          <div className={styles.logoWrap}>{open ? logo.full : (logo.icon ?? logo.full)}</div>
          <span className={styles.toggleAnchor}>
          <Tooltip content={open ? labels.close : labels.open} placement="right" describe={false}>
            <button
              className={styles.toggleBtn}
              onClick={onToggle}
              aria-label={open ? labels.close : labels.open}
              aria-expanded={open}
              type="button"
            >
              {open ? <CaretLeft size={14} aria-hidden="true" /> : <CaretRight size={14} aria-hidden="true" />}
            </button>
          </Tooltip>
          </span>
        </div>
      )}

      <div className={styles.body}>
        <nav className={styles.navList} aria-label={labels.nav}>
          {items.map(item => {
            if (item.children?.length) return renderGroup({ ...item, children: item.children });

            const isActive = item.id === activeItem;
            const content = (
              <>
                <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
                {open && (
                  <>
                    <span className={styles.navLabel}>{item.label}</span>
                    {item.dot && (
                      <span className={styles.dot} aria-hidden={item.dotLabel ? undefined : true}>
                        {item.dotLabel && <span className={styles.srOnly}>{item.dotLabel}</span>}
                      </span>
                    )}
                  </>
                )}
              </>
            );

            if (item.href) {
              return withTip(item.label, (
                <LinkTag
                  key={item.id}
                  href={item.href}
                  className={cx(styles.navItem, isActive && styles.navItemActive)}
                  onClick={() => onNavClick?.(item.id)}
                  aria-label={!open ? item.label : undefined}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {content}
                </LinkTag>
              ), item.id);
            }

            return withTip(item.label, (
              <button
                key={item.id}
                className={cx(styles.navItem, isActive && styles.navItemActive)}
                onClick={() => onNavClick?.(item.id)}
                aria-label={!open ? item.label : undefined}
                aria-current={isActive ? 'page' : undefined}
                type="button"
              >
                {content}
              </button>
            ), item.id);
          })}
        </nav>

        <div className={styles.spacer} />

        {(user || onLogout || themeToggle) && (
          <div className={styles.bottomList}>
            <div className={styles.separator} />
            {(user || themeToggle) && (
              <div className={styles.userGroup}>
                {user && (
                  <div className={styles.userRow}>
                    <Avatar name={user.name} src={user.avatar} />
                    {open && (
                      <div className={styles.userInfo}>
                        <span className={styles.userName}>{user.name}</span>
                        {user.email && <span className={styles.userEmail}>{user.email}</span>}
                      </div>
                    )}
                  </div>
                )}
                {themeToggle && renderThemeToggle(themeToggle)}
              </div>
            )}
            {onLogout && withTip(labels.logout, (
              <button
                className={cx(styles.navItem, styles.logoutItem)}
                onClick={onLogout}
                aria-label={!open ? labels.logout : undefined}
                type="button"
              >
                <span className={styles.navIcon} aria-hidden="true"><SignOut size={20} /></span>
                {open && <span className={styles.navLabel}>{labels.logout}</span>}
              </button>
            ))}
          </div>
        )}

        {version && <span className={styles.version}>{version}</span>}
      </div>
    </aside>
  );
}
