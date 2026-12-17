/** Cartão de indicador do Admin: ícone e rótulo no título, valor em destaque e apoio opcional. Mesmo desenho dos resumos do app do cliente. */
import type { ReactNode } from 'react';
import { Card } from '../../../../index';
import styles from './Admin.module.css';

export function Kpi({ icone, rotulo, valor, apoio }: { icone: ReactNode; rotulo: string; valor: string; apoio?: string }) {
  return (
    <Card compactHeader title={<span className={styles.indicadorTitulo}>{icone}{rotulo}</span>}>
      <p className={styles.kpiValor}>{valor}</p>
      {apoio && <p className={styles.kpiApoio}>{apoio}</p>}
    </Card>
  );
}
