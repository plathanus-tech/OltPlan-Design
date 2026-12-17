/**
 * Cartões de resumo do MEI: Faturamento (com limite anual) e Orçamentos aprovados.
 * O mesmo desenho aparece no Início e em "Faturamento e limite".
 */
import { ReactNode } from 'react';
import { CaretRight, ChartBar, Handshake, Prohibit, SealCheck } from '@phosphor-icons/react';
import { Card, Progress } from '../../../../index';
import { LIMITE_ANUAL_MEI, brl } from '../../mock';
import { ORCAMENTOS, valorDe } from '../vendas/mock';
import { ACUMULADO, NOTAS } from './dados';
import styles from '../../Dashboard.module.css';

/** Mês exibido no protótipo (fictício, igual ao das listas). */
const MES = '2026-12';
const notasDoMes = NOTAS.filter((n) => n.status === 'autorizada' && n.data.startsWith(MES));
const aprovadosDoMes = ORCAMENTOS.filter((o) => o.status === 'aprovado' && o.historico.some((h) => h.status === 'aprovado' && h.quando.slice(3, 10) === '12/2026'));
const soma = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
/** SIMULAÇÃO: os números do mês vêm das mesmas notas e orçamentos das listas, para não divergirem. O acumulado do ano é o do cenário padrão de Faturamento. */
export const RESUMO = {
  /** Faturamento = valor das notas emitidas no mês (receita sem nota não é registrada no app). */
  mes: soma(notasDoMes.map((n) => n.valor)),
  ano: ACUMULADO.baixo,
  anoMei: ACUMULADO.baixo,
  notasEmitidas: notasDoMes.length, notasTotal: soma(notasDoMes.map((n) => n.valor)),
  orcAprovados: aprovadosDoMes.length, orcTotal: soma(aprovadosDoMes.map(valorDe)),
  orcComNota: soma(aprovadosDoMes.filter((o) => o.nf).map(valorDe)), orcSemNota: soma(aprovadosDoMes.filter((o) => !o.nf).map(valorDe)),
};


/** Cartão inteiro clicável (ex.: na página de Faturamento): leva ao detalhe. Teclado: Enter ou espaço. */
function Clicavel({ onAbrir, rotulo, children }: { onAbrir?: () => void; rotulo: string; children: ReactNode }) {
  if (!onAbrir) return <>{children}</>;
  return (
    <div
      className={styles.cartaoClicavel} role="link" tabIndex={0} aria-label={rotulo} onClick={onAbrir}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAbrir(); } }}
    >
      {children}
    </div>
  );
}

/** Rótulo do período no topo do cartão: no Início é um botão; onde o cartão todo é clicável, é só texto com seta. */
function Periodo({ texto, onPeriodo, abre }: { texto: string; onPeriodo?: () => void; abre?: boolean }) {
  if (onPeriodo) return <button type="button" className={styles.periodo} onClick={onPeriodo}>{texto}<CaretRight size={16} aria-hidden="true" /></button>;
  return <span className={styles.periodoRotulo}>{texto}{abre && <CaretRight size={16} aria-hidden="true" />}</span>;
}

/** Faturamento. Padrão: mês em destaque e acumulado do ano. Com `anual`, o destaque é o acumulado do ano. */
export function CartaoFaturamento({ onPeriodo, onAbrir, anual = false, mes = RESUMO.mes, ano = RESUMO.ano }: { onPeriodo?: () => void; onAbrir?: () => void; anual?: boolean; mes?: number; ano?: number }) {
  return (
    <Clicavel onAbrir={onAbrir} rotulo="Ver as notas fiscais emitidas">
      <Card
        title={<span className={styles.tituloIcone}><ChartBar size={24} aria-hidden="true" />Faturamento</span>} headingLevel={2}
        actions={<Periodo texto={anual ? 'Este ano' : 'Este mês'} onPeriodo={onPeriodo} abre={!!onAbrir} />}
      >
        <div className={`${styles.cartaoCorpo} ${styles.colado}`}>
          <div>
            <p className={styles.valorGrande}>{brl(anual ? ano : mes)}</p>
            {!anual && <p className={styles.apoioLinha}>Receita anual: <strong>{brl(ano)}</strong></p>}
          </div>
          <div className={styles.limite}>
            <Progress label="Limite do MEI" value={ano} max={LIMITE_ANUAL_MEI} valueText={brl(LIMITE_ANUAL_MEI)} statusLabels={{ error: ano >= LIMITE_ANUAL_MEI ? 'limite estourado' : 'perto de estourar' }} />
            <p className={styles.limiteNota}>Conta só o faturamento da empresa MEI, no ano. Não entram orçamentos nem valores de outros CNPJs.</p>
          </div>
        </div>
      </Card>
    </Clicavel>
  );
}

export type ResumoOrcamentos = { qtd: number; total: number; comNota: number; semNota: number };

export function CartaoOrcamentosAprovados({ onPeriodo, onAbrir, anual = false, resumo = { qtd: RESUMO.orcAprovados, total: RESUMO.orcTotal, comNota: RESUMO.orcComNota, semNota: RESUMO.orcSemNota } }: { onPeriodo?: () => void; onAbrir?: () => void; anual?: boolean; resumo?: ResumoOrcamentos }) {
  return (
    <Clicavel onAbrir={onAbrir} rotulo="Ver os orçamentos">
      <Card
        title={<span className={styles.tituloIcone}><Handshake size={24} aria-hidden="true" />Orçamentos aprovados</span>} headingLevel={2}
        actions={<Periodo texto={anual ? 'Este ano' : 'Este mês'} onPeriodo={onPeriodo} abre={!!onAbrir} />}
      >
        <div className={`${styles.cartaoCorpo} ${styles.colado}`}>
          <dl className={styles.duas}>
            <div><dd className={styles.numeroMedio}>{resumo.qtd}</dd><dt>Orçamentos aprovados</dt></div>
            <div><dd className={styles.numeroMedio}>{brl(resumo.total)}</dd><dt>Valor total</dt></div>
          </dl>
          <dl className={`${styles.duas} ${styles.divisor}`}>
            <div className={styles.comIcone}><SealCheck size={16} aria-hidden="true" /><div><dd className={styles.numeroPequeno}>{brl(resumo.comNota)}</dd><dt>Com emissão de nota</dt></div></div>
            <div className={styles.comIcone}><Prohibit size={16} aria-hidden="true" /><div><dd className={styles.numeroPequeno}>{brl(resumo.semNota)}</dd><dt>Sem solicitação de nota</dt></div></div>
          </dl>
        </div>
      </Card>
    </Clicavel>
  );
}
