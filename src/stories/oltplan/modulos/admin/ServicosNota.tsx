/**
 * Serviços para nota fiscal (Admin): o catálogo de onde o cliente escolhe o tipo de cada serviço que cadastra.
 * Já vem com a lista da LC 116 e o código de tributação nacional; o Admin edita, inclui, ativa e inativa.
 */
import { FormEvent, useMemo, useState } from 'react';
import { ListChecks, MagnifyingGlass, PencilSimple, Plus } from '@phosphor-icons/react';
import { Button, Dialog, Dropdown, Feedback, Input, Toggle, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { iconeSituacao } from '../IconesSituacao';
import { CATALOGO_SERVICOS, GRUPOS_LC116, servicoCatalogo, type ServicoCatalogo } from '../catalogoServicos';
import { norm } from '../vendas/mock';
import type { AdminCtx } from './tipos';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

/** Serviço aberto na edição (as telas de exemplo não recebem código pela rota). */
export const servicoSel = { codigo: '07.01' };

export type EstadoServicosNota = 'padrao' | 'carregando' | 'erro';
type Linha = { id: string; codigo: string; descricao: string; grupo: string; grupoId: number; codNacional: string; status: 'ativo' | 'inativo'; busca: string };
const STATUS = { ativo: { label: 'Ativo', status: 'success' as const }, inativo: { label: 'Inativo', status: 'neutral' as const } };
const POR_PAGINA = 10;
const OPCOES_GRUPO_FORM = Object.entries(GRUPOS_LC116).map(([n, t]) => ({ value: n, label: `${n.padStart(2, '0')} · ${t}` }));
const OPCOES_GRUPO = [{ label: 'Todos os grupos', value: 'todos' }, ...OPCOES_GRUPO_FORM];
const OPCOES_STATUS = [{ label: 'Todos os status', value: 'todos' }, { label: 'Ativo', value: 'ativo' }, { label: 'Inativo', value: 'inativo' }];

export function ServicosNota({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoServicosNota }) {
  const toast = useToast();
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [busca, setBusca] = useState('');
  const [grupo, setGrupo] = useState('todos');
  const [status, setStatus] = useState('todos');
  const [pagina, setPagina] = useState(1);
  const [alvo, setAlvo] = useState<Linha | null>(null);
  const [versao, setVersao] = useState(0);

  const todas: Linha[] = useMemo(() => CATALOGO_SERVICOS.map((s) => ({
    id: s.codigo, codigo: s.codigo, descricao: s.descricao, grupoId: s.grupo, grupo: GRUPOS_LC116[s.grupo] ?? '', codNacional: s.codNacional,
    status: s.ativo ? 'ativo' as const : 'inativo' as const, busca: norm(`${s.codigo} ${s.codNacional} ${s.descricao}`),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [versao]);
  const q = norm(busca);
  const filtradas = todas.filter((l) => (!q || l.busca.includes(q)) && (grupo === 'todos' || l.grupoId === Number(grupo)) && (status === 'todos' || l.status === status));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const filtros = (grupo !== 'todos' ? 1 : 0) + (status !== 'todos' ? 1 : 0);
  const limpar = () => { setBusca(''); setGrupo('todos'); setStatus('todos'); setPagina(1); };
  const abrir = (codigo: string) => { servicoSel.codigo = codigo; ctx.ir('admin-servico-nota-editar'); };
  const inativando = alvo?.status === 'ativo';
  const confirmar = () => {
    const s = alvo && servicoCatalogo(alvo.codigo);
    if (s) s.ativo = !inativando;
    toast.show({ type: 'success', message: inativando ? 'Serviço inativado' : 'Serviço ativado' });
    setAlvo(null); setVersao((v) => v + 1);
  };
  const novo = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('admin-servico-nota-novo')}>Novo serviço</Button>;

  return (
    <>
      <PageHeader titulo="Serviços" apoio="Lista que o cliente usa para escolher o tipo de cada serviço. O código da nota vem daqui" acoes={falhou ? undefined : novo} />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar os serviços" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        <TabelaAdmin<Linha>
          caption="Serviços" loading={estado === 'carregando'} loadingRows={6}
          columns={[
            { key: 'codigo', label: 'LC 116', width: '6rem' },
            { key: 'descricao', label: 'Serviço', card: 'title' },
            { key: 'grupo', label: 'Grupo', card: 'hidden' },
            { key: 'codNacional', label: 'Cód. nacional', width: '8rem' },
            { key: 'status', label: 'Status', type: 'badge', statusMap: STATUS },
            {
              key: 'id', label: 'Ações', type: 'actions',
              actionItems: [
                { icon: <PencilSimple size={16} />, label: 'Editar serviço', onClick: (l) => abrir(l.codigo) },
                { icon: (l) => iconeSituacao(l.status === 'ativo', 18), label: (l) => (l.status === 'ativo' ? 'Inativar serviço' : 'Ativar serviço'), onClick: (l) => setAlvo(l) },
              ],
            },
          ]}
          rows={visiveis}
          emptyVariant="no-results" onClearFilters={limpar}
          empty={{ icon: <ListChecks size={40} />, title: 'Nenhum serviço cadastrado', description: 'Cadastre os serviços da lista da LC 116.', action: novo }}
          search={<Input type="search" aria-label="Buscar por código ou nome" placeholder="Buscar por código ou nome" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} />}
          filters={[
            { id: 'grupo', label: 'Grupo', control: (p) => <Dropdown {...p} searchable value={grupo} onChange={(v) => { setGrupo(v); setPagina(1); }} options={OPCOES_GRUPO} /> },
            { id: 'status', label: 'Status', control: (p) => <Dropdown {...p} value={status} onChange={(v) => { setStatus(v); setPagina(1); }} options={OPCOES_STATUS} /> },
          ]}
          activeFilters={filtros}
          pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
        />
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
          ? 'Ele deixa de aparecer para os clientes escolherem. Quem já usa este serviço continua com ele até trocar.'
          : `${alvo?.codigo} · ${alvo?.descricao} volta a aparecer para os clientes.`}
      </Dialog>
    </>
  );
}

export function ServicoNotaForm({ ctx, editar = false, estado = 'padrao' }: { ctx: AdminCtx; editar?: boolean; estado?: 'padrao' | 'erros' }) {
  const toast = useToast();
  const base: ServicoCatalogo | undefined = editar ? servicoCatalogo(servicoSel.codigo) ?? CATALOGO_SERVICOS[0] : undefined;
  const [codigo, setCodigo] = useState(base?.codigo ?? '');
  const [descricao, setDescricao] = useState(estado === 'erros' ? '' : base?.descricao ?? '');
  const [codNacional, setCodNacional] = useState(base?.codNacional ?? '');
  const [ativo, setAtivo] = useState(base?.ativo ?? true);
  const [grupoSel, setGrupoSel] = useState(base ? String(base.grupo) : '');
  const [grupoManual, setGrupoManual] = useState(!!base);
  const [erros, setErros] = useState<Record<string, string>>(estado === 'erros'
    ? { codigo: 'Informe o código no formato 00.00.', descricao: 'Informe o nome do serviço.', codNacional: 'O código nacional tem 6 dígitos.' } : {});
  const [salvando, setSalvando] = useState(false);
  const grupo = Number(codigo.slice(0, 2));
  const limpa = (k: string) => setErros((e) => ({ ...e, [k]: '' }));

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!/^\d{2}\.\d{2}$/.test(codigo)) e.codigo = 'Informe o código no formato 00.00.';
    else if (!GRUPOS_LC116[grupo]) e.codigo = 'Os dois primeiros dígitos devem ser um grupo da LC 116 (01 a 40).';
    if (!grupoSel) e.grupo = 'Escolha o grupo do serviço.';
    else if (!editar && servicoCatalogo(codigo)) e.codigo = 'Já existe um serviço com este código.';
    if (!descricao.trim()) e.descricao = 'Informe o nome do serviço.';
    if (!/^\d{6}$/.test(codNacional)) e.codNacional = 'O código nacional tem 6 dígitos.';
    setErros(e);
    if (Object.values(e).some(Boolean)) return;
    setSalvando(true);
    window.setTimeout(() => {
      if (base) Object.assign(base, { descricao: descricao.trim(), codNacional, ativo, grupo: Number(grupoSel) });
      else CATALOGO_SERVICOS.push({ codigo, grupo: Number(grupoSel), descricao: descricao.trim(), codNacional, ativo });
      CATALOGO_SERVICOS.sort((a, b) => a.codigo.localeCompare(b.codigo));
      setSalvando(false);
      toast.show({ type: 'success', title: editar ? 'Serviço atualizado' : 'Serviço cadastrado', message: 'A alteração já vale no app.' });
      ctx.ir('admin-servicos-nota');
    }, 700);
  };

  return (
    <>
      <PageHeader titulo={editar ? 'Editar serviço' : 'Novo serviço'} apoio="Serviço da lista da LC 116 que o cliente pode escolher" />
      <form className={styles.coluna} onSubmit={enviar} noValidate>
        <Input
          label="Código na LC 116" placeholder="00.00" inputMode="numeric" value={codigo} error={erros.codigo} readOnly={editar}
          helperText={editar ? 'O código não muda. Para trocar, inative este e cadastre outro' : 'Subitem da lista, no formato 00.00'}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, '').slice(0, 4);
            const c = v.length > 2 ? `${v.slice(0, 2)}.${v.slice(2)}` : v;
            setCodigo(c); limpa('codigo');
            if (!codNacional && c.length === 5) setCodNacional(`${c.replace('.', '')}01`);
            if (!grupoManual && GRUPOS_LC116[Number(c.slice(0, 2))] && c.length >= 2) setGrupoSel(String(Number(c.slice(0, 2))));
          }}
        />
        <Dropdown
          label="Grupo" searchable placeholder="Escolha o grupo" options={OPCOES_GRUPO_FORM} value={grupoSel} error={erros.grupo}
          helperText="Já vem pelo código da LC 116, mas você pode escolher outro" onChange={(v) => { setGrupoSel(v); setGrupoManual(true); limpa('grupo'); }}
        />
        <Input label="Nome do serviço" value={descricao} error={erros.descricao} helperText="Como aparece para o cliente escolher" onChange={(e) => { setDescricao(e.target.value); limpa('descricao'); }} />
        <Input
          label="Código de tributação nacional" placeholder="000000" inputMode="numeric" value={codNacional} error={erros.codNacional}
          helperText="Vai na NFS-e padrão nacional (6 dígitos)" onChange={(e) => { setCodNacional(e.target.value.replace(/\D/g, '').slice(0, 6)); limpa('codNacional'); }}
        />
        {editar && <Toggle label={ativo ? 'Disponível para os clientes' : 'Inativo'} checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />}
        <div className={styles.acoesDireita}>
          <Button type="button" variant="secondary" onClick={() => ctx.ir('admin-servicos-nota')}>Cancelar</Button>
          <Button type="submit" loading={salvando} loadingLabel="Salvando">{editar ? 'Salvar alterações' : 'Salvar serviço'}</Button>
        </div>
      </form>
    </>
  );
}
