/**
 * Bloco de formulário direto na tela (sem cartão): título, apoio opcional e os campos logo abaixo.
 * Use `SecoesForm` para empilhar vários blocos com o respiro padrão entre eles.
 */
import type { ReactNode } from 'react';
import styles from './SecaoForm.module.css';

export function SecaoForm({ id, titulo, apoio, children }: { id: string; titulo: string; apoio?: string; children: ReactNode }) {
  return (
    <section className={styles.secao} aria-labelledby={id}>
      <div className={styles.topo}>
        <h2 id={id} className={styles.titulo}>{titulo}</h2>
        {apoio && <p className={styles.apoio}>{apoio}</p>}
      </div>
      {children}
    </section>
  );
}
