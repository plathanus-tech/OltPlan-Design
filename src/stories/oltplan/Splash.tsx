/**
 * Splash do app: monograma e nome sobre o azul da marca, ~2 s, e segue para o login.
 * Só opacidade e transform (leve); sem movimento para quem pede menos animação.
 */
import { useEffect } from 'react';
import icone from '../../assets/brand/op-icone.svg';
import nomeBranco from '../../assets/brand/oltplan-nome-branco.svg';
import styles from './Acesso.module.css';

export function Splash({ onFim, duracao = 2200 }: { onFim?: () => void; duracao?: number }) {
  useEffect(() => {
    if (!onFim) return;
    const t = window.setTimeout(onFim, duracao);
    return () => window.clearTimeout(t);
  }, [onFim, duracao]);
  return (
    <main className={`${styles.fundo} ${styles.splash}`} aria-label="Carregando OltPlan" role="status">
      <img className={styles.splashIcone} src={icone} alt="" />
      <img className={styles.splashNome} src={nomeBranco} alt="OltPlan" />
    </main>
  );
}
