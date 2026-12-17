/**
 * Catálogo de serviços (RF401–402): lista com busca e filtro de status, cadastro e edição.
 * O valor do catálogo é uma sugestão: no orçamento pode ser alterado linha a linha.
 */
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { MagnifyingGlass, PencilSimple, Plus, Wrench } from '@phosphor-icons/react';
import { Badge, Button, Card, Dialog, Dropdown, EmptyState, Feedback, Input, Pagination, Skeleton, SkeletonGroup, Stack, Table, Textarea, Toggle, useToast } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { iconeSituacao } from '../IconesSituacao';
import { CartaoRegistro, EsqueletoRegistros, FiltrosLista, LinhaTitulo, LinhaValor, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';
import lista from '../ListaCards.module.css';
import type { RotaCtx } from '../tipos';
import { CODIGO_SERVICO, SERVICOS, brl, data, fluxo, norm } from './mock';
import { opcoesCatalogo, servicoCatalogo } from '../catalogoServicos';
import styles from './Vendas.module.css';

/* ── Lista (RF402) ────────────────────────────────────────────────────── */

export type ServicosListaEstado = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'sem-resultados';

type LinhaServico = { id: string; nome: string; valor: string; status: 'ativo' | 'inativo'; atualizacao: string; busca: string };
const STATUS_SERVICO = {
  ativo: { label: 'Ativo', status: 'success' as const },
  inativo: { label: 'Inativo', status: 'neutral' as const },
};
const POR_PAGINA = 5;

export function ServicosLista({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: ServicosListaEstado }) {
  const celular = useCompacto();
  const [busca, setBusca] = useState(estado === 'sem-resultados' ? 'zzz' : '');
  const [status, setStatus] = useState('todos');
  const [pagina, setPagina] = useState(1);
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [alvo, setAlvo] = useState<LinhaServico | null>(null);
  const [versao, setVersao] = useState(0);
  const toast = useToast();

  const todas: LinhaServico[] = useMemo(() => (estado === 'vazio' ? [] : SERVICOS).map((s) => ({
    id: s.id, nome: s.nome, valor: brl(s.valor), status: s.ativo ? 'ativo' as const : 'inativo' as const,
    atualizacao: data(s.atualizacao), busca: norm(s.nome),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [estado, versao]);

  const filtradas = todas.filter((l) => (!busca || l.busca.includes(norm(busca))) && (status === 'todos' || l.status === status));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const limpar = () => { setBusca(''); setStatus('todos'); setPagina(1); };
  const novo = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('servico-novo')}>Novo serviço</Button>;
  const semCadastro = estado === 'vazio';
  const inativando = alvo?.status === 'ativo';
  const confirmar = () => {
    if (!alvo) return;
    const s = SERVICOS.find((x) => x.id === alvo.id);
    if (s) s.ativo = alvo.status === 'inativo';
    toast.show({ type: 'success', message: inativando ? 'Serviço inativado' : 'Serviço ativado' });
    setAlvo(null); setVersao((v) => v + 1); setPagina(1);
  };

  return (
    <>
      <PageHeader titulo="Serviços" compacto acoes={semCadastro || falhou ? undefined : novo} />
      {falhou ? (
        <div className={styles.coluna}>
          <Feedback type="error" title="Não foi possível carregar os serviços" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        celular ? (
          estado === 'carregando' ? <EsqueletoRegistros quantidade={POR_PAGINA} label="Carregando serviços" /> : semCadastro ? (
            <EmptyState variant="no-records" icon={<Wrench size={40} />} title="Nenhum serviço cadastrado" description="Cadastre os serviços que você oferece para escolher rápido na hora de fazer um orçamento." action={novo} />
          ) : (
            <>
              <FiltrosLista
                ativos={status !== 'todos' ? 1 : 0} onLimpar={limpar} contagem={`${filtradas.length} ${filtradas.length === 1 ? 'serviço' : 'serviços'}`}
                busca={<Input type="search" aria-label="Buscar serviço" placeholder="Buscar serviço" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} />}
              >
                <Dropdown label="Status" value={status} onChange={(v) => { setStatus(v); setPagina(1); }} options={[{ label: 'Todos os status', value: 'todos' }, { label: 'Ativo', value: 'ativo' }, { label: 'Inativo', value: 'inativo' }]} />
              </FiltrosLista>
              {visiveis.length === 0 ? <EmptyState variant="no-results" onClearFilters={limpar} /> : (
                <ListaRegistros label="Serviços">
                  {visiveis.map((l) => (
                    <CartaoRegistro
                      key={l.id} href={`#servico-${l.id}`} onAbrir={() => { fluxo.servicoId = l.id; ctx.ir('servico-editar'); }}
                      menu={(
                        <MenuAcoes rotulo={`Ações: ${l.nome}`} acoes={[
                          { rotulo: 'Editar serviço', icone: <PencilSimple size={20} />, onClick: () => { fluxo.servicoId = l.id; ctx.ir('servico-editar'); } },
                          { rotulo: l.status === 'ativo' ? 'Inativar serviço' : 'Ativar serviço', icone: iconeSituacao(l.status === 'ativo'), onClick: () => setAlvo(l) },
                        ]} />
                      )}
                    >
                      <LinhaTitulo titulo={l.nome} />
                      <span className={lista.grupo}>
                        <LinhaValor valor={l.valor} />
                        <span><Badge status={STATUS_SERVICO[l.status].status}>{STATUS_SERVICO[l.status].label}</Badge></span>
                      </span>
                      <Metas><Meta rotulo="Atualizado em" valor={l.atualizacao} /></Metas>
                    </CartaoRegistro>
                  ))}
                </ListaRegistros>
              )}
              {filtradas.length > POR_PAGINA && (
                <div className={lista.paginacao}>
                  <Pagination page={pagina} pageCount={Math.ceil(filtradas.length / POR_PAGINA)} onPageChange={setPagina} />
                </div>
              )}
            </>
          )
        ) : (
        <Table<LinhaServico>
          caption="Serviços"
          loading={estado === 'carregando'}
          loadingRows={POR_PAGINA}
          columns={[
            { key: 'nome', label: 'Serviço', card: 'title' },
            { key: 'valor', label: 'Valor unitário' },
            { key: 'status', label: 'Status', type: 'badge', statusMap: STATUS_SERVICO },
            { key: 'atualizacao', label: 'Atualizado em' },
            {
              key: 'id', label: 'Ações', type: 'actions',
              actionItems: [
                { icon: <PencilSimple size={16} />, label: 'Editar serviço', onClick: (l) => { fluxo.servicoId = l.id; ctx.ir('servico-editar'); } },
                { icon: (l) => iconeSituacao(l.status === 'ativo', 18), label: (l) => (l.status === 'ativo' ? 'Inativar serviço' : 'Ativar serviço'), onClick: (l) => setAlvo(l) },
              ],
            },
          ]}
          rows={visiveis}
          emptyVariant={semCadastro ? 'no-records' : 'no-results'}
          empty={semCadastro ? {
            icon: <Wrench size={40} />, title: 'Nenhum serviço cadastrado',
            description: 'Cadastre os serviços que você oferece para escolher rápido na hora de fazer um orçamento.', action: novo,
          } : undefined}
          onClearFilters={limpar}
          search={(
            <Input
              type="search" aria-label="Buscar serviço" placeholder="Buscar serviço"
              iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
            />
          )}
          filters={[{
            id: 'status', label: 'Status',
            control: (p) => (
              <Dropdown
                {...p} value={status} onChange={(v) => { setStatus(v); setPagina(1); }}
                options={[{ label: 'Todos os status', value: 'todos' }, { label: 'Ativo', value: 'ativo' }, { label: 'Inativo', value: 'inativo' }]}
              />
            ),
          }]}
          activeFilters={status !== 'todos' ? 1 : 0}
          pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
        />
        )
      )}
      <Dialog
        open={!!alvo} onClose={() => setAlvo(null)} title={inativando ? 'Inativar serviço?' : 'Ativar serviço?'}
        actions={(
          <>
            <Button variant="secondary" onClick={() => setAlvo(null)}>Cancelar</Button>
            <Button variant={inativando ? 'destructive' : 'primary'} onClick={confirmar}>{inativando ? 'Inativar' : 'Ativar'}</Button>
          </>
        )}
      >
        {inativando
          ? 'O serviço não estará mais disponível para novos orçamentos. Os registros existentes serão mantidos, e você poderá reativá-lo quando quiser.'
          : `${alvo?.nome} voltará a ficar disponível para novos orçamentos.`}
      </Dialog>
    </>
  );
}

/* ── Cadastro e edição (RF401) ────────────────────────────────────────── */

export type ServicoFormEstado = 'padrao' | 'erros' | 'erro-ao-salvar' | 'carregando';

export function ServicoForm({ ctx, modo, estado = 'padrao' }: { ctx: RotaCtx; modo: 'novo' | 'editar'; estado?: ServicoFormEstado }) {
  const toast = useToast();
  const editar = modo === 'editar';
  const base = editar ? SERVICOS.find((s) => s.id === fluxo.servicoId) ?? SERVICOS[0] : null;
  const [nome, setNome] = useState(base?.nome ?? '');
  const [descricao, setDescricao] = useState(base?.descricao ?? '');
  const [valor, setValor] = useState(base ? base.valor.toFixed(2) : estado === 'erro-ao-salvar' ? '650.00' : '');
  const [ativo, setAtivo] = useState(base?.ativo ?? true);
  const [itemLc, setItemLc] = useState(base ? CODIGO_SERVICO[base.id] ?? '' : '');
  const catalogo = servicoCatalogo(itemLc);
  const opcoesServico = opcoesCatalogo(itemLc);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);
  const [falha, setFalha] = useState(false);
  const comErros = estado === 'erros';

  useEffect(() => { if (comErros) setErros({ nome: 'Informe o nome do serviço.', valor: 'Informe um valor maior que zero.' }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (estado === 'erro-ao-salvar') setNome((d) => d || 'Sessão de fotos de ambientes'); }, [estado]);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!nome.trim()) e.nome = 'Informe o nome do serviço.';
    if (!(Number(valor) > 0)) e.valor = 'Informe um valor maior que zero.';
    if (!itemLc) e.itemLc = 'Escolha o tipo de serviço.';
    setErros(e);
    setFalha(false);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      if (estado === 'erro-ao-salvar') { setFalha(true); return; }
      if (base) CODIGO_SERVICO[base.id] = itemLc;
      toast.show({ type: 'success', message: editar ? 'Serviço atualizado.' : 'Serviço cadastrado.' });
      ctx.ir('servicos');
    }, 800);
  };

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Editar serviço" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando o serviço">
            <Stack gap="md"><Skeleton variant="rect" height={44} /><Skeleton variant="rect" height={44} /><Skeleton variant="rect" height={44} /></Stack>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const nErros = Object.values(erros).filter(Boolean).length;
  return (
    <>
      <PageHeader
        titulo={editar ? 'Editar serviço' : 'Novo serviço'}
        apoio={editar ? 'Mudar o valor aqui não altera orçamentos que você já fez.' : 'O valor é uma sugestão: você pode ajustá-lo em cada orçamento.'}
      />
      <form onSubmit={enviar} noValidate className={styles.coluna}>
        {nErros > 0 && <Feedback type="error" title="Revise o formulário" message={nErros === 1 ? 'Há 1 campo para corrigir.' : `Há ${nErros} campos para corrigir.`} />}
        {falha && <Feedback type="error" title="Não foi possível salvar" message="Seus dados continuam aqui. Tente salvar de novo em instantes." />}
        <div className={styles.bloco}>
          <Input
            label="Nome do serviço" value={nome} error={erros.nome} helperText="O nome que aparece no orçamento e na busca"
            onChange={(e) => { setNome(e.target.value); setErros((x) => ({ ...x, nome: '' })); }}
          />
          <Textarea
            label="Descrição" optional rows={4} value={descricao} onChange={(e) => setDescricao(e.target.value)}
            helperText="Quem receber o link do orçamento pode abrir para ler os detalhes do serviço"
          />
          <Input
            label="Valor unitário" mask="currency" value={valor} error={erros.valor}
            onValueChange={(raw) => { setValor(raw); setErros((x) => ({ ...x, valor: '' })); }} onChange={() => undefined}
          />
          {editar && <Toggle label={ativo ? 'Serviço ativo' : 'Serviço inativo'} checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />}
          {editar && !ativo && <Feedback type="info" message="Serviços inativos não aparecem ao criar um orçamento. Você pode reativar quando quiser." />}
        </div>

        <div className={styles.bloco}>
          <h2 className={styles.secao}>Para a nota fiscal</h2>
          <p className={`${styles.secaoApoio} ${styles.apoioProximo}`}>Mostramos só os serviços das atividades da sua empresa. O código da nota vem do tipo escolhido</p>
          {opcoesServico.length === 0 && <Feedback type="warning" title="Nenhum serviço para as suas atividades" message="As atividades cadastradas em Minha empresa não têm serviços para nota fiscal. Confira as atividades da sua empresa" />}
          <Dropdown
            label="Tipo de serviço" searchable searchPlaceholder="Buscar por nome ou código" placeholder="Escolha o tipo de serviço"
            options={opcoesServico} value={itemLc} error={erros.itemLc}
            helperText={catalogo ? `Código de tributação nacional ${catalogo.codNacional}` : 'Na dúvida, pergunte ao seu contador'}
            onChange={(v) => { setItemLc(v); setErros((x) => ({ ...x, itemLc: '' })); }}
          />
          <div><Button type="button" variant="ghost" size="sm" className={styles.linkEsq} onClick={() => ctx.ir('empresa')}>Faltou algum? Ver atividades da empresa</Button></div>
        </div>

        {base && (
          <div data-cartoes="">
            <Card title="Resumo">
              <dl className={`${styles.dados} ${styles.resumoColado}`}>
                <div><dt>Cadastrado em</dt><dd>{data(base.cadastro)}</dd></div>
                <div><dt>Última atualização</dt><dd>{data(base.atualizacao)}</dd></div>
              </dl>
            </Card>
          </div>
        )}

        <div className={styles.acoes}>
          <Button type="button" variant="ghost" onClick={() => ctx.ir('servicos')}>Cancelar</Button>
          <Button type="submit" loading={salvando}>{editar ? 'Salvar alterações' : 'Salvar serviço'}</Button>
        </div>
      </form>
    </>
  );
}
