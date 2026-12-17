/**
 * Central de notificações do app: lista do mais recente para o mais antigo, em grupos por data.
 * Tocar numa notificação marca como lida e abre a tela do assunto. Estados: padrão, tudo lido, vazio, carregando, erro.
 */
import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  Bell, Certificate, CheckCircle, Checks, CurrencyCircleDollar, FileText, Receipt, ShieldWarning, Warning,
} from '@phosphor-icons/react';
import { EmptyState, Feedback, Skeleton, SkeletonGroup, Tab } from '../../../../index';
import { PageHeader, useAcaoTopo } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { Notificacao, Grupo, NOTIFICACOES_EMPREGADOR, NOTIFICACOES_MEI } from './mock';
import styles from './Notificacoes.module.css';

export type EstadoNotificacoes = 'padrao' | 'todasLidas' | 'vazio' | 'carregando' | 'erro';

const ICONES: Record<Notificacao['tipo'], ReactNode> = {
  orcamento: <FileText size={24} />,
  nota: <Receipt size={24} />,
  limite: <Warning size={24} />,
  guia: <CurrencyCircleDollar size={24} />,
  assinatura: <ShieldWarning size={24} />,
  certificado: <Certificate size={24} />,
  ok: <CheckCircle size={24} />,
};
const GRUPOS: Grupo[] = ['Hoje', 'Ontem', 'Esta semana', 'Anteriores'];

/** Tempo curto ao lado do título: 2h, 1d, 3d; datas antigas só dia/mês. O texto completo segue para leitores de tela. */
function curto(q: string) {
  const h = q.match(/^Há (\d+) horas?$/); if (h) return `${h[1]}h`;
  const d = q.match(/^Há (\d+) dias?$/); if (d) return `${d[1]}d`;
  if (q === 'Ontem') return '1d';
  const hora = q.match(/^Hoje, (\d{2}:\d{2})$/); if (hora) return hora[1];
  const data = q.match(/^(\d{2}\/\d{2})\/\d{4}$/); if (data) return data[1];
  return q;
}

function Lista({ itens, aoAbrir }: { itens: Notificacao[]; aoAbrir: (n: Notificacao) => void }) {
  if (itens.length === 0) {
    return <EmptyState icon={<Bell size={32} />} title="Nenhuma notificação não lida" description="Você está em dia. Novos avisos aparecem aqui." />;
  }
  return (
    <div className={styles.grupos}>
      {GRUPOS.map((g) => {
        const doGrupo = itens.filter((n) => n.grupo === g);
        if (doGrupo.length === 0) return null;
        return (
          <section key={g} aria-labelledby={`grupo-${g}`} className={styles.grupo}>
            <h2 id={`grupo-${g}`} className={styles.grupoTitulo}>{g}</h2>
            <ul className={styles.lista}>
              {doGrupo.map((n) => (
                <li key={n.id}>
                  <button type="button" className={`${styles.item} ${n.lida ? '' : styles.itemNaoLida}`} onClick={() => aoAbrir(n)}>
                    <span className={`${styles.icone} ${styles[n.tom]}`}>{ICONES[n.tipo]}</span>
                    <span className={styles.textos}>
                      <span className={`${styles.titulo} ${n.lida ? '' : styles.naoLida}`}>
                        {!n.lida && <span className={styles.srOnly}>Não lida: </span>}
                        {n.titulo}
                      </span>
                      <span className={styles.texto}>{n.texto}</span>
                    </span>
                    <span className={styles.meta}>
                      <span className={styles.tempo}><span aria-hidden="true">{curto(n.quando)}</span><span className={styles.srOnly}>{n.quando}</span></span>
                      {!n.lida && <span className={styles.ponto} aria-hidden="true" />}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function Notificacoes({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoNotificacoes }) {
  const mei = ctx.perfis.includes('mei');
  const base = estado === 'vazio' ? [] : (mei ? NOTIFICACOES_MEI : NOTIFICACOES_EMPREGADOR);
  const [itens, setItens] = useState<Notificacao[]>(() => base.map((n) => ({ ...n, lida: estado === 'todasLidas' ? true : n.lida })));
  const [falhou, setFalhou] = useState(estado === 'erro');
  const titulo = useRef<HTMLDivElement>(null);
  useEffect(() => { titulo.current?.querySelector('h1')?.setAttribute('tabindex', '-1'); }, []);

  const naoLidas = itens.filter((n) => !n.lida);
  // No app o sino do cabeçalho já leva a esta tela: aqui ele dá lugar à ação "Todas lidas".
  const { celular, definirAcao, definirAbas } = useAcaoTopo();
  const [aba, setAba] = useState(0);
  const semNaoLidas = naoLidas.length === 0;
  const temItens = itens.length > 0;
  useEffect(() => {
    if (!celular || !temItens) return;
    definirAcao(
      <button type="button" className={styles.marcarTodas} aria-label="Marcar todas como lidas" disabled={semNaoLidas} onClick={() => setItens((x) => x.map((i) => ({ ...i, lida: true })))}>
        <Checks size={20} aria-hidden="true" />Todas lidas
      </button>,
    );
    return () => definirAcao(null);
  }, [celular, temItens, semNaoLidas, definirAcao]);
  // No app as abas ficam dentro do cabeçalho fixo (como no LinkedIn); a lista abaixo segue a aba escolhida.
  const rotuloNaoLidas = `Não lidas${naoLidas.length ? ` (${naoLidas.length})` : ''}`;
  useEffect(() => {
    if (!celular || !temItens) return;
    definirAbas(<Tab aria-label="Filtrar notificações" onChange={setAba} defaultIndex={aba} tabs={[{ label: 'Todas', content: null }, { label: rotuloNaoLidas, content: null }]} />);
    return () => definirAbas(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [celular, temItens, rotuloNaoLidas, definirAbas]);
  const abrir = (n: Notificacao) => {
    setItens((x) => x.map((i) => (i.id === n.id ? { ...i, lida: true } : i)));
    ctx.ir(n.destino);
  };

  return (
    <>
      <div ref={titulo}>
        <PageHeader
          titulo="Notificações"
          acoes={itens.length > 0 && !celular ? (
            <button type="button" className={styles.marcarTodas} disabled={naoLidas.length === 0} onClick={() => setItens((x) => x.map((i) => ({ ...i, lida: true })))}>
              <Checks size={20} aria-hidden="true" />Marcar todas como lidas
            </button>
          ) : undefined}
        />
      </div>

      {estado === 'carregando' ? (
        <SkeletonGroup label="Carregando notificações">
          <div className={styles.esqueleto}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.esqueletoLinha}>
                <Skeleton variant="circle" height={48} />
                <div className={styles.esqueletoTextos}><Skeleton width="60%" /><Skeleton lines={2} /></div>
              </div>
            ))}
          </div>
        </SkeletonGroup>
      ) : falhou ? (
        <Feedback
          type="error" title="Não foi possível carregar as notificações" message="Confira sua conexão e tente de novo."
          link={{ label: 'Tentar de novo', onClick: () => setFalhou(false) }}
        />
      ) : itens.length === 0 ? (
        <EmptyState icon={<Bell size={32} />} title="Nenhuma notificação por enquanto" description="Avisos sobre prazos, notas fiscais e orçamentos aparecem aqui." />
      ) : celular ? (
        <Lista itens={aba === 0 ? itens : naoLidas} aoAbrir={abrir} />
      ) : (
        <Tab
          aria-label="Filtrar notificações"
          tabs={[
            { label: 'Todas', content: <Lista itens={itens} aoAbrir={abrir} /> },
            { label: rotuloNaoLidas, content: <Lista itens={naoLidas} aoAbrir={abrir} /> },
          ]}
        />
      )}
    </>
  );
}

/** Painel de notificações do desktop (popover do sino): últimas avisos, marcar como lidas e atalho para a página completa. */
export function PainelNotificacoes({ mei, ir }: { mei: boolean; ir: (id: string) => void }) {
  const [itens, setItens] = useState<Notificacao[]>(() => (mei ? NOTIFICACOES_MEI : NOTIFICACOES_EMPREGADOR).map((x) => ({ ...x })));
  const naoLidas = itens.filter((x) => !x.lida);
  const abrir = (x: Notificacao) => {
    setItens((v) => v.map((i) => (i.id === x.id ? { ...i, lida: true } : i)));
    ir(x.destino);
  };
  return (
    <div className={styles.painel}>
      <div className={styles.painelTopo}>
        <h2 className={styles.painelTitulo}>Notificações</h2>
        <button type="button" className={styles.marcarTodas} aria-label="Marcar todas como lidas" disabled={naoLidas.length === 0} onClick={() => setItens((v) => v.map((i) => ({ ...i, lida: true })))}>
          <Checks size={20} aria-hidden="true" />Todas lidas
        </button>
      </div>
      <div className={styles.painelLista}>
        <Tab
          aria-label="Filtrar notificações"
          tabs={[
            { label: 'Todas', content: <Lista itens={itens} aoAbrir={abrir} /> },
            { label: `Não lidas${naoLidas.length ? ` (${naoLidas.length})` : ''}`, content: <Lista itens={naoLidas} aoAbrir={abrir} /> },
          ]}
        />
      </div>
      <button type="button" className={styles.verTodas} onClick={() => ir('notificacoes')}>Ver todas as notificações</button>
    </div>
  );
}
