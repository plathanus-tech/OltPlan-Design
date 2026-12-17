/**
 * Nova nota fiscal (NFS-e), perfil MEI. Fluxo curto: cliente → serviço → valor → revisão → emitir.
 * Estados: padrão, com erros, a partir de orçamento aprovado, emitindo, emitida, erro do provedor e bloqueio sem certificado A1.
 */
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { Certificate, CheckCircle, FileCode, FilePdf, IdentificationCard, ShareNetwork, UserPlus, XCircle } from '@phosphor-icons/react';
import {
  AddressFields, BRAZIL_STATES, Badge, Button, Card, DatePicker, Dialog, Dropdown, EmptyState, Feedback, Input, RadioButton, Skeleton, SkeletonGroup, Stack, Stepper,
  Textarea, useToast,
} from '../../../../index';
import type { Address } from '../../../../index';
import { PageHeader } from '../../Shell';
import { BotaoInfo } from '../InfoPopover';
import { brl } from '../../mock';
import { CadastroPendente } from '../CadastroPendente';
import { AjudaCertificado } from '../gestao/AjudaCertificado';
import type { RotaCtx } from '../tipos';
import { MOTIVO_ERRO, NOTAS, dataBR, selecao, type Nota } from './dados';
import { CLIENTES, CODIGO_SERVICO, Cliente, codigosDosServicos, codigosTributacao, fluxo, ORCAMENTOS, SERVICOS, documentoExibido, nomeCliente, totalOrcamento } from '../vendas/mock';
import { ClienteRapido, ServicosLinhas, type LinhaForm } from '../vendas/OrcamentoNovo';
import { AJUDA, ChaveAjuda, EMPRESA, localExigido, mesmoMunicipio, temObra } from './emissaoCompleta';
import { MUNICIPIOS_POR_UF } from './municipios';
import styles from './Financeiro.module.css';

export type EstadoNotaNova = 'padrao' | 'erros' | 'orcamento' | 'emitindo' | 'sucesso' | 'erro' | 'sem-certificado' | 'completa' | 'completa-obra' | 'completa-erros' | 'completa-fora'
  /** Corrigir uma nota rejeitada: abre a emissão com os dados dela e o motivo da prefeitura. */
  | 'corrigir'
  /** Abrem direto numa etapa, já com as anteriores preenchidas (para conferir a tela sem percorrer o fluxo). */
  | 'servico' | 'fiscal' | 'revisao' | 'completa-revisao';

const ETAPA_DO_ESTADO: Partial<Record<EstadoNotaNova, number>> = {
  servico: 1, fiscal: 2, revisao: 3, 'completa-revisao': 3, orcamento: 3,
  completa: 2, 'completa-obra': 2, 'completa-erros': 2, 'completa-fora': 2,
};
type Fase = 'form' | 'emitindo' | 'sucesso' | 'erro';

const PASSOS = [{ label: 'Cliente' }, { label: 'Serviço' }, { label: 'Fiscal' }, { label: 'Revisão' }];
/** Orçamento aprovado que chega pré-preenchido (a nota sai com os mesmos clientes e serviços). */
const ORCAMENTO = ORCAMENTOS.find((o) => o.numero === '0040')!;
const CATALOGO = SERVICOS.filter((s) => s.ativo);
const textoDe = (ls: LinhaForm[]) => ls.map((l) => SERVICOS.find((s) => s.id === l.servicoId)?.nome).filter(Boolean).join('; ');
const DATA_EXEMPLO = '2026-12-08';
/** CNO: 00.000.00000/00 (12 números). */
const mascaraCno = (v: string) => {
  const n = v.replace(/\D/g, '').slice(0, 12);
  return [n.slice(0, 2), n.slice(2, 5), n.slice(5, 10), n.slice(10)].reduce((acc, p, i) => (p ? acc + (i === 0 ? '' : i === 3 ? '/' : '.') + p : acc), '');
};

interface Dados {
  clienteId: string; linhas: LinhaForm[]; discriminacao: string; data: string; codigo: string;
  /** Emissão simples (padrão do MEI) ou completa (ISS retido, município, local da prestação e obra). */
  tipo: 'simples' | 'completa';
  retido: string; /** O serviço foi prestado na cidade da empresa? Se sim, não pede cidade nem UF. */ naCidade: 'sim' | 'nao'; munCidade: string; munUf: string; local: Address; cno: string;
}
const SEM_ENDERECO: Address = { cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' };


/** Nota rejeitada → dados da emissão (SIMULAÇÃO: o cliente e o serviço são achados pelo documento e pelo nome). */
function dadosDaNota(n: Nota): Dados {
  const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const cliente = CLIENTES.find((c) => documentoExibido(c) === n.documento) ?? CLIENTES.find((c) => norm(c.nome).includes(norm(n.tomador)) || norm(nomeCliente(c)) === norm(n.tomador)) ?? CLIENTES[0];
  const servicoId = SERVICOS.find((s) => s.nome.toLowerCase().startsWith(n.servico.toLowerCase()))?.id ?? 's2';
  return {
    clienteId: cliente.id, linhas: [{ key: 1, servicoId, qtd: '1', valor: n.valor.toFixed(2) }], discriminacao: n.servico, data: n.data, codigo: CODIGO_SERVICO[servicoId] ?? '',
    tipo: 'simples', retido: 'nao', naCidade: 'sim', munCidade: '', munUf: '', local: SEM_ENDERECO, cno: '',
  };
}

function inicial(estado: EstadoNotaNova): Dados {
  const vazio: Dados = {
    clienteId: '', linhas: [{ key: 1, servicoId: '', qtd: '1', valor: '' }], discriminacao: '', data: DATA_EXEMPLO, codigo: '',
    tipo: 'simples', retido: 'nao', naCidade: 'sim', munCidade: '', munUf: '', local: SEM_ENDERECO, cno: '',
  };
  if (estado === 'orcamento') {
    const linhas = ORCAMENTO.linhas.map((l, i) => ({ key: i + 1, servicoId: l.servicoId, qtd: String(l.qtd), valor: l.valor.toFixed(2) }));
    return { ...vazio, clienteId: ORCAMENTO.clienteId, linhas, discriminacao: textoDe(linhas), codigo: '07.02' };
  }
  if (estado.startsWith('completa') && estado !== 'completa-revisao') {
    const linhas = [{ key: 1, servicoId: 's1', qtd: '1', valor: '1800.00' }];
    const base = { ...vazio, clienteId: 'c1', linhas, discriminacao: textoDe(linhas), tipo: 'completa' as const };
    if (estado === 'completa-obra') return { ...base, discriminacao: 'Reforma da sala comercial', codigo: '07.05' };
    if (estado === 'completa-erros') return { ...base, codigo: '07.02', naCidade: 'nao' as const };
    if (estado === 'completa-fora') return { ...base, codigo: '07.01', naCidade: 'nao' as const, munUf: 'MG', munCidade: 'Belo Horizonte' };
    return { ...base, codigo: '07.01' };
  }
  if (estado === 'servico') return { ...vazio, clienteId: 'c1' };
  if (estado === 'completa-revisao') {
    const linhas = [{ key: 1, servicoId: 's1', qtd: '1', valor: '1800.00' }];
    return {
      ...vazio, clienteId: 'c1', linhas, discriminacao: 'Reforma da sala comercial', codigo: '07.05', tipo: 'completa', retido: 'nao', naCidade: 'nao', munUf: 'MG', munCidade: 'Belo Horizonte',
      local: { cep: '30130-010', street: 'Avenida Afonso Pena', number: '1500', complement: 'Sala 12', neighborhood: 'Centro', city: 'Belo Horizonte', state: 'MG' }, cno: '123456789012',
    };
  }
  if (estado === 'sucesso' || estado === 'erro' || estado === 'emitindo' || estado === 'fiscal' || estado === 'revisao') {
    const linhas = [{ key: 1, servicoId: 's1', qtd: '1', valor: '1800.00' }];
    return { ...vazio, clienteId: 'c1', linhas, discriminacao: textoDe(linhas), codigo: '07.02' };
  }
  return vazio;
}

export function NotaNova(props: { ctx: RotaCtx; estado?: EstadoNotaNova }) {
  if (props.ctx.pendentes?.includes('empresa')) {
    return <CadastroPendente ctx={props.ctx} titulo="Nova nota fiscal" icone={<IdentificationCard size={40} />} tituloAviso="Faltam os dados do MEI para emitir notas" descricao="Para emitir notas fiscais precisamos confirmar o CNPJ e os dados da sua empresa. Leva só um minuto: conferimos o CNPJ e você só confirma." />;
  }
  return <NotaNovaForm {...props} />;
}

function NotaNovaForm({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoNotaNova }) {
  const { show } = useToast();
  // Corrigir nota rejeitada: lê uma vez qual nota é e limpa o pedido
  const [correcao] = useState(() => { const id = estado === 'corrigir' ? 'n8' : selecao.corrigirId; if (estado !== 'corrigir') selecao.corrigirId = undefined; return id ? NOTAS.find((x) => x.id === id) : undefined; });
  const rascunho = useRef(estado === 'padrao' && !correcao ? (fluxo.rascunhoNota as { d: Dados; etapa: number } | null) : null);
  // Corrigir: tudo numa página só, já preenchido, para ir direto ao campo que a prefeitura apontou
  const todas = !!correcao;
  const [etapa, setEtapa] = useState(rascunho.current?.etapa ?? (ETAPA_DO_ESTADO[estado] ?? 0));
  const [ajuda, setAjuda] = useState<ChaveAjuda | null>(null);
  const [fase, setFase] = useState<Fase>(estado === 'emitindo' ? 'emitindo' : estado === 'sucesso' ? 'sucesso' : estado === 'erro' ? 'erro' : 'form');
  const [d, setD] = useState<Dados>(() => rascunho.current?.d ?? (correcao ? dadosDaNota(correcao) : inicial(estado)));
  useEffect(() => { fluxo.rascunhoNota = null; }, []);
  const [erros, setErros] = useState<Record<string, string>>({});
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  const [extras, setExtras] = useState<Cliente[]>([]);
  const [drawer, setDrawer] = useState(false);
  const editada = useRef(estado === 'orcamento' || !!rascunho.current || !!correcao);
  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => { setD((s) => ({ ...s, [k]: v })); setErros((e) => ({ ...e, [k]: '' })); };
  // A descrição acompanha os serviços escolhidos, até a pessoa editar o texto.
  const setLinhas: Dispatch<SetStateAction<LinhaForm[]>> = (u) => {
    setD((x) => { const novas = typeof u === 'function' ? u(x.linhas) : u; return { ...x, linhas: novas, discriminacao: editada.current ? x.discriminacao : textoDe(novas) }; });
    setErros((e) => ({ ...e, servicos: '' }));
  };

  const todosClientes = [...CLIENTES, ...extras];
  const tomador = todosClientes.find((t) => t.id === d.clienteId);
  const total = totalOrcamento(d.linhas.map((l) => ({ qtd: Number(l.qtd) || 0, valor: Number(l.valor) || 0 })));
  const servicosTexto = d.linhas.map((l) => { const s = SERVICOS.find((x) => x.id === l.servicoId); return s ? `${l.qtd}× ${s.nome}` : ''; }).filter(Boolean).join('; ');

  const validar = (e: number): Record<string, string> => {
    const r: Record<string, string> = {};
    if (e === 0 && !d.clienteId) r.tomador = 'Escolha o cliente que vai receber a nota.';
    if (e === 1) {
      if (d.linhas.length === 0) r.servicos = 'Adicione pelo menos um serviço.';
      d.linhas.forEach((l) => {
        if (!l.servicoId) r[`s${l.key}`] = 'Escolha o serviço.';
        if (!(Number(l.qtd) >= 1)) r[`q${l.key}`] = 'Informe a quantidade (mínimo 1).';
        if (!(Number(l.valor) > 0)) r[`v${l.key}`] = 'Informe um valor maior que zero.';
      });
      if (!d.discriminacao.trim()) r.discriminacao = 'Descreva o serviço que aparece na nota.';
    }
    if (e === 2) {
      if (!d.data) r.data = 'Informe a data em que o serviço foi prestado.';
      if (!d.codigo) r.codigo = 'Escolha o código de tributação.';
      if (d.tipo === 'completa') {
        if (d.naCidade === 'nao') {
          if (!d.munUf) r.munUf = 'Escolha a UF.';
          else if (!d.munCidade) r.municipio = 'Escolha a cidade.';
        }
        if (localExigido(d.codigo)) {
          if (d.local.cep.replace(/\D/g, '').length !== 8) r.localCep = 'Informe o CEP do local onde o serviço foi feito.';
          else if (!d.local.street.trim() || !d.local.number.trim()) r.localCep = 'Complete a rua e o número do local.';
        }
        if (temObra(d.codigo) && d.cno.replace(/\D/g, '').length !== 12) r.cno = 'Informe os 12 números do CNO da obra.';
      }
    }
    return r;
  };

  /** Guarda o que a pessoa já preencheu e leva a pergunta pronta; a assistente tem um botão para voltar aqui. */
  // Código de tributação: vem do cadastro dos serviços escolhidos; refaz se os serviços mudarem
  const idsServicos = d.linhas.map((l) => l.servicoId).filter(Boolean);
  const sugeridos = codigosDosServicos(idsServicos);
  const chaveSugestao = useRef(d.codigo ? idsServicos.join() : ''); // já veio com código (ex.: do orçamento)
  useEffect(() => {
    if (etapa !== 2 || !idsServicos.length || chaveSugestao.current === idsServicos.join()) return undefined;
    chaveSugestao.current = idsServicos.join();
    set('codigo', sugeridos[0] ?? '');
    return undefined;
  }, [etapa]); // eslint-disable-line react-hooks/exhaustive-deps

  const avisoCampos = () => show({ type: 'error', message: 'Falta preencher alguns campos. Confira os que estão marcados.' });
  useEffect(() => { if (estado === 'erros' || estado === 'completa-erros') { setErros({ ...validar(0), ...validar(1), ...validar(2) }); avisoCampos(); } }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Ao trocar de etapa ou de fase, o foco vai para o título.
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    titulo.current?.focus();
  }, [etapa, fase]);

  // Emissão: no fluxo interativo, o provedor responde depois de alguns instantes.
  useEffect(() => {
    if (fase !== 'emitindo' || estado === 'emitindo') return;
    const t = window.setTimeout(() => setFase('sucesso'), 2200);
    return () => window.clearTimeout(t);
  }, [fase, estado]);

  const continuar = () => {
    const e = validar(etapa);
    setErros(e);
    if (Object.keys(e).length === 0) setEtapa((x) => x + 1);
    else avisoCampos();
  };
  const emitir = () => {
    const e = { ...validar(0), ...validar(1), ...validar(2) };
    setErros(e);
    if (Object.keys(e).length === 0) setFase('emitindo');
    else avisoCampos();
  };
  const baixar = (tipo: 'PDF' | 'XML') => show({ type: 'success', message: `${tipo} da nota baixado.` });
  const compartilhar = async () => {
    try {
      if (!navigator.share) throw new Error('indisponivel');
      await navigator.share({ title: 'Nota fiscal de serviço', text: 'Segue a nota fiscal de serviço.' });
    } catch {
      show({ type: 'info', message: 'Seu aparelho não abriu o compartilhamento. Baixe o PDF e envie pelo app que preferir.' });
    }
  };

  /* ---- Bloqueio: sem certificado digital A1 ---- */
  if (estado === 'sem-certificado') {
    return (
      <>
        <PageHeader titulo="Nova nota fiscal" />
        <div className={styles.coluna}>
          <Card padding="lg">
            <EmptyState
              icon={<Certificate size={40} />}
              title="Falta o certificado digital para emitir notas"
              description="A nota fiscal precisa ser assinada com o certificado digital A1 da sua empresa (um arquivo do tipo .pfx). Cadastre o certificado uma vez e as próximas notas saem sem pedir de novo."
              headingLevel={2}
              action={(
                <div className={styles.acoesCentro}>
                  <Button onClick={() => ctx.ir('certificado')}>Cadastrar certificado digital</Button>
                  <AjudaCertificado ctx={ctx} rotaAtual="nota-nova" rotuloVoltar="Voltar para a nota fiscal" comTexto />
                  <Button variant="ghost" onClick={() => ctx.ir('empresa')}>Ver dados da empresa</Button>
                </div>
              )}
            />
          </Card>
        </div>
      </>
    );
  }

  /* ---- Emitindo ---- */
  if (fase === 'emitindo') {
    return (
      <>
        <PageHeader titulo="Nova nota fiscal" />
        <div className={styles.coluna}>
          <Card padding="lg">
            <Stack gap="lg">
              <div>
                <h2 className={styles.secao} tabIndex={-1} ref={titulo}>Emitindo sua nota</h2>
                <p className={styles.apoio} role="status">Estamos enviando sua nota fiscal para a prefeitura. Isso pode levar alguns instantes. Mantenha o aplicativo aberto até a conclusão.</p>
              </div>
              <SkeletonGroup label="Emitindo a nota">
                <Stack gap="sm"><Skeleton variant="text" lines={3} /><Skeleton variant="rect" height={56} /></Stack>
              </SkeletonGroup>
            </Stack>
          </Card>
        </div>
      </>
    );
  }

  /* ---- Sucesso ---- */
  if (fase === 'sucesso') {
    return (
      <>
        <PageHeader titulo="Nota emitida" />
        <div className={styles.coluna} data-cartoes>
          <section className={styles.comprovante} aria-labelledby="comprovante-titulo">
            <header className={styles.comprovanteTopo}>
              <span className={styles.comprovanteIcone} aria-hidden="true"><CheckCircle size={24} weight="fill" /></span>
              <div>
                <h2 id="comprovante-titulo" className={styles.comprovanteTitulo} tabIndex={-1} ref={titulo}>Nota nº 000129</h2>
                <p className={styles.comprovanteApoio} role="status">Autorizada pela prefeitura · PDF e XML salvos no OltPlan</p>
              </div>
            </header>
            <dl className={styles.comprovanteDados}>
              <div><dt>Situação</dt><dd><Badge status="success">Autorizada</Badge></dd></div>
              <div><dt>Data</dt><dd>{dataBR(d.data)}</dd></div>
              <div className={styles.comprovanteCheia}><dt>Cliente</dt><dd>{tomador ? nomeCliente(tomador) : ''}</dd></div>
              <div className={styles.comprovanteCheia}><dt>Serviços</dt><dd>{servicosTexto}</dd></div>
              <div className={styles.comprovanteCheia}><dt>Valor</dt><dd className={styles.comprovanteValor}>{brl(total)}</dd></div>
            </dl>
          </section>
          <Card title="Arquivos da nota" subtitle="Guardados no OltPlan, prontos para baixar." padding="lg">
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
          </Card>
        </div>
      </>
    );
  }

  /* ---- Erro de emissão ---- */
  if (fase === 'erro') {
    return (
      <>
        <PageHeader titulo="Nova nota fiscal" />
        <div className={styles.coluna}>
          <Card padding="lg">
            <Stack gap="lg">
            <div className={styles.falha} role="alert">
              <span className={styles.falhaIcone} aria-hidden="true"><XCircle size={40} weight="fill" /></span>
              <h2 className={styles.secao} tabIndex={-1} ref={titulo}>Não foi possível emitir a nota</h2>
              <p className={styles.apoio}>Nada foi emitido e nenhum valor entrou no seu faturamento.</p>
              <p className={styles.falhaMotivo}><strong>Motivo informado pela prefeitura:</strong> {MOTIVO_ERRO}</p>
            </div>
            <div className={styles.acoesFalha}>
              <Button variant="secondary" onClick={() => setFase('emitindo')}>Tentar de novo</Button>
              <Button onClick={() => { setEtapa(2); setFase('form'); }}>Corrigir os dados</Button>
            </div>
            </Stack>
          </Card>
        </div>
      </>
    );
  }

  /** Botão "i" ao lado do rótulo: abre a explicação num diálogo (no celular, de baixo para cima). */
  const botaoAjuda = (chave: ChaveAjuda, rotulo: string) => (
    <BotaoInfo nome={rotulo} aria-label={rotulo} aria-haspopup="dialog" onClick={() => setAjuda(chave)} />
  );
  const textoAjuda = ajuda ? AJUDA[ajuda] : null;
  const cidadeDaPrestacao = d.naCidade === 'sim' ? EMPRESA : { cidade: d.munCidade, uf: d.munUf };
  const cepOutraCidade = !!d.local.city && !!d.local.state && !!cidadeDaPrestacao.cidade && !mesmoMunicipio({ cidade: d.local.city, uf: d.local.state }, cidadeDaPrestacao);

  /* ---- Formulário em etapas ---- */
  const apoios = ['Escolha entre os clientes que você já cadastrou.', 'Escolha no catálogo e confira o texto que vai na nota.', 'Data do serviço e informações do imposto.', 'Confira tudo antes de emitir. Depois de emitida, cancelar depende da prefeitura.'];
  const titulos = ['Para quem é a nota?', 'Qual serviço você prestou?', 'Data e informações fiscais', 'Revise e emita'];
  const cab = (i: number) => (todas ? <h2 className={styles.secao}>{['Cliente', 'Serviço', 'Data e informações fiscais'][i]}</h2> : null);

  return (
    <>
      <PageHeader titulo={estado === 'orcamento' ? 'Emitir nota do orçamento' : correcao ? 'Corrigir nota' : 'Nova nota fiscal'} />
      <div className={styles.coluna}>
        {correcao && (
          <Feedback
            type="error" title="A prefeitura rejeitou esta nota"
            message={`${correcao.motivoRejeicao ? `Motivo informado: ${correcao.motivoRejeicao} ` : ''}Corrija o que for preciso e emita de novo. Você pode editar qualquer campo`}
          />
        )}
        <Card padding="lg">
          <Stack gap="lg">
            {!todas && <Stepper steps={PASSOS} current={etapa} onStepClick={(i) => setEtapa(i)} />}
            {!todas && (
              <div>
                <h2 className={styles.secao} tabIndex={-1} ref={titulo}>{titulos[etapa]}</h2>
                <p className={styles.apoio}>{apoios[etapa]}</p>
              </div>
            )}

            {(todas || etapa === 0) && (
              <Stack gap="md">
                {cab(0)}
                <Dropdown
                  label="Cliente" placeholder="Escolha um cliente" searchable emptyText="Nenhum cliente encontrado" valueDescriptionBelow
                  options={todosClientes.filter((t) => t.ativo !== false || t.id === d.clienteId).map((t) => ({ value: t.id, label: nomeCliente(t), description: documentoExibido(t) }))}
                  value={d.clienteId} error={erros.tomador}
                  onChange={(v) => { set('clienteId', v); setErros((e) => ({ ...e, tomador: '' })); }}
                />
                <div><Button type="button" variant="ghost" size="sm" iconLeft={<UserPlus size={20} />} onClick={() => setDrawer(true)}>Cadastrar novo cliente</Button></div>
              </Stack>
            )}

            {(todas || etapa === 1) && (
              <Stack gap="md">
                {cab(1)}
                <ServicosLinhas linhas={d.linhas} setLinhas={setLinhas} catalogo={CATALOGO} erros={erros} destino="nesta nota" limparErro={(ks) => setErros((e) => { const n = { ...e }; ks.forEach((k) => { n[k] = ''; }); return n; })} />
                <dl className={styles.resumo}><div><dt>Total da nota</dt><dd>{brl(total)}</dd></div></dl>
                <Textarea
                  label="Descrição na nota" value={d.discriminacao} error={erros.discriminacao} rows={4}
                  helperText="Este texto aparece para o seu cliente na nota."
                  onChange={(e) => { editada.current = true; set('discriminacao', e.target.value); }}
                />
              </Stack>
            )}

            {(todas || etapa === 2) && (
              <Stack gap="md">
                {cab(2)}
                <DatePicker label="Data do serviço" value={d.data} error={erros.data} max={DATA_EXEMPLO} onChange={(v) => set('data', v)} />
                <Dropdown
                  label="Código de tributação" searchable searchPlaceholder="Buscar por nome ou código" placeholder="Escolha o código" options={codigosTributacao(d.codigo)} value={d.codigo} error={erros.codigo}
                  helperText={d.codigo && sugeridos.includes(d.codigo) ? 'Vem do cadastro dos serviços' : undefined}
                  onChange={(v) => set('codigo', v)}
                />
                {sugeridos.length > 1 && (
                  <Feedback type="warning" title="Os serviços desta nota têm códigos diferentes" message="Uma nota fiscal leva um código só. Escolha o código do serviço principal ou emita uma nota para cada serviço" />
                )}
                {idsServicos.length > 0 && (
                  <div className={styles.codigosServicos}>
                    <h3 className={styles.codigosTitulo}>Código de cada serviço</h3>
                    <dl className={styles.resumo}>
                      {d.linhas.filter((l) => l.servicoId).map((l) => {
                        const s = SERVICOS.find((x) => x.id === l.servicoId);
                        return <div key={l.key}><dt>{s?.nome}</dt><dd>{CODIGO_SERVICO[l.servicoId] ?? 'Sem tipo de serviço no cadastro'}</dd></div>;
                      })}
                    </dl>
                  </div>
                )}
                <RadioButton
                  name="tipo" label="Tipo de emissão" value={d.tipo} labelAction={botaoAjuda('tipo', 'Quando usar a emissão completa')}
                  onChange={(v) => set('tipo', v as Dados['tipo'])}
                  options={[
                    { label: 'Simples', value: 'simples', description: 'Serve para a maioria das notas de MEI' },
                    { label: 'Completa', value: 'completa', description: 'ISS retido, serviço em outra cidade ou obra' },
                  ]}
                />
                {d.tipo === 'completa' && (
                  <section className={styles.completa} aria-labelledby="completa-titulo">
                    <h3 id="completa-titulo" className={styles.codigosTitulo}>Dados da emissão completa</h3>
                    <RadioButton
                      name="retido" label="O seu cliente retém o imposto (ISS) na fonte?" orientation="horizontal" value={d.retido}
                      labelAction={botaoAjuda('retido', 'O que é ISS retido na fonte')}
                      onChange={(v) => set('retido', v)}
                      options={[{ label: 'Não', value: 'nao' }, { label: 'Sim', value: 'sim' }]}
                    />
                    <RadioButton
                      name="naCidade" label={`O serviço foi prestado em ${EMPRESA.cidade}/${EMPRESA.uf}, a cidade da sua empresa?`} orientation="horizontal" value={d.naCidade}
                      labelAction={botaoAjuda('municipio', 'Sobre a cidade da prestação')}
                      onChange={(v) => set('naCidade', v as Dados['naCidade'])}
                      options={[{ label: 'Sim', value: 'sim' }, { label: 'Não', value: 'nao' }]}
                    />
                    {d.naCidade === 'nao' && (
                      <div className={styles.municipio}>
                        <Dropdown
                          label="UF" searchable placeholder="UF" emptyText="Nenhuma UF"
                          options={BRAZIL_STATES}
                          value={d.munUf} error={erros.munUf}
                          onChange={(v) => { setD((s) => ({ ...s, munUf: v, munCidade: s.munUf === v ? s.munCidade : '' })); setErros((e) => ({ ...e, munUf: '', municipio: '' })); }}
                        />
                        <Dropdown
                          label="Cidade" searchable searchPlaceholder="Buscar cidade" emptyText="Nenhuma cidade encontrada" disabled={!d.munUf}
                          placeholder={d.munUf ? 'Escolha a cidade' : 'Escolha a UF primeiro'}
                          options={(MUNICIPIOS_POR_UF[d.munUf] ?? []).map((m) => ({ value: m, label: m }))}
                          value={d.munCidade} error={erros.municipio} onChange={(v) => set('munCidade', v)}
                        />
                      </div>
                    )}
                    {localExigido(d.codigo) && (
                      <div role="group" aria-labelledby="local-titulo" className={styles.grupoCampos}>
                        <div className={styles.grupoTitulos}>
                          <div className={styles.grupoTopo}>
                            <h4 id="local-titulo" className={styles.codigosTitulo}>Local da prestação</h4>
                            {botaoAjuda('local', 'Quando o local da prestação é pedido')}
                          </div>
                          <p className={styles.apoio}>Este tipo de serviço é cobrado no local onde foi feito, por isso a prefeitura pede o endereço</p>
                        </div>
                        <AddressFields
                          hideCityState value={d.local} errors={erros.localCep ? { cep: erros.localCep } : undefined}
                          onChange={(a) => { set('local', a); setErros((e) => ({ ...e, localCep: '' })); }}
                        />
                        {cepOutraCidade && (
                          <Feedback type="warning" title="Este CEP é de outra cidade" message={`O CEP é de ${d.local.city}/${d.local.state}, mas a cidade da prestação é ${cidadeDaPrestacao.cidade}/${cidadeDaPrestacao.uf}. Confira os dois`} />
                        )}
                      </div>
                    )}
                    {temObra(d.codigo) && (
                      <div role="group" aria-labelledby="obra-titulo" className={styles.grupoCampos}>
                        <div className={styles.grupoTitulos}>
                        <div className={styles.grupoTopo}>
                          <h4 id="obra-titulo" className={styles.codigosTitulo}>Dados da obra</h4>
                          {botaoAjuda('obra', 'Sobre os dados da obra')}
                        </div>
                        <p className={styles.apoio}>Aparece porque o código do serviço é de construção civil</p>
                        </div>
                        <Input
                          label="CNO da obra" inputMode="numeric" placeholder="00.000.00000/00" value={d.cno} error={erros.cno}
                          helperText="Número do Cadastro Nacional de Obras, com 12 números. Peça ao dono da obra"
                          onChange={(e) => set('cno', mascaraCno(e.target.value))}
                        />
                      </div>
                    )}
                  </section>
                )}
              </Stack>
            )}

            {etapa === 3 && (
              <Stack gap="md">
                <dl className={styles.resumo}>
                  <div><dt>Cliente</dt><dd>{tomador ? nomeCliente(tomador) : ''}</dd></div>
                  <div><dt>Serviços</dt><dd>{servicosTexto}</dd></div>
                  <div><dt>Descrição</dt><dd>{d.discriminacao}</dd></div>
                  <div><dt>Valor total</dt><dd>{brl(total)}</dd></div>
                  <div><dt>Data do serviço</dt><dd>{dataBR(d.data)}</dd></div>
                  <div><dt>Código de tributação</dt><dd>{d.codigo}</dd></div>
                  <div><dt>Tipo de emissão</dt><dd>{d.tipo === 'completa' ? 'Completa' : 'Simples'}</dd></div>
                  {d.tipo === 'completa' && (
                    <>
                      <div><dt>Imposto retido pelo cliente</dt><dd>{d.retido === 'sim' ? 'Sim' : 'Não'}</dd></div>
                      <div><dt>Cidade da prestação</dt><dd>{cidadeDaPrestacao.cidade}/{cidadeDaPrestacao.uf}</dd></div>
                      {localExigido(d.codigo) && <div><dt>Local da prestação</dt><dd>{[d.local.street, d.local.number, d.local.neighborhood].filter(Boolean).join(', ')}</dd></div>}
                      {temObra(d.codigo) && <div><dt>CNO da obra</dt><dd>{d.cno}</dd></div>}
                    </>
                  )}
                </dl>
              </Stack>
            )}

            <div className={`${styles.acoes} ${todas ? '' : styles.acoesEtapas}`}>
              {!todas && (etapa > 0 ? <Button type="button" variant="ghost" onClick={() => setEtapa(etapa - 1)}>Voltar</Button> : <Button type="button" variant="ghost" onClick={() => ctx.ir('notas')}>Cancelar</Button>)}
              {!todas && (etapa < 3 ? <Button type="button" onClick={continuar}>Continuar</Button> : <Button type="button" onClick={emitir}>Emitir nota</Button>)}
              {todas && <Button type="button" onClick={emitir}>Emitir nota corrigida</Button>}
              {todas && <Button type="button" variant="ghost" onClick={() => ctx.ir('notas')}>Cancelar</Button>}
            </div>
          </Stack>
        </Card>
      </div>
      <Dialog open={!!ajuda} onClose={() => setAjuda(null)} title={textoAjuda?.titulo ?? ''} sheet size="sm">
        {textoAjuda && (
          <div className={styles.ajuda}>
            {textoAjuda.paragrafos.map((p) => <p key={p}>{p}</p>)}
            {'itens' in textoAjuda && <ul>{textoAjuda.itens.map((i) => <li key={i}>{i}</li>)}</ul>}
            {'fim' in textoAjuda && <p>{textoAjuda.fim}</p>}
          </div>
        )}
      </Dialog>
      <ClienteRapido
        aberto={drawer} onFechar={() => setDrawer(false)} rotuloSalvar="Salvar e usar nesta nota"
        onSalvo={(cl) => {
          setExtras((x) => [...x, cl]); set('clienteId', cl.id); setDrawer(false);
          show({ type: 'success', message: 'Cliente cadastrado e escolhido nesta nota.' });
        }}
      />
    </>
  );
}
