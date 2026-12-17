/**
 * KIT DE PROTÓTIPO — NÃO FAZ PARTE DO PRODUTO.
 * Navegador de Protótipo: ferramenta para o cliente percorrer e validar as telas. Árvore Jornada → Fluxo → Tela →
 * Variante à esquerda e a tela escolhida num quadro à direita. Visual neutro de propósito (sem a identidade do
 * produto), com selo fixo de que não faz parte do sistema.
 */
import { CSSProperties, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowSquareOut, CaretDown, Check, CaretLeft, CaretRight, Desktop, DeviceMobile, DeviceTablet, LinkSimple,
  MagnifyingGlass, Moon, NotePencil, Sidebar as SidebarIcon, Sun, X,
} from '@phosphor-icons/react';
import { PROTO_MESSAGE } from './navigate';
import { isFlow, ProtoConfig, ProtoNote } from './types';
import { escolherTema, temaEscolhido } from '../theme';
import styles from './PrototypeNav.module.css';

export interface PrototypeNavProps {
  config: ProtoConfig;
  /** Miniaturas ao vivo das telas na árvore (carregam só quando aparecem). Padrão: ligadas. */
  thumbnails?: boolean;
}

type Device = 'desktop' | 'tablet' | 'mobile';
const DEVICES: Record<Device, { label: string; width?: number; height?: number }> = {
  desktop: { label: 'Desktop' },
  tablet: { label: 'Tablet', width: 836, height: 1112 },
  mobile: { label: 'Celular', width: 392, height: 844 },
};

interface Entry {
  id: string;
  label: string;
  src?: string;
  kind: 'screen' | 'variant';
  /** Caminho exibido no topo: Jornada / Fluxo / Tela / Variante */
  path: string[];
  /** Ids dos grupos que contêm o item (para abrir automaticamente) */
  groups: string[];
}

/** Chave do accordion de variantes de uma tela (fechado por padrão). */
const variantsKey = (screenId: string) => `variantes:${screenId}`;

const storySrc = (storyId?: string, href?: string) =>
  storyId ? `iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story` : href;

const STORAGE_KEY = 'ds-prototype-nav';
const readPrefs = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<Prefs>; } catch { return {}; }
};
interface Prefs { open: string[]; thumbs: boolean; notes: boolean; device: Device; sidebar: boolean }

/** Achata a árvore numa lista na ordem de leitura (usada por busca, anterior/próxima e mensagens das telas). */
function flatten(config: ProtoConfig): Entry[] {
  const out: Entry[] = [];
  for (const j of config.journeys) {
    for (const item of j.items) {
      const screens = isFlow(item) ? item.screens : [item];
      const basePath = isFlow(item) ? [j.label, item.label] : [j.label];
      const groups = isFlow(item) ? [j.id, item.id] : [j.id];
      for (const s of screens) {
        out.push({ id: s.id, label: s.label, src: storySrc(s.storyId, s.href), kind: 'screen', path: [...basePath, s.label], groups });
        for (const v of s.variants ?? []) {
          out.push({
            id: `${s.id}:${v.id}`, label: v.label, src: storySrc(v.storyId, v.href), kind: 'variant',
            path: [...basePath, s.label, v.label], groups: [...groups, variantsKey(s.id)],
          });
        }
      }
    }
  }
  return out;
}

/** Miniatura ao vivo: um quadro reduzido da tela, carregado só quando o item aparece na árvore. */
function Thumb({ src }: { src?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);
  return (
    <span ref={ref} className={styles.thumb} aria-hidden="true">
      {visible && src && <iframe src={src} tabIndex={-1} loading="lazy" title="" className={styles.thumbFrame} />}
    </span>
  );
}

/** Celular e tablet: sem barra de rolagem visível (a tela continua rolando). */
function esconderBarrasDeRolagem(quadro: HTMLIFrameElement | null) {
  try {
    const doc = quadro?.contentDocument;
    if (!doc?.head || doc.getElementById("pn-sem-barras")) return;
    const estilo = doc.createElement("style");
    estilo.id = "pn-sem-barras";
    estilo.textContent = "html, body, * { scrollbar-width: none; } *::-webkit-scrollbar { display: none; }";
    doc.head.appendChild(estilo);
  } catch { /* quadro de outro endereço: deixa como está */ }
}

export function PrototypeNav({ config: fullConfig, thumbnails = true }: PrototypeNavProps) {
  const audiences = fullConfig.audiences ?? [];
  const hasAudiences = audiences.length > 1;
  const [audience, setAudience] = useState<string>(() => {
    if (!hasAudiences) return "";
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const owner = fullConfig.journeys.find((j) => flatten({ ...fullConfig, journeys: [j] }).some((e) => e.id === hash));
    return owner?.audience ?? audiences[0].id;
  });
  const config = useMemo(
    () => (hasAudiences ? { ...fullConfig, journeys: fullConfig.journeys.filter((j) => j.audience === audience) } : fullConfig),
    [fullConfig, hasAudiences, audience],
  );
  const profiles = fullConfig.profiles && fullConfig.profiles.for === audience ? fullConfig.profiles : undefined;
  const [profile, setProfile] = useState<string>(() => new URLSearchParams(window.location.search).get("perfil") ?? fullConfig.profiles?.default ?? fullConfig.profiles?.options[0]?.id ?? "");
  const withProfile = (src: string) => (profiles && profile ? src + (src.includes("?") ? "&" : "?") + "perfil=" + encodeURIComponent(profile) : src);
  const entries = useMemo(() => flatten(config), [config]);
  const byId = useMemo(() => new Map(entries.map((e) => [e.id, e])), [entries]);
  const screens = useMemo(() => entries.filter((e) => e.kind === 'screen' && e.src), [entries]);
  const prefs = useMemo(readPrefs, []);

  const initial = () => {
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    return byId.get(fromHash)?.src ? fromHash : (screens[0]?.id ?? '');
  };
  const [selected, setSelected] = useState(initial);
  /** Tela carregada no quadro. Quando a pessoa navega dentro da própria tela, só a árvore acompanha (sem recarregar o quadro). */
  const [shown, setShown] = useState(selected);
  const [open, setOpen] = useState<Set<string>>(() => new Set([
    ...(prefs.open ?? config.journeys.flatMap((j) => [j.id, ...j.items.filter(isFlow).map((f) => f.id)])),
    ...(byId.get(selected)?.groups ?? []),   // link direto para uma variante: abre o caminho até ela
  ]));
  const [query, setQuery] = useState('');
  const [device, setDevice] = useState<Device>(prefs.device ?? fullConfig.defaultDevice ?? 'desktop');
  /** Zoom da prévia de tablet/celular: "ajustar" reduz para caber inteiro na área; "real" mostra em 100%. */
  const [zoom, setZoom] = useState<'ajustar' | 'real'>(() => { try { return (JSON.parse(localStorage.getItem("oltplan-proto-zoom") ?? "null") as "ajustar" | "real") ?? "ajustar"; } catch { return "ajustar"; } });
  useEffect(() => { try { localStorage.setItem("oltplan-proto-zoom", JSON.stringify(zoom)); } catch { /* sem armazenamento */ } }, [zoom]);
  const stageRef = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(1);
  const [notesOn, setNotesOn] = useState(prefs.notes ?? false);
  const [thumbsOn, setThumbsOn] = useState(prefs.thumbs ?? thumbnails);
  const [sidebar, setSidebar] = useState(prefs.sidebar ?? true);
  const [dark, setDark] = useState(() => (temaEscolhido() ?? document.documentElement.getAttribute('data-theme')) === 'dark');
  const [openNote, setOpenNote] = useState<ProtoNote | null>(null);
  /** Resultado da última cópia do link: mostra o aviso ao lado do botão por alguns segundos. */
  const [copied, setCopied] = useState<'ok' | 'erro' | null>(null);
  const copiedTimer = useRef<number>();
  const frameRef = useRef<HTMLIFrameElement>(null);

  const current = byId.get(selected);
  const screenIndex = screens.findIndex((s) => s.id === selected || (current?.kind === 'variant' && s.path.join() === current.path.slice(0, -1).join()));
  const notes = useMemo(() => (config.notes ?? []).filter((n) => n.screens.includes(selected) || n.screens.includes(selected.split(':')[1] ?? '')), [config.notes, selected]);

  // Preferências da pessoa (grupos abertos, aparelho, notas, miniaturas) ficam neste navegador
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ open: [...open], thumbs: thumbsOn, notes: notesOn, device, sidebar }));
    } catch { /* armazenamento indisponível */ }
  }, [open, thumbsOn, notesOn, device, sidebar]);

  const select = useCallback((id: string, soArvore = false) => {
    const e = byId.get(id);
    if (!e?.src) return;
    setSelected(id);
    if (!soArvore) setShown(id);
    setOpenNote(null);
    setOpen((o) => new Set([...o, ...e.groups]));
    // Endereço próprio por tela: dá para mandar o link de uma tela específica
    history.replaceState(null, '', `#${encodeURIComponent(id)}`);
  }, [byId]);

  // A árvore acompanha a tela em que a pessoa está: o item ativo (de um clique na tela, de um atalho ou de um link) rola até ficar visível
  useEffect(() => {
    const t = window.setTimeout(() => {
      const el = document.querySelector<HTMLElement>('[data-prototype-nav] button[aria-current="page"]');
      el?.scrollIntoView({ block: 'center', behavior: 'auto' });
    }, 150); // espera os grupos abrirem
    return () => window.clearTimeout(t);
  }, [selected]);

  // Link com outra tela (#id) aberto com o navegador já carregado: troca a tela
  useEffect(() => {
    const onHash = () => select(decodeURIComponent(window.location.hash.slice(1)));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [select]);

  // Telas avisam quando a pessoa avança no fluxo (goToStory): a árvore acompanha
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.origin !== window.location.origin || ev.data?.source !== PROTO_MESSAGE) return;
      const target = entries.find((e) => e.src === storySrc(ev.data.storyId));
      if (target) { select(target.id, ev.data?.sync === true); return; }
      // A tela é de outro público (ex.: do Site para o app do Cliente): troca o público e abre a tela
      if (ev.data?.sync === true || !hasAudiences) return;
      for (const a of audiences) {
        if (a.id === audience) continue;
        const outro = flatten({ ...fullConfig, journeys: fullConfig.journeys.filter((j) => j.audience === a.id) }).find((e) => e.src === storySrc(ev.data.storyId));
        if (!outro) continue;
        setAudience(a.id); setSelected(outro.id); setShown(outro.id); setOpenNote(null);
        setOpen((o) => new Set([...o, ...outro.groups]));
        history.replaceState(null, '', `#${encodeURIComponent(outro.id)}`);
        return;
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [entries, select, hasAudiences, audiences, audience, fullConfig]);

  const go = useCallback((delta: number) => {
    const next = screens[screenIndex + delta];
    if (next) select(next.id);
  }, [screens, screenIndex, select]);

  // Atalhos: [ anterior · ] próxima · \ mostra/esconde a árvore (ignorados enquanto digita)
  // Também valem com o foco dentro da tela: o quadro repassa as teclas (ver onLoad do iframe).
  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Sem `instanceof Element`: teclas repassadas pelo quadro vêm de outra janela (outro Element)
      const t = e.target as { closest?: (s: string) => unknown } | null;
      const typing = typeof t?.closest === 'function' && Boolean(t.closest('input, textarea, select, [contenteditable="true"]'));
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '[') go(-1);
      else if (e.key === ']') go(1);
      else if (e.key === '\\') setSidebar((s) => !s);
    };
    keyHandler.current = onKey;
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  // Tema da tela: as telas seguem o data-theme desta página (ver .storybook/preview.ts)
  useEffect(() => {
    escolherTema(dark ? 'dark' : 'light');
  }, [dark]);

  // ── Notas: marcadores numerados sobre a tela, colocados de fora (o código da tela não muda) ──
  const placeNotes = useCallback(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc?.body) return false;
    doc.getElementById('ds-proto-notes')?.remove();
    if (!notesOn || notes.length === 0) return true;
    const layer = doc.createElement('div');
    layer.id = 'ds-proto-notes';
    let placedAll = true;
    notes.forEach((note, i) => {
      let el: Element | null = null;
      if (note.target) {
        const found = Array.from(doc.querySelectorAll(note.target.selector));
        el = (note.target.text ? found.find((f) => f.textContent?.includes(note.target!.text!)) : found[0]) ?? null;
        if (!el) placedAll = false;
      }
      const r = el?.getBoundingClientRect();
      const win = doc.defaultView!;
      const marker = doc.createElement('button');
      marker.type = 'button';
      marker.textContent = String(i + 1);
      marker.setAttribute('aria-label', `Nota ${i + 1}: ${note.title}`);
      const st: Partial<CSSStyleDeclaration> = {
        position: 'absolute', zIndex: '2147483000', width: '24px', height: '24px', borderRadius: '50%',
        border: '2px solid var(--color-gray-white)', background: 'var(--color-gray-900)', color: 'var(--color-gray-white)',
        font: '600 12px/1 system-ui, sans-serif', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,.35)', // token-ok
        top: `${r ? r.top + win.scrollY - 10 : 12 + i * 30}px`,
        left: `${r ? r.right + win.scrollX - 14 : 12}px`,
      };
      Object.assign(marker.style, st);
      marker.addEventListener('click', () => setOpenNote(note));
      layer.appendChild(marker);
    });
    doc.body.appendChild(layer);
    return placedAll;
  }, [notesOn, notes]);

  useEffect(() => {
    // A story renderiza depois do carregamento do quadro: tenta por até ~2s até achar os alvos
    let tries = 0;
    let timer: number;
    const attempt = () => { if (!placeNotes() && tries++ < 20) timer = window.setTimeout(attempt, 100); };
    attempt();
    const win = frameRef.current?.contentWindow;
    win?.addEventListener('resize', placeNotes);
    return () => { window.clearTimeout(timer); win?.removeEventListener('resize', placeNotes); };
  }, [placeNotes, selected, device]);

  const toggleGroup = (id: string) => setOpen((o) => {
    const n = new Set(o);
    if (n.has(id)) n.delete(id); else n.add(id);
    return n;
  });

  // ── Busca: mostra só o que combina (e os grupos que contêm) ──
  const q = query.trim().toLowerCase();
  const matches = (label: string) => !q || label.toLowerCase().includes(q);

  const itemButton = (id: string, label: string, src: string | undefined, variant = false) => {
    const active = selected === id;
    const soon = !src;
    return (
      <button
        type="button"
        className={`${styles.item} ${variant ? styles.variant : ''} ${active ? styles.active : ''}`}
        onClick={() => select(id)}
        disabled={soon}
        aria-current={active ? 'page' : undefined}
      >
        {thumbsOn && src && <Thumb src={withProfile(src)} />}
        <span className={styles.itemLabel}>{label}</span>
        {soon && <span className={styles.soon}>Em breve</span>}
      </button>
    );
  };

  /**
   * Tela principal. Com variantes (estados), vira um accordion: a seta abre a lista de variantes, que fica
   * fechada por padrão para a árvore mostrar só o caminho principal. Na busca, abre sozinho.
   */
  const renderScreen = (s: { id: string; label: string; storyId?: string; href?: string; variants?: { id: string; label: string; storyId?: string; href?: string }[] }) => {
    const variants = (s.variants ?? []).filter((v) => !q || matches(v.label) || matches(s.label));
    const key = variantsKey(s.id);
    const vOpen = variants.length > 0 && (q ? variants.some((v) => matches(v.label)) || open.has(key) : open.has(key));
    const listId = `ds-proto-${s.id}-variantes`;
    return (
      <li key={s.id}>
        <div className={styles.row}>
          {variants.length > 0 ? (
            <button
              type="button" className={styles.disclosure} onClick={() => toggleGroup(key)}
              aria-expanded={vOpen} aria-controls={listId}
              title={vOpen ? 'Esconder variantes' : 'Mostrar variantes'}
            >
              <CaretDown size={12} className={vOpen ? '' : styles.caretClosed} aria-hidden="true" />
              <span className={styles.sr}>Variantes de {s.label} ({variants.length})</span>
            </button>
          ) : <span className={styles.disclosureSpacer} aria-hidden="true" />}
          {itemButton(s.id, s.label, storySrc(s.storyId, s.href))}
          {variants.length > 0 && <span className={styles.count} aria-hidden="true">{variants.length}</span>}
        </div>
        {vOpen && (
          <ul id={listId} className={`${styles.list} ${styles.variants}`} aria-label={`Variantes de ${s.label}`}>
            {variants.map((v) => <li key={v.id}>{itemButton(`${s.id}:${v.id}`, v.label, storySrc(v.storyId, v.href), true)}</li>)}
          </ul>
        )}
      </li>
    );
  };

  const deviceSize = DEVICES[device];
  const frameStyle: CSSProperties = deviceSize.width
    ? { width: deviceSize.width, height: deviceSize.height, transform: `scale(${escala})`, transformOrigin: 'top left' }
    : { width: '100%', height: '100%' };

  useLayoutEffect(() => {
    const el = stageRef.current;
    const w = deviceSize.width, h = deviceSize.height;
    if (!el || !w || !h || zoom !== "ajustar") { setEscala(1); return; }
    const calcular = () => {
      const cs = getComputedStyle(el);
      const livreW = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const livreH = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      setEscala(Math.max(0.25, Math.min(1, livreW / w, livreH / h)));
    };
    calcular();
    const ob = new ResizeObserver(calcular);
    ob.observe(el);
    return () => ob.disconnect();
  }, [device, zoom, deviceSize.width, deviceSize.height]);

  const shareLink = async () => {
    const url = window.location.href;
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch {
      // Sem permissão de área de transferência (ex.: dentro de outro quadro): cópia pelo jeito antigo
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    window.clearTimeout(copiedTimer.current);
    setCopied(null);
    // Próximo quadro: se copiar de novo, o aviso reaparece com a animação
    requestAnimationFrame(() => setCopied(ok ? 'ok' : 'erro'));
    copiedTimer.current = window.setTimeout(() => setCopied(null), 2200);
  };

  return (
    <div className={styles.shell} data-prototype-nav="">
      {sidebar && (
        <aside className={styles.sidebar} aria-label="Navegador de Protótipo">
          <div className={styles.brand}>
            <span className={styles.badge}>Protótipo</span>
            <strong className={styles.title}>{config.title}</strong>
            <span className={styles.disclaimer}>Ferramenta de validação. Não faz parte do produto.</span>
            {hasAudiences && (
              <label className={styles.audience}>
                <span>Ver como</span>
                <select
                  value={audience}
                  onChange={(e) => {
                    const next = e.target.value;
                    setAudience(next);
                    const first = flatten({ ...fullConfig, journeys: fullConfig.journeys.filter((j) => j.audience === next) }).find((x) => x.kind === "screen" && x.src);
                    setSelected(first?.id ?? "");
                  }}
                >
                  {audiences.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                </select>
              </label>
            )}
            {profiles && (
              <label className={styles.audience}>
                <span>{profiles.label}</span>
                <select value={profile} onChange={(e) => setProfile(e.target.value)}>
                  {profiles.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
            )}
          </div>

          <label className={styles.search}>
            <MagnifyingGlass size={16} aria-hidden="true" />
            <input type="search" placeholder="Buscar tela…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar tela" />
          </label>

          <nav className={styles.tree} aria-label="Telas do protótipo">
            {config.journeys.map((j) => {
              const jOpen = q ? true : open.has(j.id);
              const items = j.items.filter((item) => isFlow(item)
                ? matches(item.label) || item.screens.some((s) => matches(s.label) || s.variants?.some((v) => matches(v.label)))
                : matches(item.label) || item.variants?.some((v) => matches(v.label)));
              if (q && items.length === 0) return null;
              return (
                <section key={j.id} className={styles.journey}>
                  <button type="button" className={styles.group} onClick={() => toggleGroup(j.id)} aria-expanded={jOpen}>
                    <CaretDown size={12} className={jOpen ? '' : styles.caretClosed} aria-hidden="true" />
                    {j.label}
                  </button>
                  {jOpen && (
                    <ul className={styles.list}>
                      {items.map((item) => {
                        if (!isFlow(item)) return renderScreen(item);
                        const fOpen = q ? true : open.has(item.id);
                        return (
                          <li key={item.id} className={styles.flow}>
                            <button type="button" className={styles.flowLabel} onClick={() => toggleGroup(item.id)} aria-expanded={fOpen}>
                              <CaretDown size={12} className={fOpen ? '' : styles.caretClosed} aria-hidden="true" />
                              {item.label}
                            </button>
                            {fOpen && (
                              <ul className={styles.list}>
                                {item.screens.map(renderScreen)}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              );
            })}
          </nav>

          <div className={styles.footer}>
            <label className={styles.switch}>
              <input type="checkbox" checked={thumbsOn} onChange={(e) => setThumbsOn(e.target.checked)} /> Miniaturas
            </label>
            <span className={styles.keys}>Atalhos: [ anterior · ] próxima · \ esconder</span>
          </div>
        </aside>
      )}

      <main className={styles.main}>
        <header className={styles.toolbar}>
          <button type="button" className={styles.tool} onClick={() => setSidebar((s) => !s)} aria-pressed={sidebar} title="Mostrar/esconder a árvore (\)">
            <SidebarIcon size={18} aria-hidden="true" /><span className={styles.sr}>Mostrar ou esconder a árvore</span>
          </button>
          <button type="button" className={styles.tool} onClick={() => go(-1)} disabled={screenIndex <= 0} title="Tela anterior ([)">
            <CaretLeft size={18} aria-hidden="true" /><span className={styles.sr}>Tela anterior</span>
          </button>
          <button type="button" className={styles.tool} onClick={() => go(1)} disabled={screenIndex < 0 || screenIndex >= screens.length - 1} title="Próxima tela (])">
            <CaretRight size={18} aria-hidden="true" /><span className={styles.sr}>Próxima tela</span>
          </button>

          <p className={styles.crumbs}>{current?.path.join(' / ')}</p>

          <div className={styles.segmented} role="group" aria-label="Tamanho da tela">
            {(Object.keys(DEVICES) as Device[]).map((d) => (
              <button key={d} type="button" className={styles.tool} aria-pressed={device === d} onClick={() => setDevice(d)} title={DEVICES[d].label}>
                {d === 'desktop' ? <Desktop size={18} aria-hidden="true" /> : d === 'tablet' ? <DeviceTablet size={18} aria-hidden="true" /> : <DeviceMobile size={18} aria-hidden="true" />}
                <span className={styles.sr}>{DEVICES[d].label}</span>
              </button>
            ))}
          </div>
          {deviceSize.width && (
            <div className={styles.segmented} role="group" aria-label="Zoom da prévia">
              <button type="button" className={`${styles.tool} ${styles.withText}`} aria-pressed={zoom === "ajustar"} onClick={() => setZoom("ajustar")} title="Reduz a tela para caber inteira na área">
                Ajustar{zoom === "ajustar" ? ` (${Math.round(escala * 100)}%)` : ""}
              </button>
              <button type="button" className={`${styles.tool} ${styles.withText}`} aria-pressed={zoom === "real"} onClick={() => setZoom("real")} title="Tamanho real">100%</button>
            </div>
          )}
          <button type="button" className={styles.tool} aria-pressed={dark} onClick={() => setDark((v) => !v)} title={dark ? 'Tema claro' : 'Tema escuro'}>
            {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}<span className={styles.sr}>Tema escuro</span>
          </button>
          <button type="button" className={`${styles.tool} ${styles.withText}`} aria-pressed={notesOn} onClick={() => setNotesOn((v) => !v)} title="Notas para o time de desenvolvimento">
            <NotePencil size={18} aria-hidden="true" /> Notas{notes.length ? ` (${notes.length})` : ''}
          </button>
          <span className={styles.copyWrap}>
            <button
              type="button" className={`${styles.tool} ${copied === 'ok' ? styles.copiedOk : ''}`}
              onClick={shareLink} title={copied === 'ok' ? 'Link copiado' : 'Copiar link desta tela'}
            >
              {copied === 'ok'
                ? <Check size={18} weight="bold" className={styles.copiedIcon} aria-hidden="true" />
                : <LinkSimple size={18} aria-hidden="true" />}
              <span className={styles.sr}>Copiar link desta tela</span>
            </button>
            {copied && (
              <span className={`${styles.copiedBubble} ${copied === 'erro' ? styles.copiedError : ''}`} aria-hidden="true">
                {copied === 'ok' ? <><Check size={14} weight="bold" /> Link copiado</> : 'Não foi possível copiar'}
              </span>
            )}
          </span>
          {current?.src && (
            <a className={styles.tool} href={withProfile(current.src)} target="_blank" rel="noopener noreferrer" title="Abrir só a tela em nova aba">
              <ArrowSquareOut size={18} aria-hidden="true" /><span className={styles.sr}>Abrir só a tela em nova aba</span>
            </a>
          )}
          <span className={styles.live} role="status">{copied === 'ok' ? 'Link copiado' : copied === 'erro' ? 'Não foi possível copiar o link' : ''}</span>
        </header>

        <div ref={stageRef} className={`${styles.stage} ${deviceSize.width ? styles.stageDevice : ''}`}>
          {current?.src ? (
            <div style={deviceSize.width ? { width: deviceSize.width * escala, height: (deviceSize.height ?? 0) * escala, flexShrink: 0 } : { display: "contents" }}>
            <iframe
              ref={frameRef}
              key={withProfile(byId.get(shown)?.src ?? current.src)}
              src={withProfile(byId.get(shown)?.src ?? current.src)}
              title={`Tela do protótipo: ${current.path.join(' / ')}`}
              className={styles.frame}
              style={frameStyle}
              onLoad={() => {
                if (deviceSize.width) esconderBarrasDeRolagem(frameRef.current);
                placeNotes();
                frameRef.current?.contentWindow?.addEventListener('keydown', (e) => keyHandler.current(e));
              }}
            />
            </div>
          ) : (
            <p className={styles.empty}>Escolha uma tela na árvore.</p>
          )}
        </div>
      </main>

      {openNote && (
        <aside className={styles.notePanel} aria-label="Nota para desenvolvimento">
          <div className={styles.noteHead}>
            <strong>{openNote.title}</strong>
            <button type="button" className={styles.tool} onClick={() => setOpenNote(null)}>
              <X size={16} aria-hidden="true" /><span className={styles.sr}>Fechar nota</span>
            </button>
          </div>
          <p className={styles.noteText}>{openNote.text}</p>
          <p className={styles.noteHint}>Nota para o time de desenvolvimento. Não aparece para quem usa o produto.</p>
        </aside>
      )}
    </div>
  );
}
