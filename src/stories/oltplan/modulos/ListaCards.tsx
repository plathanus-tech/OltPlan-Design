/**
 * Padrão das telas de listagem do app (composição de tela, sem componente novo na Base):
 * cabeçalho da página (título + ação à direita) → barra de filtros → lista de cartões clicáveis.
 *
 * Cada módulo monta o conteúdo do cartão com a hierarquia que faz sentido para ele; o que é comum fica aqui:
 * o cartão inteiro como link (com chevron discreto), a grade responsiva, os pares rótulo/valor das datas
 * e o botão "Filtros" compacto, separado dos cartões.
 *
 * REGRA DE ESPAÇO: entre cartões, em qualquer lista (colaboradores, folha, guias, notas…), é sempre
 * `--spacing-lg` (24px), igual ao espaço entre cards das telas. Não ajuste o gap por lista: use ListaRegistros.
 */
import { ReactNode, useRef, useState } from 'react';
import { CaretRight, DotsThreeVertical, FadersHorizontal } from '@phosphor-icons/react';
import { Button, Dropdown, Popover, Skeleton, SkeletonGroup } from '../../../index';
import styles from './ListaCards.module.css';

/** Grade de cartões: 1 coluna no celular, 2 a partir do tablet. */
export function ListaRegistros({ label, children }: { label: string; children: ReactNode }) {
  return <ul className={styles.lista} aria-label={label}>{children}</ul>;
}

/** Cartão inteiro clicável (abre o detalhe). O conteúdo vem do módulo; o chevron fica à direita, centralizado. */
export function CartaoRegistro({ href, onAbrir, menu, children }: { href: string; onAbrir: () => void; /** Menu de ações (⋮). Fica fora do link, com clique independente; o cartão não mostra a seta. */ menu?: ReactNode; children: ReactNode }) {
  return (
    <li className={styles.item}>
      <a
        className={`${styles.cartao} ${styles.comMenu}`} href={href}
        onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onAbrir(); }}
      >
        <span className={styles.conteudo}>{children}</span>
      </a>
      {menu ? <span className={styles.menu}>{menu}</span> : <span className={`${styles.menu} ${styles.setaBox}`} aria-hidden="true"><CaretRight className={styles.seta} size={20} /></span>}
    </li>
  );
}

export interface AcaoMenu { rotulo: string; icone: ReactNode; onClick: () => void; desabilitada?: boolean; motivo?: string }

/** Botão ⋮ do cartão com menu de ações (popover junto ao botão; ícone + texto em cada opção). */
export function MenuAcoes({ rotulo, acoes }: { rotulo: string; acoes: AcaoMenu[] }) {
  const [aberto, setAberto] = useState(false);
  const ancora = useRef<HTMLSpanElement>(null);
  return (
    <>
      <span ref={ancora}>
        <Button variant="ghost" iconOnly aria-label={rotulo} aria-haspopup="menu" aria-expanded={aberto} iconLeft={<DotsThreeVertical size={24} weight="bold" />} onClick={() => setAberto((v) => !v)} />
      </span>
      <Popover open={aberto} onClose={() => setAberto(false)} anchorRef={ancora} label={rotulo} align="end" fit>
        <ul className={styles.acoes} role="menu">
          {acoes.map((a) => (
            <li key={a.rotulo} role="none">
              <button
                type="button" role="menuitem" className={styles.acao} disabled={a.desabilitada} title={a.desabilitada ? a.motivo : undefined}
                onClick={() => { setAberto(false); a.onClick(); }}
              >
                <span className={styles.acaoIcone} aria-hidden="true">{a.icone}</span>{a.rotulo}
              </button>
            </li>
          ))}
        </ul>
      </Popover>
    </>
  );
}

/** Cartão só de informação (sem destino): mesmo visual do cartão de registro, sem seta nem hover. */
export function CartaoInfo({ menu, children }: { menu?: ReactNode; children: ReactNode }) {
  return (
    <li className={styles.item}>
      <div className={`${styles.cartao} ${styles.estatico} ${menu ? styles.comMenu : ''}`}><span className={styles.conteudo}>{children}</span></div>
      {menu && <span className={styles.menu}>{menu}</span>}
    </li>
  );
}

/** Título + apoio acima de uma lista de cartões (no desktop vem do cabeçalho da Table). */
/** Filtro de ano direto na tela (quando é o único filtro): campo estreito, já que o ano tem 4 dígitos. Aceita o `aria-label` que a Table repassa. */
export function FiltroAno({ valor, onChange, opcoes, ...resto }: { valor: string; onChange: (v: string) => void; opcoes: { value: string; label: string }[]; 'aria-label'?: string; label?: string }) {
  return <Dropdown {...resto} label={undefined} aria-label="Ano" className={styles.filtroAno} value={valor} onChange={onChange} options={opcoes} />;
}

/** Título da lista com um filtro direto à direita (celular); o apoio fica abaixo, em largura total. */
export function TituloComFiltro({ titulo, apoio, filtro }: { titulo: string; apoio?: string; filtro: ReactNode }) {
  return (
    <div className={styles.tituloLista}>
      <div className={styles.tituloComFiltro}><h2 className={styles.tituloListaTexto}>{titulo}</h2>{filtro}</div>
      {apoio && <p className={styles.tituloListaApoio}>{apoio}</p>}
    </div>
  );
}

export function TituloLista({ titulo, apoio }: { titulo: string; apoio?: string }) {
  return (
    <div className={styles.tituloLista}>
      <h2 className={styles.tituloListaTexto}>{titulo}</h2>
      {apoio && <p className={styles.tituloListaApoio}>{apoio}</p>}
    </div>
  );
}

/** 1ª linha do cartão: nome em destaque + situação (badge) à direita. */
export function LinhaTitulo({ titulo, direita }: { titulo: ReactNode; direita?: ReactNode }) {
  return (
    <span className={styles.linha}>
      <span className={styles.titulo}>{titulo}</span>
      {direita}
    </span>
  );
}

/** 2ª linha: valor em maior destaque + identificação secundária (ex.: Nº do documento). */
export function LinhaValor({ valor, apoio }: { valor: string; apoio?: string }) {
  return (
    <span className={styles.linha}>
      <span className={styles.valor}>{valor}</span>
      {apoio && <span className={styles.apoio}>{apoio}</span>}
    </span>
  );
}

/** Linha de apoio simples (ex.: função, CPF/CNPJ), um nível abaixo do título. */
export function LinhaApoio({ texto }: { texto: string }) {
  return <span className={styles.apoioLinha}>{texto}</span>;
}

/** Par rótulo + valor compacto (ex.: Emissão / Validade). */
export function Meta({ rotulo, valor, larga }: { rotulo: string; valor: ReactNode; /** Ocupa as duas colunas da grade (valores longos). */ larga?: boolean }) {
  return (
    <span className={larga ? `${styles.meta} ${styles.metaLarga}` : styles.meta}>
      <span className={styles.metaRotulo}>{rotulo}</span>
      <span className={styles.metaValor}>{valor}</span>
    </span>
  );
}

/** Linha de metas lado a lado (duas colunas). */
export function Metas({ children }: { children: ReactNode }) {
  return <span className={styles.metas}>{children}</span>;
}

/** Barra de filtros abaixo do cabeçalho: botão compacto que abre os campos num popover. Fica fora da lista de cartões. */
export function FiltrosLista({ ativos, onLimpar, busca, contagem, children }: { ativos: number; onLimpar: () => void; /** Texto da quantidade listada (ex.: "8 orçamentos"), à esquerda. */ contagem?: string; /** Campo de busca ao lado do botão, quando a lista tem busca. */ busca?: ReactNode; children?: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const ancora = useRef<HTMLSpanElement>(null);
  const so = !!busca; // com busca, o filtro vira só ícone ao lado do campo
  const rotulo = ativos > 0 ? `Filtros (${ativos})` : 'Filtros';
  const gatilho = so ? (
    <Button variant="secondary" iconOnly aria-label={rotulo} aria-haspopup="dialog" aria-expanded={aberto} iconLeft={<FadersHorizontal size={20} />} onClick={() => setAberto((v) => !v)} />
  ) : (
    <button type="button" className={styles.linkFiltros} aria-haspopup="dialog" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}>
      <FadersHorizontal size={16} aria-hidden="true" />
      {rotulo}
    </button>
  );
  const painel = children && (
    <>
      <span ref={ancora} className={styles.botaoFiltros}>{gatilho}</span>
      <Popover open={aberto} onClose={() => setAberto(false)} anchorRef={ancora} label="Filtros" align="end">
        <div className={styles.filtros}>
          {children}
          <div className={styles.filtrosRodape}>
            <Button variant="ghost" size="sm" disabled={ativos === 0} onClick={onLimpar}>Limpar</Button>
            <Button size="sm" onClick={() => setAberto(false)}>Aplicar</Button>
          </div>
        </div>
      </Popover>
    </>
  );
  return (
    <div className={styles.barra}>
      {busca && <div className={styles.buscaLinha}><div className={styles.busca}>{busca}</div>{painel}</div>}
      {contagem && <span className={styles.contagem} aria-live="polite">{contagem}</span>}
      {!busca && painel}
    </div>
  );
}

/** Estado de carregamento: cartões vazios no mesmo formato da lista. */
export function EsqueletoRegistros({ quantidade, label }: { quantidade: number; label: string }) {
  return (
    <SkeletonGroup label={label}>
      <div className={styles.lista}>
        {Array.from({ length: quantidade }, (_, i) => <Skeleton key={i} variant="rect" height={132} radius="md" />)}
      </div>
    </SkeletonGroup>
  );
}
