/**
 * Orçamentos (RF602, RF603): lista com filtros, tela de sucesso depois de salvar (link único) e detalhe com histórico.
 * Duplicar (RF605) abre um novo orçamento com o cliente e os serviços copiados (PROPOSTA: estava fora do MVP). Editar (PROPOSTA) só existe antes da aprovação.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check, MagnifyingGlass, WhatsappLogo, CheckCircle, Clock, DownloadSimple, FilePlus, FileText, Note, PaperPlaneTilt, PencilSimple, Plus, Prohibit, Copy, LinkSimple, Receipt, SealCheck,
} from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import {
  Badge, Button, Card, DatePicker, Dialog, Dropdown, EmptyState, Feedback, Input, Pagination, RadioButton, Skeleton, SkeletonGroup, Stack, Table, useToast,
} from '../../../../index';
import type { DateRange } from '../../../../index';
import { PageHeader, useAcaoTopo, useCompacto } from '../../Shell';
import type { RotaCtx } from '../tipos';
import {
  EMITENTE, Evento, HOJE, ORCAMENTOS, STATUS, StatusOrc, brl, data, fluxo, orcamentoPorId, orcamentoPorStatus, podeEditar, totalLinha, valorDe,
} from './mock';
import { codigosTributacao, codigosDosServicos, documentoExibido, nomeCliente, CLIENTES } from './mock';
import { OrcamentoPdf, baixarPdf } from './OrcamentoPdf';
import type { Orcamento } from './mock';
import { onlyDigits } from '../../../../index';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
import { CartaoRegistro, EsqueletoRegistros, FiltrosLista, LinhaTitulo, LinhaValor, ListaRegistros, Meta, MenuAcoes, Metas } from '../ListaCards';
import lista from '../ListaCards.module.css';
import styles from './Vendas.module.css';

/** Copia o link e avisa; se o navegador não deixar, orienta a copiar à mão. */
function useCopiar() {
  const toast = useToast();
  return (texto: string, aoCopiar?: () => void) => {
    const ok = () => { aoCopiar?.(); toast.show({ type: 'success', message: 'Link copiado.' }); };
    const falhou = () => toast.show({ type: 'warning', message: 'Não foi possível copiar. Selecione o link e copie manualmente.' });
    // Alternativa para ambientes em que a API de área de transferência é bloqueada (ex.: dentro de um iframe)
    const alternativa = () => {
      const t = document.createElement('textarea');
      t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      const certo = document.execCommand('copy');
      document.body.removeChild(t);
      return certo;
    };
    const tentar = () => { try { if (alternativa()) ok(); else falhou(); } catch { falhou(); } };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(texto).then(ok, tentar);
    else tentar();
  };
}

/* ── Emitir nota fiscal a partir do orçamento ─────────────────────────── */

/** O orçamento não guarda a data em que o serviço foi prestado: ela é pedida aqui, antes de emitir a nota. */
type AlvoNota = { id: string; numero: string; cliente: string };
function EmitirNotaDialog({ alvo, onClose, onEmitir }: { alvo: AlvoNota | null; onClose: () => void; onEmitir: (dataServico: string) => void }) {
  const [dt, setDt] = useState(HOJE);
  const [erro, setErro] = useState('');
  const [codigo, setCodigo] = useState('');
  const [erroCodigo, setErroCodigo] = useState('');
  const [retido, setRetido] = useState('nao');
  const sugeridos = alvo ? codigosDosServicos(orcamentoPorId(alvo.id).linhas.map((l) => l.servicoId)) : [];
  // O código vem do cadastro dos serviços do orçamento
  useEffect(() => {
    if (!alvo) return undefined;
    setDt(HOJE); setErro(''); setErroCodigo(''); setRetido('nao'); setCodigo(sugeridos[0] ?? '');
    return undefined;
  }, [alvo]); // eslint-disable-line react-hooks/exhaustive-deps
  const confirmar = () => {
    const semData = !dt; const semCodigo = !codigo;
    if (semData) setErro('Informe a data em que o serviço foi prestado.');
    if (semCodigo) setErroCodigo('Escolha o código de tributação.');
    if (semData || semCodigo) return;
    onEmitir(dt);
  };
  return (
    <Dialog
      open={!!alvo} onClose={onClose} title="Emitir nota fiscal"
      subtitle={alvo ? `Orçamento ${alvo.numero} · ${alvo.cliente}` : undefined}
      actions={(
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={confirmar}>Emitir nota</Button>
        </>
      )}
    >
      <Stack gap="md">
        <DatePicker label="Data do serviço" value={dt} max={HOJE} error={erro} helperText="Quando o serviço foi prestado. O cliente, os serviços e a descrição vêm do orçamento" onChange={(v) => { setDt(v); setErro(''); }} />
        <Dropdown
          label="Código de tributação" searchable searchPlaceholder="Buscar por nome ou código" placeholder="Escolha o código" options={codigosTributacao(codigo)} value={codigo} error={erroCodigo}
          helperText={codigo && sugeridos.includes(codigo) ? 'Vem do cadastro dos serviços' : undefined}
          onChange={(v) => { setCodigo(v); setErroCodigo(''); }}
        />
        {sugeridos.length > 1 && <Feedback type="warning" message="Os serviços deste orçamento têm códigos diferentes. A nota leva um código só: escolha o do serviço principal" />}
        <RadioButton
          name="retido-orc" label="O seu cliente retém o imposto (ISS) na fonte?" orientation="horizontal" value={retido}
          onChange={setRetido} options={[{ label: 'Não', value: 'nao' }, { label: 'Sim', value: 'sim' }]}
        />
      </Stack>
    </Dialog>
  );
}

/* ── Lista (RF602) ────────────────────────────────────────────────────── */

export type OrcamentosListaEstado = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'sem-resultados';

type LinhaOrc = { nf: boolean; link: string; id: string; numero: string; cliente: string; clienteId: string; emissao: string; validade: string; valor: string; status: StatusOrc; iso: string };
const POR_PAGINA = 5;
/** Os textos são os mesmos dos cartões e da coluna da lista. */
const OPCOES_NOTA = [{ label: 'Todas', value: 'todos' }, { label: 'Com emissão de nota', value: 'com' }, { label: 'Sem solicitação de nota', value: 'sem' }];

export function OrcamentosLista({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: OrcamentosListaEstado }) {
  const [status, setStatus] = useState(estado === 'sem-resultados' ? 'recusado' : 'todos');
  const [busca, setBusca] = useState(estado === 'sem-resultados' ? 'Studio Aurora' : '');
  const [nota, setNota] = useState('todos');
  const [dNota, setDNota] = useState('todos');
  const [emitir, setEmitir] = useState<AlvoNota | null>(null);
  const [periodo, setPeriodo] = useState<DateRange>({ start: '', end: '' });
  // Desktop: o painel de filtros usa valores provisórios até tocar em Aplicar
  const [dStatus, setDStatus] = useState(estado === 'sem-resultados' ? 'recusado' : 'todos');
  const [dPeriodo, setDPeriodo] = useState<DateRange>({ start: '', end: '' });
  const [pagina, setPagina] = useState(1);
  const [falhou, setFalhou] = useState(estado === 'erro');
  const toast = useToast();
  const pdf = usePdf();
  const copiar = useCopiar();
  const celular = useCompacto();

  const todas: LinhaOrc[] = useMemo(() => (estado === 'vazio' ? [] : ORCAMENTOS.filter((o) => o.status !== 'rascunho')).map((o) => ({
    id: o.id, numero: o.numero, nf: o.nf, link: o.link, cliente: o.cliente, clienteId: o.clienteId, emissao: data(o.emissao), validade: data(o.validade),
    valor: brl(valorDe(o)), status: o.status, iso: o.emissao,
  })), [estado]);

  /** Busca pelo nome do cliente (nome fantasia ou razão social) ou pelo CNPJ/CPF. */
  const combinaBusca = (l: LinhaOrc) => {
    const q = norm(busca); const d = onlyDigits(busca);
    if (!q) return true;
    const cli = CLIENTES.find((x) => x.id === l.clienteId);
    const texto = norm(`${l.cliente} ${cli?.nome ?? ''} ${cli?.fantasia ?? ''}`);
    return texto.includes(q) || (d.length > 0 && (cli?.documento ?? '').includes(d));
  };
  const filtradas = todas.filter((l) => (
    (status === 'todos' || l.status === status)
    && combinaBusca(l)
    && (nota === 'todos' || (nota === 'com' ? l.nf : !l.nf))
    && (!periodo.start || l.iso >= periodo.start) && (!periodo.end || l.iso <= periodo.end)
  ));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const ativos = (status !== 'todos' ? 1 : 0) + (busca.trim() ? 1 : 0) + (nota !== 'todos' ? 1 : 0) + (periodo.start ? 1 : 0);
  const limpar = () => { setStatus('todos'); setBusca(''); setNota('todos'); setDNota('todos'); setPeriodo({ start: '', end: '' }); setPagina(1); };
  const novo = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('orcamento-novo')}>Novo orçamento</Button>;
  const semCadastro = estado === 'vazio';
  const abrir = (l: LinhaOrc) => { fluxo.detalheId = l.id; ctx.ir('orcamento-detalhe'); };
  const duplicar = (id: string) => { fluxo.duplicarDe = id; ctx.ir('orcamento-novo'); };
  const editar = (l: LinhaOrc) => { fluxo.editarDe = l.id; ctx.ir('orcamento-novo'); };
  const pedirNota = (l: LinhaOrc) => setEmitir({ id: l.id, numero: l.numero, cliente: l.cliente });
  const emitirNota = () => {
    toast.show({ type: 'success', message: `Nota do orçamento ${emitir?.numero} enviada para emissão. Acompanhe em Notas fiscais.` });
    setEmitir(null); ctx.ir('notas');
  };
  const reset = (f: () => void) => { f(); setPagina(1); };
  const paginas = Math.ceil(filtradas.length / POR_PAGINA);

  const campoBusca = (
    <Input type="search" aria-label="Buscar por nome ou CNPJ do cliente" placeholder="Nome ou CNPJ" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => reset(() => setBusca(e.target.value))} />
  );

  return (
    <>
      <PageHeader titulo="Orçamentos" compacto acoes={semCadastro || falhou ? undefined : novo} />
      <EmitirNotaDialog alvo={emitir} onClose={() => setEmitir(null)} onEmitir={emitirNota} />
      {falhou ? (
        <div className={styles.coluna}>
          <Feedback type="error" title="Não foi possível carregar os orçamentos" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : estado === 'carregando' ? (
        <EsqueletoRegistros quantidade={POR_PAGINA} label="Carregando orçamentos" />
      ) : semCadastro ? (
        <EmptyState
          variant="no-records" icon={<FileText size={40} />} title="Nenhum orçamento criado"
          description="Crie o primeiro orçamento: escolha o cliente, os serviços e envie para ele aprovar." action={novo}
        />
      ) : (
        <>
          {celular && <FiltrosLista ativos={ativos - (busca.trim() ? 1 : 0)} onLimpar={limpar} busca={campoBusca} contagem={`${filtradas.length} ${filtradas.length === 1 ? 'orçamento' : 'orçamentos'}`}>
            <Dropdown
              label="Status" value={status} onChange={(v) => reset(() => setStatus(v))}
              options={[{ label: 'Todos os status', value: 'todos' }, ...Object.entries(STATUS).filter(([value]) => value !== 'rascunho').map(([value, s]) => ({ value, label: s.label }))]}
            />
            <Dropdown label="Nota fiscal" value={nota} onChange={(v) => reset(() => setNota(v))} options={OPCOES_NOTA} />
            <DatePicker label="Período de emissão" mode="range" value={periodo} onChange={(v) => reset(() => setPeriodo(v))} />
          </FiltrosLista>}

          {!celular && (
            <Table
              caption="Orçamentos"
              columns={[
                { key: 'numero', label: 'Nº', type: 'link', width: '6rem', onLinkClick: (r) => abrir(r), getHref: (r) => `#orcamento-${r.numero}` },
                { key: 'cliente', label: 'Cliente', card: 'title' },
                { key: 'emissao', label: 'Emissão' },
                { key: 'validade', label: 'Validade' },
                { key: 'valor', label: 'Valor', align: 'right' },
                { key: 'status', label: 'Situação', type: 'badge', statusMap: STATUS },
                { key: 'nfTexto', label: 'Nota fiscal' },
                {
                  key: 'id', label: 'Ações', type: 'actions', actionsMenu: true,
                  actionItems: [
                    { icon: <PencilSimple size={18} />, label: 'Editar', hidden: (r: LinhaOrc) => !podeEditar(r.status), onClick: (r: LinhaOrc) => editar(r) },
                    { icon: <DownloadSimple size={18} />, label: 'Baixar PDF', onClick: (r: LinhaOrc) => pdf(orcamentoPorId(r.id)) },
                    { icon: <Copy size={18} />, label: 'Duplicar', onClick: (r: LinhaOrc) => duplicar(r.id) },
                    { icon: <LinkSimple size={18} />, label: 'Copiar link', onClick: (r: LinhaOrc) => (r.link ? copiar(r.link) : toast.show({ type: 'info', message: 'O link existe depois que o orçamento é enviado.' })) },
                    { icon: <Receipt size={18} />, label: 'Emitir nota fiscal', onClick: (r: LinhaOrc) => (r.status === 'aprovado' ? pedirNota(r) : toast.show({ type: 'info', message: 'Disponível para orçamentos aprovados.' })) },
                  ],
                },
              ]}
              rows={visiveis.map((l) => ({ ...l, nfTexto: l.nf ? 'Com emissão de nota' : 'Sem solicitação de nota' }))}
              emptyVariant="no-results"
              search={campoBusca}
              onClearFilters={() => { limpar(); setDStatus('todos'); setDNota('todos'); setDPeriodo({ start: '', end: '' }); }}
              onApplyFilters={() => reset(() => { setStatus(dStatus); setNota(dNota); setPeriodo(dPeriodo); })}
              onCancelFilters={() => { setDStatus(status); setDNota(nota); setDPeriodo(periodo); }}
              activeFilters={ativos - (busca.trim() ? 1 : 0)}
              pagination={{ page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina }}
              filters={[
                { id: 'status', label: 'Status', control: (p) => (
                  <Dropdown {...p} value={dStatus} onChange={setDStatus}
                    options={[{ label: 'Todos os status', value: 'todos' }, ...Object.entries(STATUS).filter(([value]) => value !== 'rascunho').map(([value, s]) => ({ value, label: s.label }))]} />
                ) },
                { id: 'nota', label: 'Nota fiscal', control: (p) => <Dropdown {...p} value={dNota} onChange={setDNota} options={OPCOES_NOTA} /> },
                { id: 'periodo', label: 'Período de emissão', control: (p) => <DatePicker {...p} mode="range" value={dPeriodo} onChange={setDPeriodo} /> },
              ]}
            />
          )}
          {!celular ? null : visiveis.length === 0 ? (
            <EmptyState variant="no-results" onClearFilters={limpar} />
          ) : (
            <ListaRegistros label="Orçamentos">
              {visiveis.map((l) => {
                const s = STATUS[l.status];
                return (
                  <CartaoRegistro
                    key={l.id} href={`#orcamento-${l.numero}`} onAbrir={() => abrir(l)}
                    menu={(
                      <MenuAcoes
                        rotulo={`Ações do orçamento ${l.numero}`}
                        acoes={[
                          ...(podeEditar(l.status) ? [{ rotulo: 'Editar', icone: <PencilSimple size={20} />, onClick: () => editar(l) }] : []),
                          { rotulo: 'Baixar PDF', icone: <DownloadSimple size={20} />, onClick: () => pdf(orcamentoPorId(l.id)) },
                          { rotulo: 'Duplicar', icone: <Copy size={20} />, onClick: () => duplicar(l.id) },
                          { rotulo: 'Copiar link', icone: <LinkSimple size={20} />, desabilitada: !l.link, motivo: 'O link existe depois que o orçamento é enviado.', onClick: () => copiar(l.link) },
                          { rotulo: 'Emitir nota fiscal', icone: <Receipt size={20} />, desabilitada: l.status !== 'aprovado', motivo: 'Disponível para orçamentos aprovados.', onClick: () => pedirNota(l) },
                        ]}
                      />
                    )}
                  >
                    <LinhaTitulo titulo={l.cliente} direita={<span className={lista.apoio}>{`Nº ${l.numero}`}</span>} />
                    <span className={lista.grupo}>
                      <LinhaValor valor={l.valor} />
                      <span><Badge status={s.status}>{s.label}</Badge></span>
                    </span>
                    <Metas>
                      <Meta rotulo="Emissão" valor={l.emissao} />
                      <Meta rotulo="Validade" valor={l.validade} />
                    </Metas>
                    <span className={lista.nota}>
                      {l.nf ? <SealCheck size={16} aria-hidden="true" /> : <Prohibit size={16} aria-hidden="true" />}
                      {l.nf ? 'Com emissão de nota' : 'Sem solicitação de nota'}
                    </span>
                  </CartaoRegistro>
                );
              })}
            </ListaRegistros>
          )}

          {celular && paginas > 1 && (
            <div className={lista.paginacao}>
              <Pagination page={pagina} pageCount={paginas} onPageChange={setPagina} />
            </div>
          )}
        </>
      )}
    </>
  );
}

/* ── Sucesso depois de salvar ─────────────────────────────────────────── */

/** Baixa o PDF (impressão do navegador → “Salvar como PDF”) e avisa o que fazer ou se a janela foi bloqueada. */
function usePdf() {
  const toast = useToast();
  return (o: Orcamento) => (baixarPdf(o)
    ? toast.show({ type: 'info', message: 'Na janela de impressão, escolha “Salvar como PDF”.' })
    : toast.show({ type: 'error', message: 'O navegador bloqueou a janela do PDF. Permita pop-ups e tente de novo.' }));
}

/** Como o orçamento acabou de ser salvo: o detalhe mostra a confirmação (toast) ao abrir. */
export type AvisoDetalhe = 'enviado' | 'aprovado-direto' | 'email-falhou' | 'editado';

/** Campo com o link e botão de copiar (usado no sucesso e no detalhe). */
function LinkDoOrcamento({ link }: { link: string }) {
  const copiar = useCopiar();
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const aoClicar = () => copiar(link, () => {
    setCopiado(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopiado(false), 2000);
  });
  return (
    <div className={styles.linkLinha}>
      <div className={styles.linkCampo}><Input aria-label="Link do orçamento" readOnly value={link} onFocus={(e) => e.currentTarget.select()} /></div>
      <Button
        variant={copiado ? 'primary' : 'secondary'} onClick={aoClicar} iconOnly aria-label={copiado ? 'Link copiado' : 'Copiar link'}
        iconLeft={<span key={String(copiado)} className={styles.copiarIcone}>{copiado ? <Check size={20} weight="bold" /> : <Copy size={20} />}</span>}
      />
      <span className={styles.srOnly} role="status">{copiado ? 'Link copiado.' : ''}</span>
    </div>
  );
}

/* ── Detalhe (RF603) ──────────────────────────────────────────────────── */

export type OrcamentoDetalheEstado = 'padrao' | 'carregando' | 'erro';

const ICONE_EVENTO: Record<Evento['status'], ReactNode> = {
  criado: <FilePlus size={18} />, enviado: <PaperPlaneTilt size={18} />, rascunho: <Note size={18} />,
  aguardando: <Clock size={18} />, aprovado: <CheckCircle size={18} weight="fill" />, recusado: <Prohibit size={18} />, expirado: <Clock size={18} />,
};

type LinhaServ = { id: string; descricao: string; qtd: string; valor: string; total: string };

export function OrcamentoDetalhe({ ctx, estado = 'padrao', status, aviso }: { ctx: RotaCtx; estado?: OrcamentoDetalheEstado; /** Mostra um orçamento de exemplo com este status. */ status?: StatusOrc; /** Acabou de ser salvo: mostra a confirmação (nas stories; no fluxo vem de `fluxo.aviso`). */ aviso?: AvisoDetalhe }) {
  const toast = useToast();
  const pdf = usePdf();
  const copiarLink = useCopiar();
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [emitir, setEmitir] = useState<AlvoNota | null>(null);
  const [verPdf, setVerPdf] = useState(false);
  const { celular, definirAcao } = useAcaoTopo();
  const o = status ? orcamentoPorStatus(status) : orcamentoPorId(fluxo.detalheId);
  const cliente = CLIENTES.find((x) => x.id === o.clienteId);
  const avisoAtual = useRef<AvisoDetalhe | undefined>(aviso ?? fluxo.aviso);

  // Confirmação de quem acabou de salvar: aparece no detalhe, sem tela própria
  useEffect(() => {
    const a = avisoAtual.current; fluxo.aviso = undefined;
    if (a === 'editado') toast.show({ type: 'success', message: 'Orçamento atualizado. O link já enviado mostra a versão nova.' });
    if (a === 'enviado') toast.show({ type: 'success', message: `Orçamento enviado. Mandamos o link de aprovação para ${o.email || 'o cliente'}.` });
    if (a === 'aprovado-direto') toast.show({ type: 'success', message: o.nf ? 'Orçamento salvo como aprovado. A nota fiscal será emitida automaticamente.' : 'Orçamento salvo como aprovado. A venda entrou no seu faturamento, sem nota fiscal.' });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const menuAcoes = (
    <MenuAcoes
      rotulo={`Ações do orçamento ${o.numero}`}
      acoes={[
        ...(podeEditar(o.status) ? [{ rotulo: 'Editar', icone: <PencilSimple size={20} />, onClick: () => { fluxo.editarDe = o.id; ctx.ir('orcamento-novo'); } }] : []),
        { rotulo: 'Baixar PDF', icone: <DownloadSimple size={20} />, onClick: () => setVerPdf(true) },
        { rotulo: 'Duplicar', icone: <Copy size={20} />, onClick: () => { fluxo.duplicarDe = o.id; ctx.ir('orcamento-novo'); } },
        { rotulo: 'Copiar link', icone: <LinkSimple size={20} />, desabilitada: !o.link, motivo: 'O link existe depois que o orçamento é enviado.', onClick: () => copiarLink(o.link) },
        { rotulo: 'Emitir nota fiscal', icone: <Receipt size={20} />, desabilitada: o.status !== 'aprovado', motivo: 'Disponível para orçamentos aprovados.', onClick: () => setEmitir({ id: o.id, numero: o.numero, cliente: cliente ? nomeCliente(cliente) : o.cliente }) },
      ]}
    />
  );
  // Celular: os três pontos ficam na barra do topo, no lugar do sino
  useEffect(() => {
    if (!celular || estado !== 'padrao' || falhou) return undefined;
    definirAcao(menuAcoes);
    return () => definirAcao(null);
  }, [celular, estado, falhou, o.id, o.status, o.link]); // eslint-disable-line react-hooks/exhaustive-deps

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Orçamento" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando o orçamento">
            <Stack gap="md"><Skeleton variant="rect" height={48} /><Skeleton variant="rect" height={240} radius="md" /><Skeleton variant="rect" height={160} radius="md" /></Stack>
          </SkeletonGroup>
        </div>
      </>
    );
  }
  if (falhou) {
    return (
      <>
        <PageHeader titulo="Orçamento" />
        <div className={styles.coluna}>
          <Feedback type="error" title="Não foi possível abrir o orçamento" message="Verifique sua conexão e tente de novo." />
          <div className={styles.acoes}>
            <Button variant="ghost" onClick={() => ctx.ir('orcamentos')}>Voltar para orçamentos</Button>
            <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
          </div>
        </div>
      </>
    );
  }

  const linhas: LinhaServ[] = o.linhas.map((l, i) => ({ id: String(i), descricao: l.nome, qtd: String(l.qtd), valor: brl(l.valor), total: brl(totalLinha(l)) }));
  const s = STATUS[o.status];

  return (
    <>
      <PageHeader titulo={`Orçamento ${o.numero}`} acoes={celular ? undefined : menuAcoes} />
      <Dialog
        open={verPdf} onClose={() => setVerPdf(false)} size="lg" sheet
        title={`PDF do orçamento ${o.numero}`} subtitle="É este arquivo que o cliente recebe"
        actions={(
          <>
            <Button iconLeft={<DownloadSimple size={20} />} onClick={() => {
              pdf(o);
            }}>Baixar PDF</Button>
          </>
        )}
      >
        <OrcamentoPdf o={o} />
      </Dialog>
      <EmitirNotaDialog alvo={emitir} onClose={() => setEmitir(null)} onEmitir={() => { toast.show({ type: 'success', message: `Nota do orçamento ${emitir?.numero} enviada para emissão. Acompanhe em Notas fiscais.` }); setEmitir(null); ctx.ir('notas'); }} />
      <div className={`${styles.coluna} ${styles.larga}`}>
        {avisoAtual.current === 'email-falhou' && <Feedback type="warning" title="Orçamento salvo, mas o e-mail não foi enviado" message="Copie o link abaixo e envie você mesmo ao cliente. O orçamento continua aguardando aprovação." />}

        <Card padding="lg">
          <Stack gap="md">
            <div className={styles.cabecalhoStatus}>
              <h2 className={styles.secao}>Dados do orçamento</h2>
              <Badge status={s.status} dot>{s.label}</Badge>
            </div>
            <dl className={styles.dados}>
              <div><dt>Cliente</dt><dd>{o.cliente}</dd></div>
              <div><dt>{o.tipo === 'PJ' ? 'CNPJ' : 'CPF'}</dt><dd>{documentoExibido(o)}</dd></div>
              <div><dt>Emissão</dt><dd>{data(o.emissao)}</dd></div>
              <div><dt>Validade</dt><dd>{data(o.validade)}</dd></div>
              <div><dt>E-mail de envio</dt><dd>{o.email || 'Não informado'}</dd></div>
              <div><dt>WhatsApp</dt><dd>{o.whatsapp ? o.whatsapp.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3') : 'Não informado'}</dd></div>
              <div><dt>Enviado para aprovação</dt><dd>{o.enviar ? 'Sim' : 'Não'}</dd></div>
              <div><dt>Integrar com nota fiscal</dt><dd>{o.nf ? 'Sim' : 'Não'}</dd></div>
            </dl>
          </Stack>
        </Card>

        <div data-cartoes="">
          <Card title="Serviços" padding="lg" compactHeader>
            <ul className={styles.itens} aria-label="Serviços do orçamento">
              {linhas.map((l) => (
                <li key={l.id} className={styles.item}>
                  <div className={styles.itemTextos}>
                    <span className={styles.itemNome}>{l.descricao}</span>
                    <span className={styles.itemDetalhe}>{l.qtd} × {l.valor}</span>
                  </div>
                  <span className={styles.itemTotal}>{l.total}</span>
                </li>
              ))}
            </ul>
            <div className={styles.total}>
              <span className={styles.totalRotulo}>Total do orçamento</span>
              <span className={styles.totalValor}>{brl(valorDe(o))}</span>
            </div>
          </Card>
        </div>

        {o.link && o.status === 'aguardando' && (
          <Card title="Link do orçamento" subtitle="Este link é só deste orçamento. Quem abrir pode aprovar ou recusar" compactHeader>
            <Stack gap="lg">
              <LinkDoOrcamento link={o.link} />
              <div className={styles.whats}>
                <h3 className={styles.whatsTitulo}>Compartilhar pelo WhatsApp</h3>
                <p className={styles.whatsApoio}>{o.whatsapp ? 'Abre a conversa com o cliente já com o link na mensagem. Você confere e envia por lá' : 'Abre o WhatsApp já com o link na mensagem. Você escolhe a conversa e envia por lá'}</p>
                <div className={styles.whatsAcao}>
                  <Button
                    variant="secondary" iconLeft={<WhatsappLogo size={20} />}
                    onClick={() => {
                      const texto = encodeURIComponent(`Olá! Segue o orçamento ${o.numero} de ${EMITENTE.nome}. Para aprovar ou recusar, acesse: ${o.link}`);
                      const num = o.whatsapp ? `55${o.whatsapp.replace(/\D/g, '')}` : '';
                      window.open(`https://wa.me/${num}?text=${texto}`, '_blank', 'noopener');
                    }}
                  >
                    Enviar pelo WhatsApp
                  </Button>
                </div>
              </div>
            </Stack>
          </Card>
        )}

        <Card padding="lg">
          <Stack gap="md">
            <h2 className={styles.secao}>Histórico de status</h2>
            <ol className={styles.historico}>
              {[...o.historico].reverse().map((e, i) => (
                <li key={i} className={styles.evento}>
                  <span className={styles.eventoIcone} aria-hidden="true">{ICONE_EVENTO[e.status]}</span>
                  <div>
                    <p className={styles.eventoTitulo}>{e.titulo}</p>
                    <p className={styles.eventoMeta}>{e.quando}</p>
                    {e.detalhe && <p className={styles.eventoDetalhe}>{e.detalhe}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </Stack>
        </Card>
      </div>
    </>
  );
}
