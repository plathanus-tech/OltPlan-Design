/**
 * Página inicial V2 (proposta de evolução, para comparar com a V1 em `Inicio.tsx`, que não foi alterada).
 * Mesma identidade, mesmos tokens e mesmos destinos dos botões; muda a hierarquia, a comunicação e a demonstração do produto.
 */
import { ArrowRight, Check, Sparkle } from '@phosphor-icons/react';
import { Accordion, Button } from '../../../../index';
import { FAQ, doSite } from '../admin/mock';
import { PERGUNTAS_ASSISTENTE } from './conteudo';
import { FAQ_HOME_V2, FUNCIONALIDADES_V2 } from './conteudoV2';
import { ElementoDe, PALCO_CORTADO, TelaApp } from './ElementosApp';
import { ConversaV2 } from './AssistenteV2';
import { CentralSecao, CtaFinalSecao, PerfisSecao, PlanosSecao } from './SecoesV2';
import { Revelar, useArrastar } from './Movimento';
import { LinkSite, SiteCtx } from './SiteShell';
import v1 from './Site.module.css';
import s from './SiteV2.module.css';

const GRUPOS = ['MEI', 'Para os dois'] as const;

export function InicioV2({ ctx }: { ctx: SiteCtx }) {
  const arrastar = useArrastar<HTMLElement>();
  return (
    <>
      {/* Hero: o mockup do app é o protagonista, maior e com entrada suave (uma vez) */}
      <section className={v1.hero} aria-labelledby="hero-titulo-v2">
        <div className={`${v1.contenedor} ${s.heroGrade}`}>
          <div className={`${v1.heroTexto} ${v1.entrada}`}>
            <p className={v1.eyebrow}>Para MEI e empregador doméstico</p>
            <h1 id="hero-titulo-v2" className={v1.heroTitulo}>Sua rotina fiscal e trabalhista, <span className={v1.destaque}>sem complicação.</span></h1>
            <p className={v1.heroApoio}>Organize suas obrigações, centralize suas tarefas e tenha mais facilidade para cuidar do seu negócio e das suas responsabilidades como empregador</p>
            <div className={`${v1.heroAcoes} ${s.heroAcoes}`}>
              <Button size="lg" className={s.ctaClaro} onClick={ctx.criarConta}>Começar agora</Button>
              <LinkSite ctx={ctx} rota="site-planos" className={v1.heroLink}>Ver planos <ArrowRight size={20} aria-hidden="true" /></LinkSite>
            </div>
            <p className={v1.heroNota}>App para iOS e Android, e também pelo navegador</p>
          </div>
          <div className={s.heroTela}><TelaApp storyId="oltplan-cliente--inicio-mei" titulo="Tela inicial do app" cortado /></div>
        </div>
      </section>

      <PerfisSecao acao={<Button size="lg" className={s.ctaBloco} onClick={ctx.criarConta}>Criar conta</Button>} />

      <CentralSecao />

      {/* Funcionalidades: categoria, benefício, até três vantagens e o mockup de cada uma */}
      <section id="funcionalidades" className={v1.secao} aria-labelledby="funcionalidades-v2">
        <div className={v1.contenedor}>
          <Revelar tag="header" className={v1.secaoCabeca}>
            <h2 id="funcionalidades-v2" className={v1.secaoTitulo}>O que você resolve no OltPlan</h2>
            <p className={v1.secaoApoio}>Encontre em um só lugar as ferramentas para simplificar sua rotina fiscal e trabalhista</p>
          </Revelar>
          <nav aria-label="Funcionalidades" className={v1.indice} {...arrastar}>
            {GRUPOS.map((g) => (
              <div key={g} className={v1.indiceGrupo}>
                <span className={v1.indiceRotulo}>{g}</span>
                <div className={v1.indiceLinks}>
                  {FUNCIONALIDADES_V2.filter((f) => f.publico === g).map((f) => <a key={f.id} href={`#func2-${f.id}`} className={v1.indiceLink} onClick={(e) => { e.preventDefault(); document.getElementById(`func2-${f.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{f.categoria}</a>)}
                </div>
              </div>
            ))}
          </nav>
          <div className={s.funcoes}>
            {FUNCIONALIDADES_V2.map((f) => (
              <article key={f.id} id={`func2-${f.id}`} className={s.func} data-palco={f.palco} aria-labelledby={`t2-${f.id}`}>
                <Revelar className={s.funcTexto}>
                  <p className={s.categoria}>{f.categoria}<span aria-hidden="true"> · </span><span className={s.categoriaPublico}>{f.publico === 'MEI' ? 'MEI' : 'MEI e doméstico'}</span></p>
                  <h3 id={`t2-${f.id}`} className={s.funcTitulo}>{f.titulo}</h3>
                  <p className={v1.funcResumo}>{f.descricao}</p>
                  <ul className={v1.checks}>{f.beneficios.map((b) => <li key={b}><Check size={20} aria-hidden="true" />{b}</li>)}</ul>
                </Revelar>
                <Revelar n={1} className={s.funcMock}>
                  <div className={`${v1.palco} ${PALCO_CORTADO.has(f.id) ? v1.palcoCortado : ''} ${s.palco}`}>
                    <div className={v1.elemento} aria-hidden="true" {...({ inert: '' } as object)}><ElementoDe id={f.id} /></div>
                  </div>
                </Revelar>
              </article>
            ))}
          </div>
          <Revelar className={s.ctaCentro}><Button size="lg" className={s.ctaBloco} onClick={ctx.criarConta}>Criar conta</Button></Revelar>
        </div>
      </section>

      {/* Assistente: conversa realista, com o campo para continuar */}
      <section className={`${v1.secao} ${v1.fundo}`} aria-labelledby="assistente-v2">
        <div className={v1.contenedor}>
          <article className={s.assistente}>
            <Revelar className={s.funcTexto}>
              <p className={s.categoria}><Sparkle size={16} aria-hidden="true" /> Assistente com inteligência artificial</p>
              <h2 id="assistente-v2" className={v1.secaoTituloLivre}>Não sabe como resolver? Pergunte ao OltPlan.</h2>
              <p className={v1.funcResumo}>Tire dúvidas sobre sua rotina fiscal e trabalhista e encontre orientações sem precisar procurar informações em vários lugares.</p>
              <ul className={s.exemplos} aria-label="Exemplos do que você pode perguntar">{PERGUNTAS_ASSISTENTE.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className={v1.aviso}>O Assistente explica e orienta em linguagem simples. Ele não substitui um contador, e vale conferir as informações importantes</p>
              <div className={s.ctaLinha}><Button size="lg" className={s.ctaBloco} onClick={ctx.criarConta}>Criar conta</Button></div>
            </Revelar>
            <Revelar n={1} className={s.assistenteMock}>
              <div className={`${v1.palco} ${s.palco}`}><div className={v1.elemento} aria-hidden="true" {...({ inert: '' } as object)}><ConversaV2 /></div></div>
            </Revelar>
          </article>
        </div>
      </section>

      <PlanosSecao ctx={ctx} />

      {/* Perguntas: só as que pesam na decisão de contratar */}
      <section className={`${v1.secao} ${v1.fundo}`} aria-labelledby="faq-v2">
        <div className={`${v1.contenedor} ${v1.estreito}`}>
          <Revelar tag="header" className={v1.secaoCabeca}><h2 id="faq-v2" className={v1.secaoTitulo}>Dúvidas frequentes</h2></Revelar>
          <Accordion headingLevel={3} items={FAQ_HOME_V2.map((id) => FAQ.find((f) => f.id === id && doSite(f))).filter((f): f is (typeof FAQ)[number] => !!f).map((f) => ({ title: f.pergunta, content: <p className={v1.resposta}>{f.resposta}</p> }))} />
          <p className={v1.centro}><LinkSite ctx={ctx} rota="site-faq" className={v1.linkTexto}>Ver todas as perguntas</LinkSite></p>
        </div>
      </section>

      <CtaFinalSecao ctx={ctx} />
    </>
  );
}
