/** Páginas legais do site: Termos de uso e Política de privacidade (o mesmo texto que o Admin edita e o app mostra). */
import { RichTextView } from '../../../../index';
import { TEXTOS_LEGAIS } from '../textosLegais';
import styles from './Site.module.css';

export function Legal({ tipo }: { tipo: 'termos' | 'privacidade' }) {
  const titulo = tipo === 'termos' ? 'Termos de uso' : 'Política de privacidade';
  return (
    <div className={`${styles.contenedor} ${styles.texto}`}>
      <header className={styles.paginaTopo}>
        <h1 className={styles.paginaTitulo}>{titulo}</h1>
        <p className={styles.paginaApoio}>Atualizado em {TEXTOS_LEGAIS.atualizado}</p>
      </header>
      <article className={styles.legal}><RichTextView html={tipo === 'termos' ? TEXTOS_LEGAIS.termos : TEXTOS_LEGAIS.privacidade} /></article>
    </div>
  );
}
