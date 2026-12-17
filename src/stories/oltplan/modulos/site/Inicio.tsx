/** Página inicial do site: apresenta a solução, os benefícios e, funcionalidade por funcionalidade, o que é e o que se ganha, com a tela real do app ao lado. */
import { ArrowRight, Check, SealCheck, Sparkle } from '@phosphor-icons/react';
import { Accordion, Button } from '../../../../index';
import { FAQ, doSite } from '../admin/mock';
import { FUNCIONALIDADES, PERGUNTAS_ASSISTENTE, type PublicoFunc } from './conteudo';
import { ElementoDe, PALCO_CORTADO, TelaApp } from './ElementosApp';
import { Revelar, useArrastar } from './Movimento';
import { CentralSecao, CtaFinalSecao, PerfisSecao, PlanosSecao } from './SecoesV2';
import { LinkSite, SiteCtx } from './SiteShell';
import styles from './Site.module.css';

const GRUPOS: PublicoFunc[] = ['MEI', 'Para os dois'];
/** Perguntas que aparecem na Home (ids de FAQ), na ordem de importância para quem ainda não contratou. */
const FAQ_HOME = ['s1', 's2', 's4', 'f12', 'f14', 'f13'];


export function Inicio({ ctx }: { ctx: SiteCtx }) {
  const arrastar = useArrastar<HTMLElement>();
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-titulo">
        <div className={`${styles.contenedor} ${styles.heroGrade}`}>
          <div className={`${styles.heroTexto} ${styles.entrada}`}>
            <p className={styles.eyebrow}>Para MEI e empregador doméstico</p>
            <h1 id="hero-titulo" className={styles.heroTitulo}>Sua rotina fiscal e trabalhista, <span className={styles.destaque}>sem complicação.</span></h1>
            <p className={styles.heroApoio}>Organize suas obrigações, centralize suas tarefas e tenha mais facilidade para cuidar do seu negócio e das suas responsabilidades como empregador</p>
            <div className={styles.heroAcoes}>
              <Button size="lg" variant="outline" onClick={ctx.criarConta}>Começar agora</Button>
              <LinkSite ctx={ctx} rota="site-planos" className={styles.heroLink}>Ver planos <ArrowRight size={20} aria-hidden="true" /></LinkSite>
            </div>
            <p className={styles.heroNota}>App para iOS e Android, e também pelo navegador</p>
          </div>
          <TelaApp storyId="oltplan-cliente--inicio-mei" titulo="Tela inicial do app" cortado />
        </div>
      </section>

      <PerfisSecao />

      <CentralSecao />

      <section id="funcionalidades" className={styles.secao} aria-labelledby="funcionalidades-titulo">
        <div className={styles.contenedor}>
          <Revelar tag="header" className={styles.secaoCabeca}>
            <h2 id="funcionalidades-titulo" className={styles.secaoTitulo}>O que você resolve no OltPlan</h2>
            <p className={styles.secaoApoio}>Encontre em um só lugar as ferramentas para simplificar sua rotina fiscal e trabalhista</p>
          </Revelar>
          <nav aria-label="Funcionalidades" className={styles.indice} {...arrastar}>
            {GRUPOS.map((g) => (
              <div key={g} className={styles.indiceGrupo}>
                <span className={styles.indiceRotulo}>{g}</span>
                <div className={styles.indiceLinks}>
                  {FUNCIONALIDADES.filter((f) => f.publico === g).map((f) => <a key={f.id} href={`#func-${f.id}`} className={styles.indiceLink} onClick={(e) => { e.preventDefault(); document.getElementById(`func-${f.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{f.titulo}</a>)}
                </div>
              </div>
            ))}
          </nav>
          <div className={styles.funcionalidades}>
            {FUNCIONALIDADES.map((f, i) => (
              <article key={f.id} id={`func-${f.id}`} className={styles.func} aria-labelledby={`t-${f.id}`}>
                <Revelar de={i % 2 === 0 ? 'esquerda' : 'direita'} className={styles.funcTexto}>
                  <p className={styles.funcPublico}>{f.publico === 'MEI' ? 'Para o MEI' : 'Para MEI e empregador doméstico'}</p>
                  <h3 id={`t-${f.id}`} className={styles.funcTitulo}>{f.titulo}</h3>
                  <p className={styles.funcResumo}>{f.resumo}</p>
                  <h4 className={styles.miniTitulo}>O que você ganha</h4>
                  <ul className={styles.checks}>{f.vantagens.map((v) => <li key={v}><Check size={20} aria-hidden="true" />{v}</li>)}</ul>
                </Revelar>
                <Revelar de={i % 2 === 0 ? 'direita' : 'esquerda'} n={1} className={`${styles.palco} ${PALCO_CORTADO.has(f.id) ? styles.palcoCortado : ''}`}>
                  <div className={styles.elemento} aria-hidden="true" {...({ inert: '' } as object)}><ElementoDe id={f.id} /></div>
                </Revelar>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Assistente: faixa azul da marca, texto à esquerda e a tela real do Assistente no celular, à direita */}
      <section className={`${styles.secao} ${styles.faixaMarca}`} aria-labelledby="assistente-titulo">
        <div className={styles.contenedor}>
          <article className={styles.assistenteMarca}>
            <Revelar de="esquerda" className={styles.assistenteTexto}>
              <p className={styles.assistenteSelo}><Sparkle size={16} aria-hidden="true" /> Assistente com inteligência artificial</p>
              <h2 id="assistente-titulo" className={`${styles.secaoTituloLivre} ${styles.secaoTituloClaro}`}>Ficou com dúvida? Pergunte ao OltPlan</h2>
              <p className={styles.apoioClaro}>Tire dúvidas sobre sua rotina, suas obrigações e o funcionamento do OltPlan. Pergunte do seu jeito e receba orientações baseadas em fontes confiáveis</p>
              <h3 className={styles.assistenteMini}>Algumas coisas que você pode perguntar</h3>
              <ul className={styles.assistentePerguntas}>{PERGUNTAS_ASSISTENTE.map((p) => <li key={p}>“{p}”</li>)}</ul>
              <div className={styles.assistenteFontes}>
                <SealCheck size={32} weight="fill" aria-hidden="true" className={styles.assistenteFontesIcone} />
                <div className={styles.assistenteFontesTexto}>
                  <h3 className={styles.assistenteMini}>Informações fundamentadas</h3>
                  <p className={styles.apoioClaro}>Orientações baseadas em fontes oficiais e referências contábeis confiáveis</p>
                </div>
              </div>
              <div className={styles.assistenteAcoes}><Button size="lg" variant="outline" onClick={ctx.criarConta}>Criar conta</Button></div>
            </Revelar>
            <Revelar de="direita" n={1} className={styles.assistenteCelular}>
              <TelaApp storyId="oltplan-cliente-conta--assistente-animado" titulo="Conversa com o Assistente no app" larguraTela={375} />
            </Revelar>
          </article>
        </div>
      </section>

      <PlanosSecao ctx={ctx} />

      <section className={`${styles.secao} ${styles.fundo}`} aria-labelledby="faq-resumo">
        <div className={`${styles.contenedor} ${styles.estreito}`}>
          <Revelar tag="header" className={styles.secaoCabeca}>
            <h2 id="faq-resumo" className={styles.secaoTitulo}>Dúvidas frequentes</h2>
          </Revelar>
          <Accordion headingLevel={3} items={FAQ_HOME.map((id) => FAQ.find((f) => f.id === id && doSite(f))).filter((f): f is (typeof FAQ)[number] => !!f).map((f) => ({ title: f.pergunta, content: <p className={styles.resposta}>{f.resposta}</p> }))} />
          <p className={styles.centro}><LinkSite ctx={ctx} rota="site-faq" className={styles.linkTexto}>Ver todas as perguntas</LinkSite></p>
        </div>
      </section>

      <CtaFinalSecao ctx={ctx} />
    </>
  );
}
