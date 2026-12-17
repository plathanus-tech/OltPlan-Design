/**
 * Assistente (RF1201): conversa estilo app de mensagens. Escreve-se só por aqui (não há WhatsApp). Na spec é só do MEI; aqui também abre
 * para o empregador doméstico, com dicas e respostas próprias (PROPOSTA, ver nota).
 * Nova conversa, histórico de conversas e dicas de pergunta no começo (a pessoa pode escrever a própria).
 * Desktop: histórico em coluna ao lado da conversa. Celular: o histórico abre num painel (Drawer).
 * Estados: nova conversa, conversa, digitando, pergunta fora do assunto, erro, carregando e histórico aberto.
 */
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, CalendarCheck, ClockCounterClockwise, Coins, FileText, PaperPlaneTilt, Plus, Receipt, Sparkle, UsersThree } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import { Button, Drawer, Feedback, Skeleton, SkeletonGroup } from '../../../../index';
import { prefersReducedMotion } from '../../../../tokens/motion';
import { PageHeader, useCompacto } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { fluxo } from '../vendas/mock';
import { CONVERSA, CONVERSA_EMPREGADOR, PERFIL, Mensagem, RESPOSTAS, RESPOSTA_FORA, dicasDoPerfil, respostaCom } from './mock';
import styles from './Assistente.module.css';

export type EstadoAssistente = 'vazio' | 'conversa' | 'digitando' | 'fora' | 'erro' | 'carregando' | 'historico' | 'animado';

/* ── Histórico (simulado: no produto, as conversas ficam guardadas na conta) ── */
type Grupo = 'Hoje' | 'Ontem' | 'Esta semana';
interface Conversa { id: string; titulo: string; grupo: Grupo; hora: string; msgs: Mensagem[] }
const GRUPOS: Grupo[] = ['Hoje', 'Ontem', 'Esta semana'];
const par = (id: number, p: string, r: string, h: string): Mensagem[] => [
  { id, de: 'eu', texto: p, hora: h }, { id: id + 1, de: 'ia', texto: r, hora: h },
];
const SEMENTES: Conversa[] = [
  { id: 'c1', titulo: 'Guia DAS e atraso no pagamento', grupo: 'Hoje', hora: '09:41', msgs: CONVERSA },
  { id: 'c2', titulo: 'Como emitir uma nota de serviço', grupo: 'Ontem', hora: '16:20', msgs: par(1, 'Como emito uma nota fiscal de serviço?', respostaCom('nota'), '16:20') },
  { id: 'c3', titulo: 'Enviar orçamento ao cliente', grupo: 'Esta semana', hora: 'Seg, 11:05', msgs: par(1, 'Como envio um orçamento ao meu cliente?', respostaCom('orçamento'), '11:05') },
];
const SEMENTES_EMPREGADOR: Conversa[] = [
  { id: 'c1', titulo: 'Guia DAE e atraso no pagamento', grupo: 'Hoje', hora: '09:41', msgs: CONVERSA_EMPREGADOR },
  { id: 'c2', titulo: 'Férias do empregado doméstico', grupo: 'Ontem', hora: '16:20', msgs: par(1, 'Como funcionam as férias do empregado doméstico?', respostaCom('férias'), '16:20') },
  { id: 'c3', titulo: 'Pagamento do 13º salário', grupo: 'Esta semana', hora: 'Seg, 11:05', msgs: par(1, 'Como funciona o 13º salário?', respostaCom('13'), '11:05') },
];
/** Perguntas da demonstração animada do site (estado `animado`): cada uma tem resposta pronta no mock. */
const DEMO = ['Como regularizar um débito?', 'Como emito uma nota fiscal de serviço?', 'O que é a guia DAS do MEI?'];
/** Guarda o histórico enquanto a pessoa navega pelo protótipo (some ao recarregar a página). Quem tem MEI vê o histórico do MEI; só empregador, o do empregador. */
const guardadas: Record<'mei' | 'empregador', Conversa[]> = { mei: SEMENTES, empregador: SEMENTES_EMPREGADOR };

const hora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
/** Resposta da demonstração por palavra-chave, só entre as que valem para o perfil (as do empregador têm prioridade sobre as do MEI). */
const responder = (p: string, perfis: string[]): Mensagem['texto'] | null => {
  const t = p.toLowerCase();
  const tem = (x: string) => perfis.includes(x);
  const vale = (r: (typeof RESPOSTAS)[number]) => (!r.para || tem(r.para)) && !(r.semMei && tem('mei'));
  const ordem = [...RESPOSTAS].sort((a, b) => Number(b.para === 'empregador') - Number(a.para === 'empregador'));
  return ordem.find((r) => vale(r) && r.palavras.some((w) => t.includes(w)))?.texto ?? null;
};

const FORA: Mensagem[] = [
  { id: 1, de: 'eu', texto: 'Qual a previsão do tempo para amanhã?', hora: '10:05' },
  { id: 2, de: 'ia', texto: RESPOSTA_FORA, hora: '10:05', fora: true },
];

function Balao({ m }: { m: Mensagem }) {
  const eu = m.de === 'eu';
  return (
    <li className={`${styles.linha} ${eu ? styles.linhaEu : styles.linhaIa}`}>
      <p className={`${styles.balao} ${eu ? styles.balaoEu : m.fora ? styles.balaoFora : styles.balaoIa}`}>
        <span className={styles.srOnly}>{eu ? 'Você: ' : 'Assistente: '}</span>
        {m.texto}
      </p>
      <span className={styles.meta}>
        <span className={styles.autor}>{eu ? 'Você' : 'Assistente'}</span>
        <span>{m.hora}</span>
      </span>
    </li>
  );
}

function Digitando() {
  return (
    <li className={`${styles.linha} ${styles.linhaIa}`} aria-live="polite">
      <span className={styles.digitando}>
        <span className={styles.pontos} aria-hidden="true"><span className={styles.ponto} /><span className={styles.ponto} /><span className={styles.ponto} /></span>
        Assistente está respondendo
      </span>
    </li>
  );
}

/** Quatro dicas, uma de cada assunto, como nos assistentes de IA: tocar envia a pergunta. */
const ICONES: Record<string, ReactNode> = {
  folha: <UsersThree size={20} />, debitos: <Coins size={20} />, orcamentos: <FileText size={20} />, notas: <Receipt size={20} />,
  ferias: <CalendarCheck size={20} />, esocial: <FileText size={20} />,
};
function Sugestoes({ perfis, onEscolher, desabilitado }: { perfis: string[]; onEscolher: (p: string) => void; desabilitado?: boolean }) {
  const dicas = dicasDoPerfil(perfis).map((c) => ({ pergunta: c.pergunta, icone: ICONES[c.id] ?? <Sparkle size={20} /> }));
  return (
    <ul className={styles.dicas} aria-label="Dicas de pergunta">
      {dicas.map((d) => (
        <li key={d.pergunta}>
          <button type="button" className={styles.dica} disabled={desabilitado} onClick={() => onEscolher(d.pergunta)}>
            <span className={styles.dicaIcone} aria-hidden="true">{d.icone}</span>
            <span className={styles.dicaTexto}>{d.pergunta}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function ListaConversas({ conversas, ativaId, onAbrir, onNova, noPainel }: { conversas: Conversa[]; ativaId?: string; onAbrir: (c: Conversa) => void; onNova: () => void; noPainel?: boolean }) {
  return (
    <div className={noPainel ? `${styles.historico} ${styles.historicoPainel}` : styles.historico}>
      <Button variant="secondary" iconLeft={<Plus size={20} aria-hidden="true" />} onClick={onNova}>Nova conversa</Button>
      {conversas.length === 0 ? (
        <p className={styles.historicoVazio}>Suas conversas aparecem aqui.</p>
      ) : GRUPOS.map((g) => {
        const doGrupo = conversas.filter((c) => c.grupo === g);
        if (!doGrupo.length) return null;
        return (
          <section key={g} className={styles.grupo} aria-label={g}>
            <h3 className={styles.grupoTitulo}>{g}</h3>
            <ul className={styles.itens}>
              {doGrupo.map((c) => (
                <li key={c.id}>
                  <button type="button" className={styles.item} aria-current={c.id === ativaId ? 'true' : undefined} onClick={() => onAbrir(c)}>
                    <span className={styles.itemTitulo}>{c.titulo}</span>
                    <span className={styles.itemHora}>{c.hora}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const NOVA: Conversa = { id: 'nova', titulo: 'Nova conversa', grupo: 'Hoje', hora: hora(), msgs: [] };

export function Assistente({ ctx, estado = 'vazio' }: { ctx: RotaCtx; estado?: EstadoAssistente }) {
  const celular = useCompacto();
  // Quem tem MEI usa o assistente do MEI; só empregador, o do empregador doméstico
  const tipo: 'mei' | 'empregador' = ctx.perfis.includes('mei') ? 'mei' : 'empregador';
  const [conversas, setConversas] = useState<Conversa[]>(guardadas[tipo]);
  const [atual, setAtual] = useState<Conversa>(
    estado === 'conversa' || estado === 'digitando' || estado === 'erro' || (estado === 'animado' && prefersReducedMotion()) ? guardadas[tipo][0]
      : estado === 'fora' ? { id: 'fora', titulo: 'Pergunta fora do assunto', grupo: 'Hoje', hora: '10:05', msgs: FORA }
        : NOVA,
  );
  const [painel, setPainel] = useState(estado === 'historico');
  const [digitando, setDigitando] = useState(estado === 'digitando');
  const [erro, setErro] = useState(estado === 'erro');
  const [texto, setTexto] = useState(estado === 'vazio' ? fluxo.retorno?.pergunta ?? '' : '');
  const retorno = fluxo.retorno;
  const [ultima, setUltima] = useState(estado === 'erro' ? 'Como emito uma nota fiscal de serviço?' : '');
  const fim = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();
  const msgs = atual.msgs;
  // O atalho de volta só vale nesta visita à assistente.
  useEffect(() => () => { window.clearTimeout(timer.current); fluxo.retorno = null; }, []);
  useEffect(() => {
    if (!msgs.length) return;
    // Na demonstração do site, rola só a própria página da tela (scrollIntoView poderia mover a página de fora)
    if (estado === 'animado') window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    else fim.current?.scrollIntoView?.({ block: 'end' });
  }, [msgs, digitando, erro, estado]);

  const guardar = (c: Conversa) => {
    const nova = [c, ...conversas.filter((x) => x.id !== c.id)];
    guardadas[tipo] = nova; setConversas(nova);
  };
  const abrir = (c: Conversa) => {
    window.clearTimeout(timer.current);
    setAtual(c); setDigitando(false); setErro(false); setTexto(''); setPainel(false);
  };
  const nova = () => abrir({ ...NOVA, id: 'nova-' + Date.now(), hora: hora() });

  const enviar = (pergunta: string, jaNaLista = false) => {
    const p = pergunta.trim();
    if (!p || digitando) return;
    setErro(false); setUltima(p); setTexto('');
    const base: Conversa = atual.id.startsWith('nova') || atual.id === 'fora'
      ? { id: 'c' + Date.now(), titulo: p.length > 40 ? p.slice(0, 40).trimEnd() + '…' : p, grupo: 'Hoje', hora: hora(), msgs: atual.id === 'fora' ? atual.msgs : [] }
      : atual;
    const comPergunta = jaNaLista ? base : { ...base, msgs: [...base.msgs, { id: Date.now(), de: 'eu' as const, texto: p, hora: hora() }] };
    setAtual(comPergunta); guardar(comPergunta);
    setDigitando(true);
    timer.current = window.setTimeout(() => {
      const r = responder(p, ctx.perfis);
      setDigitando(false);
      if (estado === 'animado' && !prefersReducedMotion()) {
        // Demonstração: a resposta vai aparecendo palavra por palavra
        const palavras = (r ?? RESPOSTA_FORA).split(' ');
        const id = Date.now() + 1;
        let n = 0;
        const passo = () => {
          n += 1;
          const parcial = { ...comPergunta, msgs: [...comPergunta.msgs, { id, de: 'ia' as const, texto: palavras.slice(0, n).join(' '), hora: hora(), fora: !r }] };
          setAtual(parcial); guardar(parcial);
          if (n < palavras.length) timer.current = window.setTimeout(passo, 85);
        };
        passo();
        return;
      }
      const final = { ...comPergunta, msgs: [...comPergunta.msgs, { id: Date.now() + 1, de: 'ia' as const, texto: r ?? RESPOSTA_FORA, hora: hora(), fora: !r }] };
      setAtual(final); guardar(final);
    }, 1400);
  };
  // Demonstração animada (usada no site): a pergunta é digitada no campo, enviada, respondida, e a conversa recomeça em loop
  const enviarRef = useRef(enviar); enviarRef.current = enviar;
  const novaRef = useRef(nova); novaRef.current = nova;
  useEffect(() => {
    if (estado !== 'animado' || prefersReducedMotion()) return undefined;
    let vivo = true;
    const timers: number[] = [];
    const esperar = (ms: number) => new Promise<void>((ok) => { timers.push(window.setTimeout(ok, ms)); });
    (async () => {
      while (vivo) {
        novaRef.current();
        await esperar(3000);
        for (const q of DEMO) {
          if (!vivo) return;
          // A pergunta é digitada aos poucos no campo
          for (let i = 1; i <= q.length && vivo; i += 1) { setTexto(q.slice(0, i)); await esperar(45); }
          await esperar(600);
          if (!vivo) return;
          enviarRef.current(q);
          await esperar(10500);
        }
        await esperar(1500);
      }
    })();
    return () => { vivo = false; timers.forEach(window.clearTimeout); };
  }, [estado]);
  const submit = (e: FormEvent) => { e.preventDefault(); enviar(texto); };
  const tecla = (e: KeyboardEvent<HTMLTextAreaElement>) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar(texto); } };

  const vazio = msgs.length === 0 && !digitando && estado !== 'carregando';
  const ultimaFora = msgs[msgs.length - 1]?.fora;
  // Desktop: botão com texto, colado à coluna da conversa. Celular: o PageHeader deixa só o ícone (o texto vira o nome acessível).
  const acoes = (
    <Button variant="secondary" iconLeft={<ClockCounterClockwise size={20} />} onClick={() => setPainel(true)}>Histórico</Button>
  );
  const lista = <ListaConversas conversas={conversas} ativaId={atual.id} onAbrir={abrir} onNova={nova} noPainel />;

  return (
    <>
      <div className={styles.topo}><PageHeader titulo="Assistente" acoes={acoes} compacto={celular} /></div>
      <div className={styles.corpo}>
                <div className={styles.tela}>
          {retorno && (
            <div className={styles.voltar}>
              <Button variant="ghost" size="sm" iconLeft={<ArrowLeft size={20} />} onClick={() => { fluxo.retorno = null; ctx.ir(retorno.rota); }}>{retorno.rotulo}</Button>
            </div>
          )}
          {estado === 'carregando' ? (
            <SkeletonGroup label="Carregando a conversa">
              <div className={styles.carregando}>
                <Skeleton variant="rect" width="60%" height={56} radius="md" />
                <Skeleton variant="rect" width="80%" height={96} radius="md" />
                <Skeleton variant="rect" width="50%" height={56} radius="md" />
              </div>
            </SkeletonGroup>
          ) : vazio ? (
            <div className={styles.vazio}>
              <div className={styles.saudacao}>
                <span className={styles.selo} aria-hidden="true"><Sparkle size={32} weight="fill" /></span>
                <h2 className={styles.ola}>Olá, {PERFIL.nome.split(' ')[0]}!</h2>
                <p className={styles.boasVindas}>Como posso ajudar hoje? Escolha uma dica ou escreva sua dúvida.</p>
              </div>
              <Sugestoes perfis={ctx.perfis} onEscolher={(p) => enviar(p)} />
            </div>
          ) : (
            <>
              <ol className={styles.lista} aria-label="Conversa com o Assistente">
                {msgs.map((m) => <Balao key={m.id} m={m} />)}
                {digitando && <Digitando />}
              </ol>
              {erro && (
                <Feedback
                  type="error" title="Não consegui responder agora" message="Sua pergunta não foi respondida. Confira sua conexão e tente de novo."
                  link={{ label: 'Tentar novamente', onClick: () => enviar(ultima, true) }}
                />
              )}
              {ultimaFora && !digitando && (
                <div className={styles.sugestoesFim}>
                  <h2 className={styles.secao}>Perguntas que posso responder</h2>
                  <Sugestoes perfis={ctx.perfis} onEscolher={(p) => enviar(p)} />
                </div>
              )}
              <div ref={fim} />
            </>
          )}

          <div className={styles.campo}>
            <form className={styles.composer} onSubmit={submit} noValidate>
              <textarea
                className={styles.escrever} aria-label="Sua pergunta" placeholder="Como posso ajudar?" rows={2} value={texto}
                onChange={(e) => setTexto(e.target.value)} onKeyDown={tecla} maxLength={500}
              />
              <div className={styles.composerBarra}>
                <Button type="submit" iconOnly aria-label="Enviar" iconLeft={<PaperPlaneTilt size={20} aria-hidden="true" />} disabled={!texto.trim() || digitando} />
              </div>
            </form>
          </div>
        </div>
      </div>
      <Drawer open={painel} onClose={() => setPainel(false)} title="Histórico de conversas" size="sm">
        {lista}
      </Drawer>
    </>
  );
}
