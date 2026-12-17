/**
 * Clientes (RF301–303): lista com busca e filtro por data de cadastro, cadastro (pessoa física ou jurídica) e edição.
 * O CNPJ preenche razão social, nome fantasia e endereço sozinho; se a consulta falhar, tudo continua editável.
 */
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { MagnifyingGlass, PencilSimple, Plus, UsersThree } from '@phosphor-icons/react';
import {
  Address, AddressFields, Button, Badge, ChoiceCardGroup, DatePicker, Dialog, Dropdown, EmptyState, Pagination, EMPTY_ADDRESS, Feedback, Input, SkeletonGroup, Skeleton, Stack, Table,
  isValidCnpj, isValidCpf, onlyDigits, useToast,
} from '../../../../index';
import type { DateRange } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import type { RotaCtx } from '../tipos';
import {
  CLIENTES, CONSULTA_CNPJ, CNPJ_SEM_CONSULTA, Cliente, TipoCliente, data, documentoExibido, fluxo, nomeCliente, norm,
} from './mock';
import { iconeSituacao } from '../IconesSituacao';
import { CartaoRegistro, EsqueletoRegistros, FiltrosLista, LinhaApoio, LinhaTitulo, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';
import lista from '../ListaCards.module.css';
import styles from './Vendas.module.css';

/* ── Lista (RF302) ────────────────────────────────────────────────────── */

export type ClientesListaEstado = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'sem-resultados';

type LinhaCliente = { id: string; nome: string; tipo: TipoCliente; documento: string; cadastro: string; busca: string; digitos: string; iso: string; situacao: 'ativo' | 'inativo' };

const SITUACOES = {
  ativo: { label: 'Ativo', status: 'success' as const },
  inativo: { label: 'Inativo', status: 'neutral' as const },
};
const FILTRO_SITUACAO = [
  { value: 'todos', label: 'Todos' },
  { value: 'ativos', label: 'Ativos' },
  { value: 'inativos', label: 'Inativos' },
];

const TIPOS = {
  PJ: { label: 'Pessoa jurídica', status: 'info' as const },
  PF: { label: 'Pessoa física', status: 'neutral' as const },
};
const POR_PAGINA = 5;

export function ClientesLista({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: ClientesListaEstado }) {
  const [busca, setBusca] = useState(estado === 'sem-resultados' ? 'zzz' : '');
  const [periodo, setPeriodo] = useState<DateRange>({ start: '', end: '' });
  const [pagina, setPagina] = useState(1);
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [situacao, setSituacao] = useState('todos');
  const [alvo, setAlvo] = useState<LinhaCliente | null>(null);
  const [versao, setVersao] = useState(0);
  const celular = useCompacto();
  const toast = useToast();

  const todas: LinhaCliente[] = useMemo(() => (estado === 'vazio' ? [] : CLIENTES).map((c: Cliente) => ({
    id: c.id, nome: nomeCliente(c), tipo: c.tipo, documento: documentoExibido(c), cadastro: data(c.cadastro), iso: c.cadastro,
    busca: norm(`${c.nome} ${c.fantasia}`), digitos: c.documento, situacao: c.ativo === false ? 'inativo' : 'ativo',
  // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [estado, versao]);

  const filtradas = todas.filter((l) => {
    const q = norm(busca);
    const d = onlyDigits(busca);
    const okBusca = !q || l.busca.includes(q) || (d.length > 0 && l.digitos.includes(d));
    const okData = (!periodo.start || l.iso >= periodo.start) && (!periodo.end || l.iso <= periodo.end);
    const okSit = situacao === 'todos' || (situacao === 'ativos' ? l.situacao === 'ativo' : l.situacao === 'inativo');
    return okBusca && okData && okSit;
  // inativos por último (a ordenação é estável: mantém a ordem original dentro de cada grupo)
  }).sort((a, b) => Number(a.situacao === 'inativo') - Number(b.situacao === 'inativo'));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const limpar = () => { setBusca(''); setPeriodo({ start: '', end: '' }); setSituacao('todos'); setPagina(1); };
  const nFiltros = (periodo.start ? 1 : 0) + (situacao !== 'todos' ? 1 : 0);
  const confirmar = () => {
    if (!alvo) return;
    const c = CLIENTES.find((x) => x.id === alvo.id);
    if (c) c.ativo = alvo.situacao === 'inativo';
    toast.show({ type: 'success', message: alvo.situacao === 'inativo' ? 'Cliente ativado' : 'Cliente inativado' });
    setAlvo(null); setVersao((v) => v + 1); setPagina(1);
  };
  const inativando = alvo?.situacao === 'ativo';
  const novo = <Button iconLeft={<Plus size={20} />} onClick={() => ctx.ir('cliente-novo')}>Novo cliente</Button>;
  const semCadastro = estado === 'vazio';

  return (
    <>
      <PageHeader titulo="Clientes" compacto acoes={semCadastro || falhou ? undefined : novo} />
      {falhou ? (
        <div className={styles.coluna}>
          <Feedback type="error" title="Não foi possível carregar os clientes" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        !celular ? (
          <Table<LinhaCliente>
            caption="Clientes"
            loading={estado === 'carregando'}
            loadingRows={POR_PAGINA}
            columns={[
              { key: 'nome', label: 'Cliente', card: 'title' },
              { key: 'tipo', label: 'Tipo', type: 'badge', statusMap: TIPOS },
              { key: 'documento', label: 'CPF / CNPJ' },
              { key: 'cadastro', label: 'Cadastro' },
              { key: 'situacao', label: 'Situação', type: 'badge', statusMap: SITUACOES },
              {
                key: 'id', label: 'Ações', type: 'actions',
                actionItems: [
                  { icon: <PencilSimple size={16} />, label: 'Editar cliente', onClick: (l) => { fluxo.clienteId = l.id; ctx.ir('cliente-editar'); } },
                  { icon: (l) => iconeSituacao(l.situacao === 'ativo', 18), label: (l) => (l.situacao === 'ativo' ? 'Inativar cliente' : 'Ativar cliente'), onClick: (l) => setAlvo(l) },
                ],
              },
            ]}
            rows={visiveis}
            emptyVariant={semCadastro ? 'no-records' : 'no-results'}
            empty={semCadastro ? {
              icon: <UsersThree size={40} />, title: 'Nenhum cliente cadastrado',
              description: 'Cadastre o primeiro cliente para usar em orçamentos e notas fiscais.', action: novo,
            } : undefined}
            onClearFilters={limpar}
            search={(
              <Input
                type="search" aria-label="Buscar por CPF, CNPJ ou nome" placeholder="Buscar por CPF, CNPJ ou nome"
                iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
              />
            )}
            filters={[
              {
                id: 'cadastro', label: 'Data de cadastro',
                control: (p) => <DatePicker mode="range" {...p} value={periodo} onChange={(v) => { setPeriodo(v); setPagina(1); }} />,
              },
              {
                id: 'situacao', label: 'Situação',
                control: (p) => <Dropdown {...p} options={FILTRO_SITUACAO} value={situacao} onChange={(v) => { setSituacao(String(v)); setPagina(1); }} />,
              },
            ]}
            activeFilters={nFiltros}
            pagination={filtradas.length > POR_PAGINA ? { page: pagina, pageSize: POR_PAGINA, total: filtradas.length, onPageChange: setPagina } : undefined}
          />
        ) : semCadastro ? (
          <EmptyState
            variant="no-records" icon={<UsersThree size={40} />} title="Nenhum cliente cadastrado"
            description="Cadastre o primeiro cliente para usar em orçamentos e notas fiscais." action={novo}
          />
        ) : estado === 'carregando' ? (
          <EsqueletoRegistros quantidade={POR_PAGINA} label="Carregando clientes" />
        ) : (
          <>
            <FiltrosLista
              ativos={nFiltros} onLimpar={limpar}
              busca={(
                <Input
                  type="search" aria-label="Buscar por CPF, CNPJ ou nome" placeholder="Buscar por CPF, CNPJ ou nome"
                  iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
                />
              )}
            >
              <DatePicker label="Data de cadastro" mode="range" value={periodo} onChange={(v) => { setPeriodo(v); setPagina(1); }} />
              <Dropdown label="Situação" options={FILTRO_SITUACAO} value={situacao} onChange={(v) => { setSituacao(String(v)); setPagina(1); }} />
            </FiltrosLista>
            {visiveis.length === 0 ? (
              <EmptyState variant="no-results" onClearFilters={limpar} />
            ) : (
              <ListaRegistros label="Clientes">
                {visiveis.map((l) => {
                  const t = TIPOS[l.tipo];
                  return (
                    <CartaoRegistro
                      key={l.id} href={`#cliente-${l.id}`} onAbrir={() => { fluxo.clienteId = l.id; ctx.ir('cliente-editar'); }}
                      menu={(
                        <MenuAcoes rotulo={`Ações: ${l.nome}`} acoes={[
                          { rotulo: 'Editar cliente', icone: <PencilSimple size={20} />, onClick: () => { fluxo.clienteId = l.id; ctx.ir('cliente-editar'); } },
                          { rotulo: l.situacao === 'ativo' ? 'Inativar cliente' : 'Ativar cliente', icone: iconeSituacao(l.situacao === 'ativo'), onClick: () => setAlvo(l) },
                        ]} />
                      )}
                    >
                      <LinhaTitulo titulo={l.nome} />
                      <span className={lista.grupo}>
                        <LinhaApoio texto={l.documento} />
                        <span className={styles.tagsLinha}><Badge status={t.status}>{t.label}</Badge><Badge status={SITUACOES[l.situacao].status}>{SITUACOES[l.situacao].label}</Badge></span>
                      </span>
                      <Metas><Meta rotulo="Cadastro" valor={l.cadastro} /></Metas>
                    </CartaoRegistro>
                  );
                })}
              </ListaRegistros>
            )}
            {Math.ceil(filtradas.length / POR_PAGINA) > 1 && (
              <div className={lista.paginacao}>
                <Pagination page={pagina} pageCount={Math.ceil(filtradas.length / POR_PAGINA)} onPageChange={setPagina} />
              </div>
            )}
          </>
        )
      )}
      <Dialog
        open={!!alvo} onClose={() => setAlvo(null)} title={inativando ? 'Inativar cliente?' : 'Ativar cliente?'}
        actions={(
          <>
            <Button variant="secondary" onClick={() => setAlvo(null)}>Cancelar</Button>
            <Button variant={inativando ? 'destructive' : 'primary'} onClick={confirmar}>{inativando ? 'Inativar' : 'Ativar'}</Button>
          </>
        )}
      >
        {inativando
          ? 'O cliente não estará mais disponível para novos orçamentos e notas fiscais. Os registros existentes serão mantidos, e você poderá reativá-lo quando quiser.'
          : `${alvo?.nome} voltará a ficar disponível para novos orçamentos e notas fiscais.`}
      </Dialog>
    </>
  );
}

/* ── Cadastro e edição (RF301, RF303) ─────────────────────────────────── */

export type ClienteFormEstado = 'padrao' | 'pf' | 'cnpj-preenchido' | 'consulta-falhou' | 'erros' | 'erro-ao-salvar' | 'carregando';
type Busca = 'parado' | 'buscando' | 'ok' | 'falha';
type Erros = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ClienteForm({ ctx, modo, estado = 'padrao' }: { ctx: RotaCtx; modo: 'novo' | 'editar'; estado?: ClienteFormEstado }) {
  const toast = useToast();
  const editar = modo === 'editar';
  const base = editar ? CLIENTES.find((c) => c.id === fluxo.clienteId) ?? CLIENTES[0] : null;
  const tipoInicial: TipoCliente | '' = base ? base.tipo
    : estado === 'pf' ? 'PF'
    : ['cnpj-preenchido', 'consulta-falhou', 'erros', 'erro-ao-salvar'].includes(estado) ? 'PJ' : '';
  const comErros = estado === 'erros';

  const [tipo, setTipo] = useState<TipoCliente | ''>(tipoInicial);
  const [doc, setDoc] = useState(base ? base.documento
    : estado === 'cnpj-preenchido' || estado === 'erro-ao-salvar' ? '11222333000181'
    : estado === 'consulta-falhou' ? CNPJ_SEM_CONSULTA
    : comErros ? '11222333000182' : '');
  const [nome, setNome] = useState(base?.nome ?? '');
  const [fantasia, setFantasia] = useState(base?.fantasia ?? '');
  const [email, setEmail] = useState(base?.email ?? (comErros ? 'marina@' : ''));
  const [tel, setTel] = useState(base?.telefone ?? (comErros ? '1198' : ''));
  const [nasc, setNasc] = useState(base?.nascimento ?? { d: '', m: '', a: '' });
  const [end, setEnd] = useState<Address>(base?.endereco ?? EMPTY_ADDRESS);
  const [repNome, setRepNome] = useState(base?.representante.nome ?? '');
  const [repCpf, setRepCpf] = useState(base?.representante.cpf ?? (comErros ? '12345678900' : ''));
  const [busca, setBusca] = useState<Busca>('parado');
  const [erros, setErros] = useState<Erros>({});
  const [salvando, setSalvando] = useState(false);
  const [falhaSalvar, setFalhaSalvar] = useState(false);

  // CNPJ completo e válido (só no cadastro): busca sozinho. Se não achar, a pessoa preenche à mão.
  useEffect(() => {
    if (editar || tipo !== 'PJ') return;
    const d = onlyDigits(doc);
    if (d.length < 14 || !isValidCnpj(doc)) { setBusca('parado'); return; }
    setBusca('buscando');
    const t = window.setTimeout(() => {
      const r = CONSULTA_CNPJ[d];
      if (!r) { setBusca('falha'); return; }
      setNome(r.razao); setFantasia(r.fantasia); setEnd(r.endereco); setBusca('ok');
    }, 900);
    return () => window.clearTimeout(t);
  }, [doc, tipo, editar]);

  const validar = (): Erros => {
    const e: Erros = {};
    if (!tipo) { e.tipo = 'Escolha se o cliente é pessoa física ou jurídica.'; return e; }
    if (!editar) {
      if (tipo === 'PJ' && !isValidCnpj(doc)) e.doc = 'Informe um CNPJ válido.';
      if (tipo === 'PF' && !isValidCpf(doc)) e.doc = 'Informe um CPF válido.';
    }
    if (!nome.trim()) e.nome = tipo === 'PJ' ? 'Informe a razão social.' : 'Informe o nome completo.';
    if (!email.trim()) e.email = 'Informe o e-mail do cliente.';
    else if (!EMAIL.test(email)) e.email = 'Informe um e-mail válido, como nome@exemplo.com.';
    const t = onlyDigits(tel);
    if (!t) e.tel = 'Informe o telefone ou WhatsApp do cliente.';
    else if (t.length !== 10 && t.length !== 11) e.tel = 'Informe o telefone com DDD.';
    if (tipo === 'PF' && [nasc.d, nasc.m, nasc.a].some(Boolean) && ![nasc.d, nasc.m, nasc.a].every(Boolean)) e.nasc = 'Informe a data completa ou deixe em branco.';
    if (tipo === 'PJ' && repCpf && !isValidCpf(repCpf)) e.repCpf = 'Informe um CPF válido para o representante.';
    return e;
  };
  useEffect(() => { if (comErros) setErros(validar()); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    setFalhaSalvar(false);
    const n = Object.keys(e).length;
    if (n) {
      toast.show({ type: 'error', message: n === 1 ? 'Revise o formulário: há 1 campo para corrigir' : `Revise o formulário: há ${n} campos para corrigir` });
      return;
    }
    setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      if (estado === 'erro-ao-salvar') { setFalhaSalvar(true); return; }
      toast.show({ type: 'success', message: editar ? 'Cliente atualizado.' : 'Cliente cadastrado.' });
      ctx.ir('clientes');
    }, 800);
  };

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Editar cliente" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando o cliente">
            <Stack gap="md">
              <Skeleton variant="rect" height={44} />
              <Skeleton variant="rect" height={44} />
              <Skeleton variant="rect" height={44} />
              <Skeleton variant="rect" height={44} />
            </Stack>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const pj = tipo === 'PJ';
  const pf = tipo === 'PF';

  return (
    <>
      <PageHeader
        titulo={editar ? 'Editar cliente' : 'Novo cliente'}
        apoio={editar ? undefined : 'Selecione o tipo de cliente para visualizar os campos correspondentes.'}
      />
      <form onSubmit={enviar} noValidate className={styles.coluna}>
        {falhaSalvar && <Feedback type="error" title="Não foi possível salvar" message="Seus dados continuam aqui. Tente salvar de novo em instantes." />}

        {!editar && (
          <ChoiceCardGroup
            name="tipo-cliente" label="Tipo de cliente" selectedLabel={false} value={tipo || undefined} error={erros.tipo}
            onChange={(v) => { setTipo(v as TipoCliente); setErros({}); setDoc(''); setNome(''); setFantasia(''); setBusca('parado'); }}
            options={[
              { value: 'PJ', title: 'Pessoa jurídica', description: 'Empresa, com CNPJ' },
              { value: 'PF', title: 'Pessoa física', description: 'Pessoa, com CPF' },
            ]}
          />
        )}

        {(pj || pf) && (
          <>
            <div className={styles.bloco}>
              <h2 className={styles.secao}>Dados do cliente</h2>
              {pj ? (
                <>
                  <Input
                    label="CNPJ" mask="cnpj" inputMode="numeric" value={doc} readOnly={editar} error={erros.doc}
                    helperText={editar ? 'O CNPJ não pode ser alterado depois do cadastro.' : busca === 'buscando' ? 'Buscando os dados da empresa…' : undefined}
                    success={busca === 'ok' ? 'Encontramos os dados. Confira e corrija se precisar.' : undefined}
                    onChange={(e) => setDoc(e.target.value)}
                  />
                  {busca === 'falha' && <Feedback type="warning" message="Não encontramos este CNPJ agora. Preencha os dados abaixo, sem problema." />}
                  <Input label="Razão social" value={nome} error={erros.nome} onChange={(e) => setNome(e.target.value)} />
                  <Input label="Nome fantasia" optional value={fantasia} onChange={(e) => setFantasia(e.target.value)} helperText="Se tiver, é o nome que aparece nas listas." />
                </>
              ) : (
                <>
                  <Input label="Nome completo" value={nome} error={erros.nome} autoComplete="off" onChange={(e) => setNome(e.target.value)} />
                  <Input
                    label="CPF" mask="cpf" inputMode="numeric" value={doc} readOnly={editar} error={erros.doc} autoComplete="off"
                    helperText={editar ? 'O CPF não pode ser alterado depois do cadastro.' : undefined}
                    onChange={(e) => setDoc(e.target.value)}
                  />
                  <DatePicker
                    label="Data de nascimento" optional autoComplete="off" max={new Date().toISOString().slice(0, 10)}
                    value={nasc.a && nasc.m && nasc.d ? `${nasc.a}-${nasc.m}-${nasc.d}` : ''}
                    onChange={(v) => { const [a = '', m = '', d = ''] = v.split('-'); setNasc({ d, m, a }); }}
                  />
                </>
              )}
            </div>

            <div className={styles.bloco}>
              <h2 className={styles.secao}>Contato</h2>
              <p className={styles.secaoApoio}>Para enviar orçamentos e notas fiscais</p>
              <Input label="E-mail" type="email" autoComplete="off" value={email} error={erros.email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Telefone / WhatsApp" mask="phone" autoComplete="off" value={tel} error={erros.tel} onChange={(e) => setTel(e.target.value)} />
            </div>

            <div className={styles.bloco}>
              <h2 className={styles.secao}>Endereço <span className={styles.secaoOpcional}>(opcional)</span></h2>
              <p className={styles.secaoApoio}>Necessário para emitir nota fiscal para este cliente</p>
              <AddressFields optional hideOptionalTag value={end} onChange={setEnd} />
            </div>

            {pj && (
              <div className={styles.bloco}>
                <h2 className={styles.secao}>Representante <span className={styles.secaoOpcional}>(opcional)</span></h2>
                <p className={styles.secaoApoio}>Quem responde pela empresa. Preencha só se precisar</p>
                <Input label="Nome do representante" autoComplete="off" value={repNome} onChange={(e) => setRepNome(e.target.value)} />
                <Input label="CPF do representante" mask="cpf" inputMode="numeric" autoComplete="off" value={repCpf} error={erros.repCpf} onChange={(e) => setRepCpf(e.target.value)} />
              </div>
            )}

            <div className={styles.acoes}>
              <Button type="button" variant="ghost" onClick={() => ctx.ir('clientes')}>Cancelar</Button>
              <Button type="submit" loading={salvando}>{editar ? 'Salvar alterações' : 'Salvar cliente'}</Button>
            </div>
          </>
        )}
        {!pj && !pf && (
          <div className={styles.acoes}>
            <Button type="button" variant="ghost" onClick={() => ctx.ir('clientes')}>Cancelar</Button>
            <Button type="button" disabled>Salvar cliente</Button>
          </div>
        )}
      </form>
    </>
  );
}
