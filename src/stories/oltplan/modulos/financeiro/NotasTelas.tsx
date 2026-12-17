/**
 * Notas fiscais (NFS-e): lista com busca e filtros, e detalhe com baixar, compartilhar e cancelar.
 */
import { useEffect, useState } from 'react';
import { CheckCircle, Eye, FileCode, FilePdf, WarningCircle, MagnifyingGlass, PencilSimple, Plus, Prohibit, ShareNetwork, XCircle } from '@phosphor-icons/react';
import {
  Badge, Button, Card, DatePicker, Dialog, Dropdown, EmptyState, Feedback, Input, SkeletonGroup, Skeleton, Stack, Table, useToast,
} from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { NOTAS, Nota, OPCOES_SITUACAO, STATUS_NOTA, dataBR, selecao } from './dados';
import { CartaoRegistro, EsqueletoRegistros, FiltrosLista, LinhaTitulo, LinhaValor, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';
import lista from '../ListaCards.module.css';
import styles from './Financeiro.module.css';

export type EstadoNotas = 'padrao' | 'vazio' | 'carregando' | 'sem-resultado' | 'erro';

export function Notas({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoNotas }) {
  const { show } = useToast();
  const celular = useCompacto();
  const [busca, setBusca] = useState(estado === 'sem-resultado' ? 'zzz' : '');
  const [status, setStatus] = useState('todas');
  const [periodo, setPeriodo] = useState<{ start: string; end: string }>({ start: '', end: '' });
  const [tentando, setTentando] = useState(false);
  const [alvo, setAlvo] = useState<Nota | null>(null);
  const [cancelando, setCancelando] = useState(false);
  const [recusada, setRecusada] = useState<string | null>(null);
  const [, setVersao] = useState(0);
  const ver = (id: string) => { selecao.notaId = id; ctx.ir('nota-detalhe'); };
  const confirmarCancelar = () => {
    if (!alvo) return;
    setCancelando(true);
    window.setTimeout(() => {
      setCancelando(false);
      if (alvo.status !== 'autorizada' || alvo.cancelavelPelaApi) {
        const n = NOTAS.find((x) => x.id === alvo.id);
        if (n) n.status = 'cancelada';
        show({ type: 'success', message: alvo.numero === '—' ? 'Nota cancelada.' : `Nota ${alvo.numero} cancelada.` });
        setVersao((v) => v + 1);
      } else {
        setRecusada(alvo.numero);
      }
      setAlvo(null);
    }, 1400);
  };

  const q = busca.trim().toLowerCase();
  const linhas = (estado === 'vazio' ? [] : [...NOTAS].sort((a, b) => Number(b.status === 'rejeitada') - Number(a.status === 'rejeitada') || b.data.localeCompare(a.data)))
    .filter((n) => !q || [n.tomador, n.numero, n.servico].some((t) => t.toLowerCase().includes(q)))
    .filter((n) => status === 'todas' || n.status === status)
    .filter((n) => (!periodo.start || n.data >= periodo.start) && (!periodo.end || n.data <= periodo.end))
    .map((n) => ({ ...n, valorTexto: brl(n.valor), dataTexto: dataBR(n.data) }));
  const filtros = (status !== 'todas' ? 1 : 0) + (periodo.start ? 1 : 0);
  const limpar = () => { setBusca(''); setStatus('todas'); setPeriodo({ start: '', end: '' }); };
  const baixar = (tipo: string) => (x: { numero: string }) => show({ type: 'success', message: `${tipo} da nota ${x.numero} baixado.` });
  const corrigir = (n: Nota) => { selecao.corrigirId = n.id; ctx.ir('nota-nova'); };
  const nova = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('nota-nova')}>Nova nota</Button>;

  return (
    <>
      <PageHeader titulo="Notas fiscais" compacto acoes={estado === 'vazio' ? undefined : nova} />
      {recusada && (
        <Feedback
          type="warning" title="O município não permite cancelar por aqui" dismissible onDismiss={() => setRecusada(null)}
          message={`A prefeitura da nota ${recusada} não aceita cancelamento pelo OltPlan. Para cancelar, procure o atendimento ou o site da prefeitura.`}
        />
      )}
      {estado === 'erro' && celular ? (
        <EmptyState
          variant="no-records" icon={<WarningCircle size={40} />} title="Não conseguimos carregar as notas"
          description="Verifique sua conexão e tente de novo. Suas notas continuam guardadas."
          action={<Button variant="secondary" loading={tentando} onClick={() => { setTentando(true); window.setTimeout(() => setTentando(false), 1200); }}>Tentar de novo</Button>}
        />
      ) : (
        !celular ? (
          <Table
            caption="Notas fiscais emitidas"
            loading={estado === 'carregando'}
            columns={[
              { key: 'numero', label: 'Nº', type: 'link', width: '6rem', onLinkClick: (n) => ver(n.id), getHref: () => '#nota-detalhe' },
              { key: 'tomador', label: 'Cliente', card: 'title' },
              { key: 'servico', label: 'Serviço', card: 'hidden' },
              { key: 'dataTexto', label: 'Data' },
              { key: 'valorTexto', label: 'Valor', align: 'right' },
              { key: 'status', label: 'Situação', type: 'badge', statusMap: STATUS_NOTA },
              {
                key: 'id', label: 'Ações', type: 'actions', actionsMenu: true,
                actionItems: [
                  { icon: <Eye size={18} />, label: 'Ver nota', onClick: (n) => ver(n.id) },
                  { icon: <PencilSimple size={18} />, label: 'Corrigir nota', hidden: (n) => n.status !== 'rejeitada', onClick: corrigir },
                  { icon: <FilePdf size={18} />, label: 'Baixar PDF', hidden: (n) => !temArquivos(n.status, n.numero), onClick: baixar('PDF') },
                  { icon: <FileCode size={18} />, label: 'Baixar XML', hidden: (n) => !temArquivos(n.status, n.numero), onClick: baixar('XML') },
                  { icon: <XCircle size={18} />, label: 'Cancelar nota', danger: true, hidden: (n) => !podeCancelar(n.status), onClick: (n) => setAlvo(n) },
                ],
              },
            ]}
            rows={estado === 'erro' ? [] : linhas}
            emptyVariant={estado === 'vazio' || estado === 'erro' ? 'no-records' : 'no-results'}
            empty={estado === 'vazio' ? {
              icon: <FilePdf size={40} />, title: 'Nenhuma nota emitida ainda',
              description: 'Quando você emitir a primeira nota, ela aparece aqui com PDF e XML para baixar.',
              action: nova,
            } : estado === 'erro' ? {
              icon: <WarningCircle size={40} />, title: 'Não conseguimos carregar as notas',
              description: 'Verifique sua conexão e tente de novo. Suas notas continuam guardadas.',
              action: <Button variant="secondary" loading={tentando} onClick={() => { setTentando(true); window.setTimeout(() => setTentando(false), 1200); }}>Tentar de novo</Button>,
            } : undefined}
            onClearFilters={limpar}
            activeFilters={filtros}
            search={(
              <Input
                type="search" aria-label="Buscar por cliente, número ou serviço" placeholder="Buscar nota"
                iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => setBusca(e.target.value)}
              />
            )}
            filters={[
              {
                id: 'status', label: 'Situação',
                control: (p) => (
                  <Dropdown
                    {...p} value={status} onChange={setStatus}
                    options={OPCOES_SITUACAO}
                  />
                ),
              },
              { id: 'periodo', label: 'Período', control: (p) => <DatePicker {...p} mode="range" value={periodo} onChange={setPeriodo} /> },
            ]}
          />
        ) : estado === 'carregando' ? (
          <EsqueletoRegistros quantidade={5} label="Carregando notas fiscais" />
        ) : estado === 'vazio' ? (
          <EmptyState
            variant="no-records" icon={<FilePdf size={40} />} title="Nenhuma nota emitida ainda"
            description="Quando você emitir a primeira nota, ela aparece aqui com PDF e XML para baixar." action={nova}
          />
        ) : (
          <>
            <FiltrosLista
              ativos={filtros} onLimpar={limpar}
              busca={(
                <Input
                  type="search" aria-label="Buscar por cliente, número ou serviço" placeholder="Buscar nota"
                  iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => setBusca(e.target.value)}
                />
              )}
            >
              <Dropdown
                label="Situação" value={status} onChange={setStatus}
                options={OPCOES_SITUACAO}
              />
              <DatePicker label="Período" mode="range" value={periodo} onChange={setPeriodo} />
            </FiltrosLista>
            {linhas.length === 0 ? (
              <EmptyState variant="no-results" onClearFilters={limpar} />
            ) : (
              <ListaRegistros label="Notas fiscais emitidas">
                {linhas.map((l) => {
                  const s = STATUS_NOTA[l.status];
                  return (
                    <CartaoRegistro
                      key={l.id} href="#nota-detalhe" onAbrir={() => ver(l.id)}
                      menu={(
                        <MenuAcoes rotulo={`Ações: nota ${l.numero}`} acoes={[
                          { rotulo: 'Ver nota', icone: <Eye size={20} />, onClick: () => ver(l.id) },
                          ...(l.status === 'rejeitada' ? [{ rotulo: 'Corrigir nota', icone: <PencilSimple size={20} />, onClick: () => corrigir(l) }] : []),
                          ...(temArquivos(l.status, l.numero) ? [
                            { rotulo: 'Baixar PDF', icone: <FilePdf size={20} />, onClick: () => baixar('PDF')(l) },
                            { rotulo: 'Baixar XML', icone: <FileCode size={20} />, onClick: () => baixar('XML')(l) },
                          ] : []),
                          ...(podeCancelar(l.status) ? [{ rotulo: 'Cancelar nota', icone: <XCircle size={20} />, onClick: () => setAlvo(l) }] : []),
                        ]} />
                      )}
                    >
                      <LinhaTitulo titulo={l.tomador} direita={<span className={lista.apoio}>{`Nº ${l.numero}`}</span>} />
                      <span className={lista.grupo}>
                        <LinhaValor valor={l.valorTexto} />
                        <span><Badge status={s.status}>{s.label}</Badge></span>
                      </span>
                      <Metas><Meta rotulo="Emissão" valor={l.dataTexto} /></Metas>
                    </CartaoRegistro>
                  );
                })}
              </ListaRegistros>
            )}
          </>
        )
      )}
      <Dialog
        open={!!alvo} onClose={() => !cancelando && setAlvo(null)} sheet size="sm"
        title={alvo ? tituloCancelar(alvo) : 'Cancelar a nota?'}
        actions={(
          <>
            <Button variant="ghost" onClick={() => setAlvo(null)}>Manter nota</Button>
            <Button variant="destructive" loading={cancelando} onClick={confirmarCancelar}>Cancelar nota</Button>
          </>
        )}
      >
        <p className={styles.motivo}>{alvo ? textoCancelar(alvo.status) : ''}</p>
      </Dialog>
    </>
  );
}

/** PDF e XML existem só depois que a prefeitura autoriza (e continuam na nota cancelada). */
const temArquivos = (s: Nota['status'], numero: string) => (s === 'autorizada' || s === 'cancelada') && numero !== '—';

/** Cancelar vale para nota autorizada, em processamento e rejeitada (PROPOSTA), sempre com confirmação. */
const podeCancelar = (s: Nota['status']) => s === 'autorizada' || s === 'processando' || s === 'rejeitada';
const tituloCancelar = (n: Pick<Nota, 'numero'>) => (n.numero === '—' ? 'Cancelar esta nota?' : `Cancelar a nota nº ${n.numero}?`);
const textoCancelar = (s: Nota['status']) => (s === 'rejeitada'
  ? 'Esta nota não chegou a ser emitida, então nada é enviado à prefeitura. Ela fica como cancelada e você pode emitir outra quando quiser. Esta ação não pode ser desfeita.'
  : s === 'processando'
    ? 'Vamos pedir à prefeitura para interromper a emissão. Se ela for autorizada antes disso, a nota será cancelada normalmente. Esta ação não pode ser desfeita.'
    : TEXTO_CANCELAR);

const TEXTO_CANCELAR = 'O cancelamento é enviado à prefeitura e a nota deixa de valer. Esta ação não pode ser desfeita. Em alguns municípios o cancelamento só é aceito direto no site da prefeitura.';

/* ------------------------------------------------------------------ */

export type EstadoNotaDetalhe = 'padrao' | 'cancelada' | 'confirmar' | 'sem-api' | 'varios-servicos' | 'carregando' | 'processando' | 'rejeitada';

export function NotaDetalhe({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoNotaDetalhe }) {
  const { show } = useToast();
  const celular = useCompacto();
  const porId = (id: string) => NOTAS.find((n) => n.id === id) ?? NOTAS[0];
  const base: Nota = estado === 'cancelada' ? porId('n3') : estado === 'sem-api' ? porId('n4') : estado === 'varios-servicos' ? porId('n7')
    : estado === 'processando' ? porId('n9') : estado === 'rejeitada' ? porId('n8')
    : NOTAS.find((n) => n.id === selecao.notaId) ?? NOTAS[0];
  const [status, setStatus] = useState(base.status);
  const [dialogo, setDialogo] = useState(estado === 'confirmar');
  const [cancelando, setCancelando] = useState(false);
  const [recusada, setRecusada] = useState(estado === 'sem-api');

  useEffect(() => { setStatus(base.status); }, [base.status]);

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Nota fiscal" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando a nota"><Stack gap="md"><Skeleton variant="rect" height={240} /><Skeleton variant="rect" height={96} /></Stack></SkeletonGroup>
        </div>
      </>
    );
  }

  const cancelada = status === 'cancelada';
  const confirmarCancelamento = () => {
    setCancelando(true);
    window.setTimeout(() => {
      setCancelando(false);
      setDialogo(false);
      if (base.status !== 'autorizada' || base.cancelavelPelaApi) {
        setStatus('cancelada');
        show({ type: 'success', message: base.numero === '—' ? 'Nota cancelada.' : `Nota ${base.numero} cancelada.` });
      } else {
        setRecusada(true);
      }
    }, 1400);
  };
  const compartilhar = async () => {
    try {
      if (!navigator.share) throw new Error('indisponivel');
      await navigator.share({ title: `Nota fiscal ${base.numero}` });
    } catch {
      show({ type: 'info', message: 'Seu aparelho não abriu o compartilhamento. Baixe o PDF e envie pelo app que preferir.' });
    }
  };
  const baixar = (tipo: string) => show({ type: 'success', message: `${tipo} da nota ${base.numero} baixado.` });

  return (
    <>
      <PageHeader titulo={temArquivos(base.status, base.numero) ? `Nota nº ${base.numero}` : 'Nota fiscal'} apoio="Nota fiscal de serviço" tituloNaPagina />
      <div className={styles.coluna}>
        {status === 'processando' && <Feedback type="info" title="A prefeitura está processando esta nota" message="Assim que for autorizada, o número, o PDF e o XML aparecem aqui. Isso costuma levar alguns minutos" />}
        {status === 'rejeitada' && (
          <Feedback
            type="error" title="A prefeitura rejeitou esta nota"
            message={`${base.motivoRejeicao ? `Motivo informado pela prefeitura: ${base.motivoRejeicao} ` : ''}Corrija os dados e emita de novo. Nada foi cobrado nem enviado ao cliente`}
          />
        )}
        {cancelada && <Feedback type="info" title="Esta nota foi cancelada" message={base.numero === '—' ? 'Ela não chegou a ser emitida e não tem validade fiscal. Você pode emitir outra quando quiser.' : 'Ela não tem mais validade fiscal. O PDF e o XML continuam disponíveis para consulta.'} />}
        {recusada && !cancelada && (
          <Feedback
            type="warning" title="O município não permite cancelar por aqui"
            message="A prefeitura desta nota não aceita cancelamento pelo OltPlan. Para cancelar, procure o atendimento ou o site da prefeitura."
            dismissible onDismiss={() => setRecusada(false)}
          />
        )}

        <Card
          title="Dados da nota" padding="lg"
          actions={<Badge status={STATUS_NOTA[status].status} icon={status === 'autorizada' ? <CheckCircle size={14} weight="fill" /> : status === 'cancelada' || status === 'rejeitada' ? <Prohibit size={14} /> : undefined}>{STATUS_NOTA[status].label}</Badge>}
        >
          <dl className={styles.resumo}>
            <div><dt>Número</dt><dd>{temArquivos(status, base.numero) ? base.numero : status === 'cancelada' ? 'Não chegou a ser emitida' : 'Gerado na autorização'}</dd></div>
            <div><dt>Cliente</dt><dd>{base.tomador}</dd></div>
            <div><dt>Documento</dt><dd>{base.documento}</dd></div>
            {!base.servicos && <div><dt>Serviço</dt><dd>{base.servico}</dd></div>}
            <div><dt>Valor total</dt><dd>{brl(base.valor)}</dd></div>
            <div><dt>Data de emissão</dt><dd>{dataBR(base.data)}</dd></div>
            {temArquivos(status, base.numero) && <div><dt>Código de verificação</dt><dd>{base.codigoVerificacao}</dd></div>}
          </dl>
        </Card>

        {base.servicos && (
          <Card title="Serviços da nota" padding="lg" compactHeader>
            <ul className={styles.servicosNota}>
              {base.servicos.map((s) => (
                <li key={s.descricao}>
                  <span>{s.descricao}<small>{s.qtd} × {brl(s.valor)}</small></span>
                  <strong>{brl(s.qtd * s.valor)}</strong>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {temArquivos(status, base.numero) && <Card title="Arquivos da nota" subtitle="Guardados no OltPlan, prontos para baixar." padding="lg" compactHeader>
          <div className={styles.arquivos}>
            <button type="button" className={styles.arquivo} onClick={() => baixar('PDF')}>
              <FilePdf size={32} aria-hidden="true" /><span>Baixar PDF</span>
            </button>
            <button type="button" className={styles.arquivo} onClick={() => baixar('XML')}>
              <FileCode size={32} aria-hidden="true" /><span>Baixar XML</span>
            </button>
            <button type="button" className={styles.arquivo} onClick={compartilhar}>
              <ShareNetwork size={32} aria-hidden="true" /><span>Enviar PDF</span>
            </button>
          </div>
        </Card>}

        {(celular || podeCancelar(status)) && <div className={styles.acoes}>
          {celular && <Button variant="ghost" onClick={() => ctx.ir('notas')}>Voltar para as notas</Button>}
          {status === 'rejeitada' && <Button onClick={() => { selecao.corrigirId = base.id; ctx.ir('nota-nova'); }}>Corrigir nota</Button>}
          {podeCancelar(status) && <Button variant="destructive" onClick={() => setDialogo(true)}>Cancelar nota</Button>}
        </div>}
      </div>

      <Dialog
        open={dialogo} onClose={() => !cancelando && setDialogo(false)} sheet size="sm"
        title={tituloCancelar(base)}
        actions={(
          <>
            <Button variant="ghost" onClick={() => setDialogo(false)}>Manter nota</Button>
            <Button variant="destructive" loading={cancelando} onClick={confirmarCancelamento}>Cancelar nota</Button>
          </>
        )}
      >
        <p className={styles.motivo}>{textoCancelar(base.status)}</p>
      </Dialog>
    </>
  );
}
