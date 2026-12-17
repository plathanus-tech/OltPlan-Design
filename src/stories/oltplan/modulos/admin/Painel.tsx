/** Dashboard do Admin: indicadores de assinatura (total, ativas, canceladas, inadimplência, receita recorrente mensal), situação e distribuição por plano. */
import { CheckCircle, CurrencyCircleDollar, ListChecks, WarningCircle, XCircle } from '@phosphor-icons/react';
import { Button, Card, Feedback, Progress, Skeleton, SkeletonGroup } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { AdminCtx } from './tipos';
import { ASSINATURAS, PLANOS, STATUS_ASSINATURA, StatusAssinatura, brl, valorMensal } from './mock';
import { Kpi } from './Kpi';
import { useState } from 'react';
import styles from './Admin.module.css';

export type EstadoPainel = 'padrao' | 'carregando' | 'erro';

/** Gráfico em anel com a parte de cada plano. A legenda ao lado traz os mesmos números em texto. */
function AnelPlanos({ partes, total }: { partes: Array<{ nome: string; qtd: number; pct: number }>; total: number }) {
  let acumulado = 0;
  const resumo = partes.map((p) => `${p.nome}: ${p.pct}%`).join(', ');
  return (
    <div className={styles.planosGrafico}>
      <div className={styles.anel}>
        <svg viewBox="-2 -2 40 40" role="img" aria-label={`Assinaturas por plano. ${resumo}`}>
          <circle className={styles.anelFundo} cx="18" cy="18" r="15.9155" fill="none" strokeWidth="5" />
          {partes.map((p, i) => {
            const seg = (
              <circle
                key={p.nome} className={styles[`fatia${i % 4}` as 'fatia0']} cx="18" cy="18" r="15.9155" fill="none" strokeWidth="5"
                strokeDasharray={`${p.pct} ${100 - p.pct}`} strokeDashoffset={25 - acumulado}
              />
            );
            acumulado += p.pct;
            return seg;
          })}
        </svg>
        <p className={styles.anelCentro} aria-hidden="true"><span className={styles.anelTotal}>{total}</span><span className={styles.anelRotulo}>assinaturas</span></p>
      </div>
      <ul className={styles.legendaPlanos}>
        {partes.map((p, i) => (
          <li key={p.nome}>
            <span className={`${styles.marca} ${styles[`marca${i % 4}` as 'marca0']}`} aria-hidden="true" />
            <span className={styles.legendaNome}>{p.nome}</span>
            <span className={styles.legendaValor}>{p.pct}% <span className={styles.legendaQtd}>({p.qtd})</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Painel({ estado = 'padrao' }: { ctx?: AdminCtx; estado?: EstadoPainel }) {
  const [falhou, setFalhou] = useState(estado === 'erro');
  const total = ASSINATURAS.length;
  const por = (s: StatusAssinatura) => ASSINATURAS.filter((a) => a.status === s).length;
  const inad = por('pagamento-pendente') + por('chargeback');
  const receita = ASSINATURAS.filter((a) => a.status === 'ativa' || a.status === 'pagamento-pendente').reduce((n, a) => n + valorMensal(a), 0);

  // Porcentagem por plano (maior resto, para a soma fechar em 100%)
  const brutos = PLANOS.map((p) => ({ nome: p.nome, qtd: ASSINATURAS.filter((a) => a.planoId === p.id).length })).filter((p) => p.qtd > 0);
  const base = brutos.map((p) => ({ ...p, pct: Math.floor((p.qtd / total) * 100), resto: ((p.qtd / total) * 100) % 1 }));
  let faltam = 100 - base.reduce((n, p) => n + p.pct, 0);
  [...base].sort((a, b) => b.resto - a.resto).forEach((p) => { if (faltam > 0) { p.pct += 1; faltam -= 1; } });

  return (
    <>
      <PageHeader titulo="Dashboard" apoio="Visão geral das assinaturas do OltPlan" />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar os indicadores" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : estado === 'carregando' ? (
        <SkeletonGroup label="Carregando indicadores">
          <div className={styles.indicadores}>{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} variant="rect" height="7rem" radius="md" />)}</div>
        </SkeletonGroup>
      ) : (
        <div className={`${styles.coluna} ${styles.cheia}`}>
          <div className={styles.indicadores}>
            <Kpi icone={<ListChecks size={24} aria-hidden="true" />} rotulo="Total de assinaturas" valor={String(total)} />
            <Kpi icone={<CheckCircle size={24} aria-hidden="true" />} rotulo="Assinaturas ativas" valor={String(por('ativa'))} />
            <Kpi icone={<XCircle size={24} aria-hidden="true" />} rotulo="Assinaturas canceladas" valor={String(por('cancelada'))} />
            <Kpi icone={<WarningCircle size={24} aria-hidden="true" />} rotulo="Inadimplência" valor={String(inad)} apoio={`${Math.round((inad / total) * 100)}% das assinaturas`} />
            <Kpi icone={<CurrencyCircleDollar size={24} aria-hidden="true" />} rotulo="Receita recorrente mensal" valor={brl(receita)} />
          </div>
          <div className={styles.paineis}>
            <Card title="Assinaturas por plano" compactHeader>
              <AnelPlanos partes={base} total={total} />
            </Card>
            <Card title="Assinaturas por situação" compactHeader>
              <div className={styles.porStatus}>
                {(Object.keys(STATUS_ASSINATURA) as StatusAssinatura[]).map((s) => (
                  <Progress key={s} label={STATUS_ASSINATURA[s].label} value={por(s)} max={total} valueText={`${por(s)} de ${total}`} statusLabels={{ success: 'Em dia', warning: 'Atenção', error: 'Problema' }} status={s === 'ativa' ? 'success' : s === 'cancelada' ? 'neutral' : s === 'pagamento-pendente' ? 'warning' : 'error'} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
