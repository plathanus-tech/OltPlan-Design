/** Perguntas frequentes do site: a mesma base que o Admin cadastra, com busca e escolha de categoria. */
import { Files, FileText, Info, MagnifyingGlass, Question, Receipt, Sparkle, SquaresFour, UserCircle, UsersThree, Warning } from '@phosphor-icons/react';
import { useMemo, useState, type ReactNode } from 'react';
import { Accordion, Button, Dropdown, EmptyState, Input } from '../../../../index';
import { CATEGORIAS_FAQ, FAQ as FAQ_TODAS, doSite } from '../admin/mock';
import { Revelar } from './Movimento';
import type { SiteCtx } from './SiteShell';
import styles from './Site.module.css';

const TODAS = 'todas';
const plural = (n: number) => `${n} ${n === 1 ? 'pergunta' : 'perguntas'}`;
const ICONE: Record<string, ReactNode> = {
  'Sobre o OltPlan': <Info size={20} />,
  'Folha de pagamento': <UsersThree size={20} />, 'Dívidas': <Warning size={20} />, 'Orçamentos': <FileText size={20} />,
  'Notas fiscais': <Files size={20} />, 'Assinatura e conta': <UserCircle size={20} />,
  'Guias e declarações': <Receipt size={20} />, 'Assistente': <Sparkle size={20} />,
};
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function PerguntasFrequentes({ ctx, categoriaInicial }: { ctx: SiteCtx; categoriaInicial?: string }) {
  const FAQ = FAQ_TODAS.filter(doSite); // só as perguntas marcadas para o site
  const categorias = CATEGORIAS_FAQ.filter((c) => c.ativa && FAQ.some((f) => f.categoria === c.nome));
  const [categoria, setCategoria] = useState(categoriaInicial && categorias.some((c) => c.nome === categoriaInicial) ? categoriaInicial : (categorias[0]?.nome ?? TODAS));
  const [busca, setBusca] = useState('');
  const termo = norm(busca.trim());

  const opcoes = [
    { value: TODAS, label: `Todas as categorias (${FAQ.length})`, total: FAQ.length },
    ...categorias.map((c) => { const total = FAQ.filter((f) => f.categoria === c.nome).length; return { value: c.nome, label: `${c.nome} (${total})`, total }; }),
  ];
  const itens = useMemo(() => FAQ.filter((f) =>
    (categoria === TODAS || f.categoria === categoria) && (!termo || norm(`${f.pergunta} ${f.resposta}`).includes(termo))), [categoria, termo]);

  return (
    <>
      <section className={`${styles.hero} ${styles.faqHero}`} aria-labelledby="faq-titulo">
        <div className={`${styles.contenedor} ${styles.faqHeroConteudo}`}>
          <p className={styles.eyebrow}>Perguntas frequentes</p>
          <h1 id="faq-titulo" className={styles.heroTitulo}>Como podemos ajudar?</h1>
          <p className={styles.heroApoio}>Busque por uma palavra ou navegue pelas categorias para encontrar sua resposta</p>
          <div className={styles.faqBusca}>
            <Input aria-label="Buscar nas perguntas frequentes" type="search" placeholder="Buscar pergunta" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
        </div>
      </section>

      <div className={`${styles.contenedor} ${styles.faqLayout}`}>
        <nav className={styles.faqLateral} aria-label="Categorias">
          <ul className={styles.faqLista}>
            {opcoes.map((o) => (
              <li key={o.value}>
                <button type="button" className={styles.faqItem} aria-current={categoria === o.value ? 'true' : undefined} onClick={() => setCategoria(o.value)}>
                  <span className={styles.faqItemIcone} aria-hidden="true">{o.value === TODAS ? <SquaresFour size={20} /> : (ICONE[o.value] ?? <Question size={20} />)}</span>
                  <span className={styles.faqItemTitulo}>{o.value === TODAS ? 'Todas' : o.value}</span>
                  <span className={styles.faqItemContagem}>{o.total}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.faqCorpo}>
        <div className={styles.faqSeletor}><Dropdown label="Categoria" options={opcoes} value={categoria} onChange={setCategoria} /></div>
        <header className={styles.faqCabeca}>
          <h2 className={styles.faqTitulo}>{categoria === TODAS ? 'Todas as categorias' : categoria}</h2>
          <p className={styles.faqContagem} role="status">{plural(itens.length)}</p>
        </header>
        {itens.length > 0
          ? <Accordion headingLevel={3} items={itens.map((f) => ({ title: f.pergunta, content: <p className={styles.resposta}>{f.resposta}</p> }))} />
          : <EmptyState variant="no-results" description="Tente outra palavra ou escolha outra categoria" onClearFilters={() => { setBusca(""); setCategoria(TODAS); }} />}
        <Revelar className={styles.faqAjuda}>
          <h2 className={styles.beneficioTitulo}>Não encontrou o que procurava?</h2>
          <p className={styles.beneficioTexto}>Dentro do app, o Assistente responde suas dúvidas em linguagem simples</p>
          <Button variant="secondary" onClick={ctx.criarConta}>Criar conta</Button>
        </Revelar>
        </div>
      </div>
    </>
  );
}
