/** Seções "Duas rotinas…" e "Menos sistemas…" na versão nova: usadas pela página inicial V2 e pela V1 (que trocou essas duas seções). */
import { AppleLogo, CalendarCheck, ChartLineUp, ClipboardText, Coins, Files, House, Receipt, GooglePlayLogo, Sparkle, Storefront, UsersThree, WarningCircle } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import { Button } from '../../../../index';
import { CentralizacaoV2 } from './CentralizacaoV2';
import { PERFIS_V2 } from './conteudoV2';
import { TelaApp } from './ElementosApp';
import { PlanosV2 } from './PlanosV2';
import { URL_APP_STORE, URL_GOOGLE_PLAY, type SiteCtx } from './SiteShell';
import { Revelar } from './Movimento';
import v1 from './Site.module.css';
import s from './SiteV2.module.css';

const ICONE_ITEM: Record<string, ReactNode> = {
  gestao: <Coins size={20} />, notas: <Receipt size={20} />, limite: <ChartLineUp size={20} />, debitos: <WarningCircle size={20} />, folha: <UsersThree size={20} />,
  colaboradores: <UsersThree size={20} />, ferias: <CalendarCheck size={20} />, guias: <Files size={20} />, obrigacoes: <ClipboardText size={20} />,
};
const ICONES_PERFIL: ReactNode[] = [<Storefront size={28} />, <House size={28} />];

/** Perfis: o que cada rotina tem, lado a lado */
export function PerfisSecao({ acao }: { /** Botão opcional logo abaixo da nota (a V2 usa para o cadastro). */ acao?: ReactNode }) {
  return (
    <section className={v1.secao} aria-labelledby="para-quem-v2">
      <div className={v1.contenedor}>
        <Revelar tag="header" className={v1.secaoCabeca}>
          <h2 id="para-quem-v2" className={v1.secaoTitulo}>Duas rotinas, cada uma com o que precisa</h2>
          <p className={v1.secaoApoio}>Escolha o seu perfil ao criar a conta, ou use os dois</p>
        </Revelar>
        <div className={s.perfis}>
          {PERFIS_V2.map((p, i) => (
            <Revelar key={p.titulo} n={i} tag="article" className={s.perfil}>
              <div className={s.perfilTopo}>
                <span className={v1.icone} aria-hidden="true">{ICONES_PERFIL[i]}</span>
                <div><h3 className={v1.publicoTitulo}>{p.titulo}</h3><p className={v1.publicoApoio}>{p.apoio}</p></div>
              </div>
              <ul className={s.perfilLista}>{p.itens.map((it) => <li key={it.texto}><span className={s.perfilIcone} aria-hidden="true">{ICONE_ITEM[it.icone]}</span>{it.texto}</li>)}</ul>
            </Revelar>
          ))}
        </div>
        <Revelar tag="p" className={s.perfisNota}><Sparkle size={20} aria-hidden="true" />Nos dois perfis você conta com o Assistente do OltPlan para tirar dúvidas</Revelar>
        {acao && <Revelar className={s.ctaCentro}>{acao}</Revelar>}
      </div>
    </section>
  );
}

/** Centralização: as peças da rotina convergem para o OltPlan conforme a pessoa rola */
export function CentralSecao() {
  return (
    <section className={`${v1.secao} ${v1.fundo} ${s.secaoCentral}`} aria-labelledby="beneficios-v2">
      <div className={v1.contenedor}>
        <Revelar tag="header" className={`${v1.secaoCabeca} ${v1.centro}`}>
          <h2 id="beneficios-v2" className={v1.secaoTitulo}>Menos sistemas, mais simplicidade na sua rotina</h2>
          <p className={v1.secaoApoio}>Notas fiscais, faturamento, débitos e obrigações trabalhistas. Organize suas tarefas em um só lugar, sem precisar ficar navegando entre diferentes plataformas</p>
        </Revelar>
        <CentralizacaoV2 />
      </div>
    </section>
  );
}

/** Planos para cada momento: três planos com destaque e alternância mensal/anual (valores provisórios, ver PLANOS_V2) */
export function PlanosSecao({ ctx }: { ctx: SiteCtx }) {
  return (
    <section className={v1.secao} aria-labelledby="planos-v2">
      <div className={v1.contenedor}>
        <Revelar tag="header" className={`${v1.secaoCabeca} ${v1.centro}`}>
          <h2 id="planos-v2" className={v1.secaoTitulo}>Planos para cada momento</h2>
          <p className={`${v1.secaoApoio} ${v1.secaoApoioLongo}`}>Pague por mês ou por ano. Cancele quando quiser, sem perder seus dados</p>
        </Revelar>
        <Revelar><PlanosV2 ctx={ctx} /></Revelar>
      </div>
    </section>
  );
}

/** Chamada final: faixa azul centralizada, título e subtítulo largos e a tela do app aparecendo na borda de baixo */
export function CtaFinalSecao({ ctx }: { ctx: SiteCtx }) {
  return (
    <section className={s.ctaFinal} aria-labelledby="chamada-final-v2">
      <div className={v1.contenedor}>
        <Revelar className={s.ctaTexto}>
          <h2 id="chamada-final-v2" className={s.ctaTitulo}>Sua rotina mais simples começa aqui</h2>
          <p className={s.ctaApoio}>Organize suas obrigações fiscais e trabalhistas em um só lugar com o OltPlan</p>
          <div className={s.ctaAcoes}>
          <Button size="lg" className={s.ctaBotao} onClick={ctx.criarConta}>Criar conta</Button>
          <p className={s.ctaLojas}>
            <span className={s.ctaLojasRotulo}>Ou baixe o app</span>
            <a className={s.ctaLoja} href={URL_APP_STORE} target="_blank" rel="noopener noreferrer" aria-label="Baixar na App Store (abre em nova aba)"><AppleLogo size={20} weight="fill" aria-hidden="true" />App Store</a>
            <a className={s.ctaLoja} href={URL_GOOGLE_PLAY} target="_blank" rel="noopener noreferrer" aria-label="Disponível no Google Play (abre em nova aba)"><GooglePlayLogo size={20} weight="fill" aria-hidden="true" />Google Play</a>
          </p>
          </div>
        </Revelar>
        <Revelar className={s.ctaTela}><TelaApp storyId="oltplan-cliente--inicio-mei" titulo="Tela inicial do app" cortado /></Revelar>
      </div>
    </section>
  );
}
