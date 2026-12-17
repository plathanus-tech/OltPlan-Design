/** Planos do site: mensal e anual, valores e o que cada plano inclui, com as dúvidas de quem está escolhendo. */
import { Accordion } from '../../../../index';
import { FAQ, doSite } from '../admin/mock';
import { Revelar } from './Movimento';
import { LinkSite, SiteCtx } from './SiteShell';
import { PlanosV2 } from './PlanosV2';
import styles from './Site.module.css';

/** Perguntas do FAQ que mais pesam na hora de escolher: contratar, pagar, trocar de plano e cancelar. */
const DUVIDAS_PLANOS = ['f13', 'f30', 'f31', 'f8'];

export function Planos({ ctx, cicloInicial = 'mensal' }: { ctx: SiteCtx; cicloInicial?: 'mensal' | 'anual' }) {
  const itens = DUVIDAS_PLANOS.map((id) => FAQ.find((f) => f.id === id && doSite(f))).filter((f): f is (typeof FAQ)[number] => !!f);
  return (
    <>
      <div className={`${styles.contenedor} ${styles.planosPagina}`}>
        <header className={`${styles.paginaTopo} ${styles.paginaTopoCentro}`}>
          <h1 className={styles.paginaTitulo}>Planos</h1>
          <p className={styles.paginaApoio}>Encontre o plano ideal para sua rotina e deixe as obrigações do dia a dia mais simples</p>
        </header>
        <PlanosV2 ctx={ctx} cicloInicial={cicloInicial} />
      </div>
      <section className={`${styles.secao} ${styles.fundo}`} aria-labelledby="duvidas-planos">
        <div className={`${styles.contenedor} ${styles.estreito}`}>
          <Revelar tag="header" className={styles.secaoCabeca}><h2 id="duvidas-planos" className={styles.secaoTitulo}>Dúvidas sobre os planos</h2></Revelar>
          <Accordion headingLevel={3} items={itens.map((f) => ({ title: f.pergunta, content: <p className={styles.resposta}>{f.resposta}</p> }))} />
          <p className={styles.centro}>Quer ver outras respostas? <LinkSite ctx={ctx} rota="site-faq" className={styles.linkTexto}>Veja as perguntas frequentes</LinkSite></p>
        </div>
      </section>
    </>
  );
}
