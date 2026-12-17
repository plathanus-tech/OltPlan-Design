/**
 * Previsão até dezembro (PROPOSTA): linha do faturamento acumulado, a continuação no ritmo atual e o limite do MEI.
 * Só na tela Faturamento. A previsão é uma conta simples e vem com essa ressalva na própria tela.
 */
import { CalendarBlank } from '@phosphor-icons/react';
import { Card } from '../../../../index';
import { LIMITE_ANUAL_MEI, brl } from '../../mock';
import { MESES, MESES_CURTOS, previsao } from './limiteMei';
import styles from './Financeiro.module.css';
import dash from '../../Dashboard.module.css';

const x = (mes: number) => ((mes - 1) / 11) * 100; // mês 1..12 → % da largura

export function ProjecaoLimite({ meses, celular = false }: { meses: number[]; /** Mostra a versão do celular mesmo em tela larga (usado no site). */ celular?: boolean }) {
  const p = previsao(meses);
  const passou = p.total >= LIMITE_ANUAL_MEI;
  const topo = Math.max(LIMITE_ANUAL_MEI, p.fim, p.total) * 1.1;
  const y = (v: number) => 100 - (v / topo) * 100; // valor → % da altura (de cima para baixo)

  // Acumulado mês a mês (linha cheia) e a continuação no ritmo atual (linha tracejada, a partir do último mês fechado)
  let acc = 0;
  const reais = meses.map((v, i) => { acc += v; return { mes: i + 1, valor: acc }; });
  const futuros = Array.from({ length: p.restantes + 1 }, (_, k) => ({ mes: p.n + k, valor: p.total + p.media * k }));
  const pontos = (ls: Array<{ mes: number; valor: number }>) => ls.map((l) => `${x(l.mes)},${y(l.valor)}`).join(' ');

  const resumo = passou
    ? `Você já estourou o limite de ${brl(LIMITE_ANUAL_MEI)}. No ritmo atual, termina o ano com ${brl(p.fim)}.`
    : p.mesCruza
      ? `No ritmo atual, você passa do limite de ${brl(LIMITE_ANUAL_MEI)} em ${MESES[p.mesCruza - 1]}.`
      : `No ritmo atual, você termina o ano com ${brl(p.fim)}, abaixo do limite de ${brl(LIMITE_ANUAL_MEI)}.`;

  return (
    <Card
      headingLevel={2} className={celular ? styles.versaoCelular : undefined}
      title={<span className={dash.tituloIcone}><CalendarBlank size={24} aria-hidden="true" />Previsão até dezembro</span>}
    >
      <div className={styles.projecao}>
        <p className={styles.projecaoResumo}>{resumo}</p>
        <figure className={styles.grafico} aria-label={`Gráfico do faturamento acumulado de janeiro a dezembro. ${resumo}`}>
          <div className={styles.graficoArea}>
            <svg className={styles.graficoSvg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <line className={styles.linhaLimite} x1="0" x2="100" y1={y(LIMITE_ANUAL_MEI)} y2={y(LIMITE_ANUAL_MEI)} />
              {p.restantes > 0 && <polyline className={styles.linhaPrevisao} points={pontos(futuros)} fill="none" />}
              <polyline className={styles.linhaReal} points={pontos(reais)} fill="none" />
            </svg>
            <span className={styles.rotuloLimite} style={{ top: `${y(LIMITE_ANUAL_MEI)}%` }}>Limite {brl(LIMITE_ANUAL_MEI)}</span>
            <span className={styles.ponto} style={{ left: `${x(p.n)}%`, top: `${y(p.total)}%` }} aria-hidden="true" />
            {p.mesCruza && <span className={`${styles.ponto} ${styles.pontoAlerta}`} style={{ left: `${x(p.mesCruza)}%`, top: `${y(LIMITE_ANUAL_MEI)}%` }} aria-hidden="true" />}
          </div>
          <div className={styles.eixo} aria-hidden="true">
            {MESES_CURTOS.map((m, i) => <span key={m} className={i % 3 === 0 || i === 11 ? undefined : styles.eixoSecundario}>{m}</span>)}
          </div>
          <figcaption className={styles.legenda}>
            <span className={styles.legendaItem}><span className={`${styles.amostra} ${styles.amostraReal}`} aria-hidden="true" />Acumulado até {MESES[p.n - 1]}: {brl(p.total)}</span>
            {p.restantes > 0 && <span className={styles.legendaItem}><span className={`${styles.amostra} ${styles.amostraPrevisao}`} aria-hidden="true" />Previsão no ritmo atual (média de {brl(p.media)} por mês)</span>}
          </figcaption>
        </figure>
        <p className={styles.projecaoNota}>É uma estimativa simples: usa a média dos meses já fechados e não considera meses mais fortes ou mais fracos.</p>
      </div>
    </Card>
  );
}
