/**
 * Novo orçamento (RF601): fluxo curto em 3 etapas (Cliente, Serviços, Envio), pensado para o celular.
 * Cliente novo pode ser cadastrado ali mesmo, num painel, sem perder o que já foi preenchido.
 */
import { FormEvent, useEffect, useRef, useState } from 'react';
import { Plus, Trash, UserPlus } from '@phosphor-icons/react';
import {
  Button, Card, DatePicker, Drawer, Dropdown, Feedback, Input, RadioButton, Stack, Stepper, isValidCnpj, isValidCpf, onlyDigits, useToast,
} from '../../../../index';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import {
  CLIENTES, CONSULTA_CNPJ, ORCAMENTOS, Cliente, HOJE, NOVO_PADRAO, SERVICOS, TipoCliente, brl, data, documentoExibido, fluxo, nomeCliente, totalLinha, totalOrcamento,
} from './mock';
import styles from './Vendas.module.css';

export type OrcamentoNovoEstado =
  | 'padrao' | 'cliente-rapido' | 'erros-cliente' | 'servicos' | 'sem-servicos' | 'erros-servicos' | 'envio' | 'erros-envio' | 'erro-ao-salvar';

type LinhaForm = { key: number; servicoId: string; qtd: string; valor: string };
type Erros = Record<string, string>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const somar = (dias: number) => {
  const [a, m, d] = HOJE.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d + dias)).toISOString().slice(0, 10);
};
const ETAPAS = [{ label: 'Cliente' }, { label: 'Serviços' }, { label: 'Envio' }];
const ETAPA_INICIAL: Record<OrcamentoNovoEstado, number> = {
  padrao: 0, 'cliente-rapido': 0, 'erros-cliente': 0, servicos: 1, 'sem-servicos': 1, 'erros-servicos': 1, envio: 2, 'erros-envio': 2, 'erro-ao-salvar': 2,
};

export function OrcamentoNovo({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: OrcamentoNovoEstado }) {
  const toast = useToast();
  const preenchido = ['servicos', 'sem-servicos', 'erros-servicos', 'envio', 'erros-envio', 'erro-ao-salvar'].includes(estado);
  const catalogo = estado === 'sem-servicos' ? [] : SERVICOS.filter((s) => s.ativo); // inativos não aparecem (RGN001)

  // Duplicar: lê uma vez o orçamento de origem e limpa o pedido
  const [edicao] = useState(() => !!fluxo.editarDe);
  const [origem] = useState(() => { const id = fluxo.editarDe ?? fluxo.duplicarDe; fluxo.duplicarDe = undefined; fluxo.editarDe = undefined; return id ? ORCAMENTOS.find((x) => x.id === id) : undefined; });
  const [etapa, setEtapa] = useState(ETAPA_INICIAL[estado]);
  const [extras, setExtras] = useState<Cliente[]>([]);
  const [clienteId, setClienteId] = useState(origem?.clienteId ?? (preenchido ? 'c1' : ''));
  const [linhas, setLinhas] = useState<LinhaForm[]>(
    origem ? origem.linhas.map((l, i) => ({ key: i + 1, servicoId: l.servicoId, qtd: String(l.qtd), valor: l.valor.toFixed(2) }))
      : estado === 'sem-servicos' ? []
      : estado === 'erros-servicos' ? [{ key: 1, servicoId: '', qtd: '', valor: '' }]
      : ['envio', 'erros-envio', 'erro-ao-salvar'].includes(estado) ? [{ key: 1, servicoId: 's1', qtd: '1', valor: '1800.00' }, { key: 2, servicoId: 's5', qtd: '2', valor: '200.00' }]
      : estado === 'servicos' ? [{ key: 1, servicoId: 's1', qtd: '1', valor: '1800.00' }]
      : [{ key: 1, servicoId: '', qtd: '1', valor: '' }],
  );
  const [validade, setValidade] = useState(edicao && origem ? origem.validade : somar(15));
  const [enviar, setEnviar] = useState(edicao && origem ? (origem.enviar ? 'sim' : 'nao') : estado === 'erros-envio' ? 'sim' : estado === 'erro-ao-salvar' ? 'sim' : '');
  const [nf, setNf] = useState(edicao && origem ? (origem.nf ? 'sim' : 'nao') : estado === 'erro-ao-salvar' ? 'sim' : '');
  const [email, setEmail] = useState(estado === 'erros-envio' ? 'contato@' : estado === 'erro-ao-salvar' ? 'contato@studioaurora.exemplo.com' : '');
  const [whats, setWhats] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [errosEtapa, setErrosEtapa] = useState<number[]>([]);
  const [drawer, setDrawer] = useState(estado === 'cliente-rapido');
  const [salvando, setSalvando] = useState(false);
  const [falha, setFalha] = useState(false);
  const tituloEtapa = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);

  const todosClientes = [...CLIENTES, ...extras];
  const cliente = todosClientes.find((c) => c.id === clienteId);
  const total = totalOrcamento(linhas.map((l) => ({ qtd: Number(l.qtd) || 0, valor: Number(l.valor) || 0 })));

  // Ao trocar de etapa, o foco vai para o título da nova etapa.
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    tituloEtapa.current?.focus();
  }, [etapa]);

  // Ao escolher o cliente, o contato de aprovação vem do cadastro dele (e troca se escolher outro). Editável aqui, sem mudar o cadastro.
  useEffect(() => {
    if (!cliente) return;
    setEmail(cliente.email);
    setWhats(cliente.telefone);
    setErros((e) => ({ ...e, email: '', whats: '' }));
  }, [clienteId]); // eslint-disable-line react-hooks/exhaustive-deps

  const validarEtapa = (n: number): Erros => {
    const e: Erros = {};
    if (n === 0 && !clienteId) e.cliente = 'Escolha o cliente ou cadastre um novo.';
    if (n === 1) {
      if (linhas.length === 0) e.servicos = 'Adicione pelo menos um serviço.';
      linhas.forEach((l) => {
        if (!l.servicoId) e[`s${l.key}`] = 'Escolha o serviço.';
        if (!(Number(l.qtd) >= 1)) e[`q${l.key}`] = 'Informe a quantidade (mínimo 1).';
        if (!(Number(l.valor) > 0)) e[`v${l.key}`] = 'Informe um valor maior que zero.';
      });
    }
    if (n === 2) {
      if (!validade) e.validade = 'Informe até quando o orçamento vale.';
      else if (validade < HOJE) e.validade = 'A validade não pode ser uma data que já passou.';
      if (!enviar) e.enviar = 'Escolha se quer enviar para aprovação.';
      if (enviar === 'sim') {
        if (!email.trim()) e.email = 'Informe o e-mail do cliente para enviar o orçamento.';
        else if (!EMAIL.test(email)) e.email = 'Informe um e-mail válido, como nome@exemplo.com.';
        const w = onlyDigits(whats);
        if (whats && w.length !== 10 && w.length !== 11) e.whats = 'Informe o telefone com DDD.';
      }
      if (!nf) e.nf = 'Escolha se quer integrar com nota fiscal.';
    }
    return e;
  };
  useEffect(() => {
    if (estado === 'erros-cliente' || estado === 'erros-servicos' || estado === 'erros-envio') {
      const e = validarEtapa(etapa);
      setErros(e); setErrosEtapa(Object.keys(e).length ? [etapa] : []);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const continuar = () => {
    const e = validarEtapa(etapa);
    setErros(e);
    if (Object.keys(e).length) { setErrosEtapa((x) => Array.from(new Set([...x, etapa]))); return; }
    setErrosEtapa((x) => x.filter((i) => i !== etapa));
    setEtapa(etapa + 1);
  };
  const voltar = () => { setErros({}); setFalha(false); setEtapa(etapa - 1); };

  const salvar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validarEtapa(2);
    setErros(e);
    setFalha(false);
    if (Object.keys(e).length) { setErrosEtapa([2]); return; }
    setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      if (estado === 'erro-ao-salvar') { setFalha(true); return; }
      fluxo.ultimo = {
        ...NOVO_PADRAO, cliente: cliente ? nomeCliente(cliente) : NOVO_PADRAO.cliente, total, enviar: enviar === 'sim', nf: nf === 'sim',
        email: enviar === 'sim' ? email : '', whatsapp: enviar === 'sim' ? whats : '', link: enviar === 'sim' ? NOVO_PADRAO.link : '',
      };
      // O protótipo abre um orçamento de exemplo parecido: aguardando (enviado) ou aprovado (sem envio)
      const exemplo = ORCAMENTOS.find((x) => (enviar === 'sim' ? x.status === 'aguardando' : x.status === 'aprovado' && x.nf === (nf === 'sim')));
      fluxo.detalheId = edicao && origem ? origem.id : (exemplo?.id ?? 'o3');
      fluxo.aviso = edicao ? 'editado' : enviar === 'sim' ? 'enviado' : 'aprovado-direto';
      ctx.ir('orcamento-detalhe');
    }, 900);
  };

  const nErros = Object.values(erros).filter(Boolean).length;

  return (
    <>
      <PageHeader titulo={edicao ? 'Editar orçamento' : 'Novo orçamento'} apoio={edicao && origem ? `Orçamento ${origem.numero}. O link já enviado passa a mostrar as alterações` : origem ? `Cópia do orçamento ${origem.numero}. Revise antes de salvar` : 'Em três passos rápidos'} />
      <div className={styles.coluna}>
        <Stepper steps={ETAPAS} current={etapa} errors={errosEtapa} onStepClick={(i) => { setErros({}); setEtapa(i); }} />

        <form onSubmit={salvar} noValidate className={styles.pilha} data-cartoes="">
          {nErros > 0 && <Feedback type="error" title="Revise esta etapa" message={nErros === 1 ? 'Há 1 campo para corrigir.' : `Há ${nErros} campos para corrigir.`} />}
          {falha && <Feedback type="error" title="Não foi possível salvar o orçamento" message="Seus dados continuam aqui. Tente salvar de novo em instantes." />}

          {etapa === 0 && (
            <>
              <h2 className={styles.secaoEtapa} ref={tituloEtapa} tabIndex={-1}>Para quem é o orçamento?</h2>
              <Dropdown
                label="Cliente" placeholder="Escolha um cliente" searchable emptyText="Nenhum cliente encontrado" valueDescriptionBelow
                options={todosClientes.filter((c) => c.ativo !== false || c.id === clienteId).map((c) => ({ value: c.id, label: nomeCliente(c), description: documentoExibido(c) }))}
                value={clienteId} error={erros.cliente}
                onChange={(v) => { setClienteId(v); setEmail(''); setWhats(''); setErros({}); }}
              />
              <div className={styles.linkAcao}><Button type="button" variant="ghost" size="sm" iconLeft={<UserPlus size={20} />} onClick={() => setDrawer(true)}>Cadastrar novo cliente</Button></div>
              <div className={`${styles.acoesDireita} ${styles.acoesEtapas}`}>
                <Button type="button" variant="ghost" onClick={() => ctx.ir('orcamentos')}>Cancelar</Button>
                <Button type="button" onClick={continuar}>Continuar</Button>
              </div>
            </>
          )}

          {etapa === 1 && (
            <>
              <h2 className={styles.secaoEtapa} ref={tituloEtapa} tabIndex={-1}>O que você vai cobrar?</h2>
              {catalogo.length === 0 ? (
                <>
                  <Feedback type="info" title="Você ainda não tem serviços ativos" message="Cadastre os serviços que você oferece para escolher aqui." />
                  {erros.servicos && <p className={styles.erroGrupo} role="alert">{erros.servicos}</p>}
                  <Button type="button" variant="secondary" iconLeft={<Plus size={20} />} onClick={() => ctx.ir('servico-novo')}>Cadastrar serviço</Button>
                </>
              ) : (
                <>
                  <ServicosLinhas linhas={linhas} setLinhas={setLinhas} catalogo={catalogo} erros={erros} limparErro={(ks) => setErros((e) => { const n = { ...e }; ks.forEach((k) => { n[k] = ''; }); return n; })} />
                </>
              )}
              <Card padding="lg">
                <div className={styles.total} aria-live="polite">
                  <span className={styles.totalRotulo}>Total do orçamento</span>
                  <span className={styles.totalValor}>{brl(total)}</span>
                </div>
              </Card>
              <div className={`${styles.acoes} ${styles.acoesEtapas}`}>
                <Button type="button" variant="ghost" onClick={voltar}>Voltar</Button>
                <Button type="button" onClick={continuar}>Continuar</Button>
              </div>
            </>
          )}

          {etapa === 2 && (
            <>
              <h2 className={styles.secaoEtapa} ref={tituloEtapa} tabIndex={-1}>Validade e envio</h2>
              <DatePicker label="Validade do orçamento" min={HOJE} value={validade} error={erros.validade} helperText="Depois desta data, o cliente não consegue mais responder." onChange={(v) => { setValidade(v); setErros((e) => ({ ...e, validade: '' })); }} />

              <RadioButton
                name="enviar" label="Enviar para aprovação do cliente?" value={enviar} error={erros.enviar}
                onChange={(v) => { setEnviar(v); setErros((e) => ({ ...e, enviar: '', email: '', whats: '' })); }}
                options={[
                  { value: 'sim', label: 'Sim', description: 'Enviamos o link por e-mail para o cliente aprovar ou recusar.' },
                  { value: 'nao', label: 'Não', description: 'O orçamento já nasce aprovado. Use quando o combinado foi feito pessoalmente ou por outro meio.' },
                ]}
              />
              {enviar === 'sim' && (
                <div className={styles.bloco}>
                  <h3 className={styles.legenda}>Contato para aprovação</h3>
                  <p className={`${styles.secaoApoio} ${styles.apoioProximo}`}>{cliente && (cliente.email || cliente.telefone) ? 'Trouxemos o e-mail e o telefone do cadastro do cliente. Você pode usar outros neste orçamento, sem mudar o cadastro' : 'Informe para onde enviar o link de aprovação'}</p>
                  <Input
                    label="E-mail para aprovação" type="email" autoComplete="off" value={email} error={erros.email}
                    helperText="O link para aprovar ou recusar será enviado para este e-mail" onChange={(e) => { setEmail(e.target.value); setErros((x) => ({ ...x, email: '' })); }}
                  />
                  <Input
                    label="Telefone / WhatsApp" optional mask="phone" autoComplete="off" value={whats} error={erros.whats}
                    helperText="Só para você lembrar para onde compartilhar o link. Não enviamos nada pelo WhatsApp" onChange={(e) => { setWhats(e.target.value); setErros((x) => ({ ...x, whats: '' })); }}
                  />
                </div>
              )}

              <RadioButton
                name="nf" label="Integrar com nota fiscal?" value={nf} error={erros.nf}
                onChange={(v) => { setNf(v); setErros((e) => ({ ...e, nf: '' })); }}
                options={[
                  { value: 'sim', label: 'Sim', description: enviar === 'nao' ? 'Como o orçamento já nasce aprovado, emitimos a nota fiscal assim que você salvar.' : 'Quando o orçamento for aprovado, emitimos a nota fiscal sozinhos.' },
                  { value: 'nao', label: 'Não', description: enviar === 'nao' ? 'O orçamento já nasce aprovado e a venda entra no seu faturamento, sem nota fiscal.' : 'Quando for aprovado, a venda entra no seu faturamento, sem nota fiscal.' },
                ]}
              />

              <Card title="Resumo">
                <dl className={`${styles.resumoLinhas} ${styles.resumoColado}`}>
                  <div><dt>Cliente</dt><dd>{cliente ? nomeCliente(cliente) : '—'}</dd></div>
                  <div><dt>Serviços</dt><dd>{linhas.length === 1 ? '1 serviço' : `${linhas.length} serviços`}</dd></div>
                  <div><dt>Validade</dt><dd>{data(validade) || '—'}</dd></div>
                  <div><dt>Total</dt><dd>{brl(total)}</dd></div>
                </dl>
              </Card>

              <div className={`${styles.acoes} ${styles.acoesEtapas}`}>
                <Button type="button" variant="ghost" onClick={voltar}>Voltar</Button>
                <Button type="submit" loading={salvando}>{edicao ? 'Salvar alterações' : enviar === 'sim' ? 'Salvar e enviar' : 'Salvar orçamento'}</Button>
              </div>
            </>
          )}
        </form>
      </div>

      <ClienteRapido
        aberto={drawer} onFechar={() => setDrawer(false)}
        onSalvo={(c) => {
          setExtras((x) => [...x, c]); setClienteId(c.id); setEmail(c.email); setWhats(c.telefone); setErros({}); setDrawer(false);
          toast.show({ type: 'success', message: 'Cliente cadastrado e escolhido neste orçamento.' });
        }}
      />
    </>
  );
}


/* ── Escolha dos serviços (compartilhada com a nota fiscal) ───────────── */

export type { LinhaForm };
export function ServicosLinhas({ linhas, setLinhas, catalogo, erros, destino = 'neste orçamento', limparErro }: {
  /** Chamado quando a pessoa mexe num campo: apaga a mensagem de erro daquele campo. */ limparErro?: (chaves: string[]) => void;
  /** Onde o valor pode ser ajustado: "neste orçamento" ou "nesta nota". */ destino?: string;
  linhas: LinhaForm[]; setLinhas: React.Dispatch<React.SetStateAction<LinhaForm[]>>; catalogo: typeof SERVICOS; erros: Record<string, string>;
}) {
  const proximaKey = useRef(100);
  const mudarLinha = (key: number, p: Partial<LinhaForm>) => {
    limparErro?.(['servicos', ...('servicoId' in p ? [`s${key}`] : []), ...('qtd' in p ? [`q${key}`] : []), ...('valor' in p ? [`v${key}`] : [])]);
    setLinhas((ls) => ls.map((l) => (l.key === key ? { ...l, ...p } : l)));
  };
  return (
    <>
    <p className={styles.secaoApoio}>O valor vem do catálogo, mas você pode ajustar {destino}</p>
    <div className={styles.linhasServ} data-cartoes="">
      {linhas.map((l, i) => (
        <Card
          key={l.key} title={`Serviço ${i + 1}`} headingLevel={3}
          actions={linhas.length > 1 ? (
            <Button
              type="button" variant="ghost" size="sm" iconOnly iconLeft={<Trash size={20} />} aria-label={`Remover serviço ${i + 1}`}
              onClick={() => setLinhas((ls) => ls.filter((x) => x.key !== l.key))}
            />
          ) : undefined}
        >
          <div className={`${styles.linhaServ} ${styles.resumoColado}`}>
            <Dropdown
              label="Serviço" placeholder="Escolha um serviço" searchable value={l.servicoId} error={erros[`s${l.key}`]}
              options={catalogo.map((s) => ({ value: s.id, label: s.nome, description: brl(s.valor) }))}
              onChange={(v) => mudarLinha(l.key, { servicoId: v, valor: (catalogo.find((s) => s.id === v)?.valor ?? 0).toFixed(2) })}
            />
            <div className={styles.valoresLinha}>
              <Input
                label="Quantidade" inputMode="numeric" value={l.qtd} error={erros[`q${l.key}`]}
                onChange={(e) => mudarLinha(l.key, { qtd: e.target.value.replace(/\D/g, '').slice(0, 4) })}
              />
              <Input
                label="Valor unitário" mask="currency" value={l.valor} error={erros[`v${l.key}`]}
                onValueChange={(raw) => mudarLinha(l.key, { valor: raw })} onChange={() => undefined}
              />
            </div>
            <p className={styles.subtotal}><span>Total do serviço</span><strong>{brl(totalLinha({ qtd: Number(l.qtd) || 0, valor: Number(l.valor) || 0 }))}</strong></p>
          </div>
        </Card>
      ))}
    </div>
    {erros.servicos && <p className={styles.erroGrupo} role="alert">{erros.servicos}</p>}
    <div className={styles.linkAcao}>
      <Button
        type="button" variant="ghost" size="sm" iconLeft={<Plus size={20} />}
        onClick={() => setLinhas((ls) => [...ls, { key: proximaKey.current++, servicoId: '', qtd: '1', valor: '' }])}
      >
        Adicionar outro serviço
      </Button>
    </div>
    </>
  );
}

/* ── Cadastro rápido de cliente (dentro do orçamento e da nota fiscal) ─ */

export function ClienteRapido({ aberto, onFechar, onSalvo, rotuloSalvar = 'Salvar e usar neste orçamento' }: { aberto: boolean; onFechar: () => void; onSalvo: (c: Cliente) => void; rotuloSalvar?: string }) {
  const [tipo, setTipo] = useState<TipoCliente>('PJ');
  const [doc, setDoc] = useState('');
  const [nome, setNome] = useState('');
  const [fantasia, setFantasia] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [buscando, setBuscando] = useState(false);
  const [achou, setAchou] = useState(false);

  useEffect(() => {
    setAchou(false);
    const d = onlyDigits(doc);
    if (tipo !== 'PJ' || d.length < 14 || !isValidCnpj(doc)) { setBuscando(false); return; }
    setBuscando(true);
    const t = window.setTimeout(() => {
      setBuscando(false);
      const r = CONSULTA_CNPJ[d];
      if (r) { setNome(r.razao); setFantasia(r.fantasia || ''); setAchou(true); }
    }, 900);
    return () => window.clearTimeout(t);
  }, [doc, tipo]);

  const salvar = () => {
    const e: Erros = {};
    if (tipo === 'PJ' ? !isValidCnpj(doc) : !isValidCpf(doc)) e.doc = tipo === 'PJ' ? 'Informe um CNPJ válido.' : 'Informe um CPF válido.';
    if (!nome.trim()) e.nome = tipo === 'PJ' ? 'Informe a razão social.' : 'Informe o nome completo.';
    if (email && !EMAIL.test(email)) e.email = 'Informe um e-mail válido, como nome@exemplo.com.';
    setErros(e);
    if (Object.keys(e).length) return;
    onSalvo({
      id: `novo-${Date.now()}`, tipo, documento: onlyDigits(doc), nome, fantasia: tipo === 'PJ' ? fantasia : '', email, telefone: onlyDigits(tel), cadastro: HOJE,
      nascimento: { d: '', m: '', a: '' }, endereco: { cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' }, representante: { nome: '', cpf: '' },
    });
    setDoc(''); setNome(''); setFantasia(''); setEmail(''); setTel('');
  };

  return (
    <Drawer
      open={aberto} onClose={() => { setErros({}); onFechar(); }} title="Cadastrar cliente" subtitle="Só o essencial. Você completa o resto depois, em Clientes."
      actions={(
        <>
          <Button variant="ghost" onClick={() => { setErros({}); onFechar(); }}>Cancelar</Button>
          <Button onClick={salvar}>{rotuloSalvar}</Button>
        </>
      )}
    >
      <Stack gap="md">
        <RadioButton
          name="tipo-rapido" label="Tipo de cliente" orientation="horizontal" value={tipo}
          onChange={(v) => { setTipo(v as TipoCliente); setDoc(''); setNome(''); setFantasia(''); setErros({}); }}
          options={[{ value: 'PJ', label: 'Pessoa jurídica' }, { value: 'PF', label: 'Pessoa física' }]}
        />
        {tipo === 'PJ' ? (
          <>
            <Input
              key="cnpj" label="CNPJ" mask="cnpj" inputMode="numeric" autoComplete="off" value={doc} error={erros.doc}
              helperText={buscando ? 'Buscando os dados da empresa…' : undefined}
              success={achou ? 'Encontramos os dados. Confira e corrija se precisar.' : undefined}
              onChange={(e) => { setDoc(e.target.value); setErros((x) => ({ ...x, doc: '' })); }}
            />
            <Input label="Razão social" autoComplete="off" value={nome} error={erros.nome} onChange={(e) => { setNome(e.target.value); setErros((x) => ({ ...x, nome: '' })); }} />
            <Input label="Nome fantasia" optional autoComplete="off" value={fantasia} onChange={(e) => setFantasia(e.target.value)} helperText="Se tiver, é o nome que aparece nas listas." />
          </>
        ) : (
          <>
            <Input label="Nome completo" autoComplete="off" value={nome} error={erros.nome} onChange={(e) => { setNome(e.target.value); setErros((x) => ({ ...x, nome: '' })); }} />
            <Input key="cpf" label="CPF" mask="cpf" inputMode="numeric" autoComplete="off" value={doc} error={erros.doc} onChange={(e) => { setDoc(e.target.value); setErros((x) => ({ ...x, doc: '' })); }} />
          </>
        )}
        <div className={`${styles.bloco} ${styles.blocoFinal}`}>
          <h3 className={styles.secao}>Contato</h3>
          <p className={styles.secaoApoio}>Para enviar orçamentos e notas fiscais</p>
          <Input label="E-mail" type="email" autoComplete="off" value={email} error={erros.email} onChange={(e) => { setEmail(e.target.value); setErros((x) => ({ ...x, email: '' })); }} />
          <Input label="Telefone / WhatsApp" mask="phone" autoComplete="off" value={tel} onChange={(e) => setTel(e.target.value)} />
        </div>
      </Stack>
    </Drawer>
  );
}
