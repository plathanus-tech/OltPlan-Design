/**
 * Colaboradores (RF801): lista, cadastro e detalhe. Serve ao MEI (título "Equipe", no máximo 1 colaborador ativo)
 * e ao empregador doméstico CPF (título "Folha de pagamento").
 */
import { useState } from 'react';
import { ArrowCounterClockwise, ArrowsClockwise, CalendarX, DownloadSimple, Eye, MapPin, PencilSimple, Plus, Trash, UsersThree, UserPlus, UserMinus } from '@phosphor-icons/react';
import { Badge, Button, Card, EmptyState, Feedback, Skeleton, SkeletonGroup, Stack, Tab, Table, Tooltip, useToast, type TableColumn } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { brl } from '../../mock';
import { CadastroPendente } from '../CadastroPendente';
import type { RotaCtx } from '../tipos';
import { ListaDependentes, NovoColaboradorPassos } from './ColaboradorNovo';
import {
  CATEGORIAS, ESTADO_CIVIL, GRAU_INSTRUCAO, INDICATIVO_ADMISSAO, MOTIVOS_AFASTAMENTO, NATUREZA_ATIVIDADE, PAISES, RACA_COR, REGIME_JORNADA, REGIME_PREVIDENCIARIO, SEXO,
  TIPO_ADMISSAO, TIPO_JORNADA, rotuloDe,
} from './esocial';
import {
  Colaborador, COMPETENCIAS, afastamentoDe, colaboradorAberto, colaboradoresDoPerfil, definirSituacao, ROTULO_VINCULO, selecao, STATUS_SITUACAO, useSituacoes,
  type Dependente, type Situacao, type Vinculo,
} from './mock';
import { dataBr, useFocoTitulo } from './util';
import { ExcluirRemuneracao, RecuperarRemuneracao } from './ExcluirRemuneracao';
import { COMPETENCIA_VIGENTE, type ModoDetalhe, abrirDetalheFolha, excluirRemuneracao, reabrirFolha, remuneracaoDe, remuneracaoExcluida, situacaoFolha, totais, tituloCompetencia } from './folhaDados';
import { DialogRetorno } from './Retorno';
import { TAG_ESOCIAL, useEsocial } from './esocialVinculo';
import { AvisoEsocial, AvisoEsocialDois, VincularEsocial } from './VincularEsocial';
import { CartaoRegistro, EsqueletoRegistros, LinhaApoio, LinhaTitulo, LinhaValor, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';
import lista from '../ListaCards.module.css';
import styles from './Gestao.module.css';

const tituloModulo = (_soEmpregador: boolean) => 'Equipe';
const ehSoEmpregador = (ctx: RotaCtx) => !ctx.perfis.includes('mei');
const temAmbos = (ctx: RotaCtx) => ctx.perfis.includes('mei') && ctx.perfis.includes('empregador');
/** Cor do selo de vínculo (só aparece para quem tem MEI e empregador). */
const STATUS_VINCULO = { mei: { label: ROTULO_VINCULO.mei, status: 'info' }, domestico: { label: ROTULO_VINCULO.domestico, status: 'neutral' } } as const;

/* ---------------------------------------------------------------- Lista */

export type EstadoLista = 'padrao' | 'vazio' | 'carregando' | 'erro';

type LinhaLista = { id: string; nome: string; funcao: string; admissao: string; salario: string; status: Situacao; vinculo: Vinculo; esocial: keyof typeof TAG_ESOCIAL };

export function Colaboradores({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoLista }) {
  const soEmp = ehSoEmpregador(ctx);
  const ambos = temAmbos(ctx);
  const celular = useCompacto();
  const situacaoDe = useSituacoes();
  const esocial = useEsocial();
  const [vincular, setVincular] = useState<Vinculo | null>(null);
  const { show } = useToast();
  const [retornoDe, setRetornoDe] = useState<string | null>(null);
  const colabs = estado === 'vazio' ? [] : colaboradoresDoPerfil(ctx.perfis);
  // O limite de 1 colaborador ativo vale para quem só tem MEI (quem foi desligado não conta); com os dois perfis o novo colaborador pode ser doméstico
  const limiteMei = !soEmp && !ambos && colabs.filter((x) => situacaoDe(x.id) !== 'inativo').length >= 1;
  const ir = (rota: string, id: string) => { selecao.id = id; ctx.ir(rota); };
  const abrir = (id: string) => ir('colaborador-detalhe', id);
  /** Ações do cartão: quem está ativo pode ser afastado; quem está afastado volta ao trabalho; quem foi desligado só tem os detalhes. */
  const acoesDe = (id: string) => {
    const s = situacaoDe(id);
    return [
      { rotulo: 'Ver detalhes', icone: <Eye size={20} />, onClick: () => abrir(id) },
      ...(s === 'ativo' ? [{ rotulo: 'Registrar afastamento', icone: <CalendarX size={20} />, onClick: () => ir('colaborador-afastamento', id) }] : []),
      ...(s === 'afastado' ? [{ rotulo: 'Registrar retorno ao trabalho', icone: <ArrowCounterClockwise size={20} />, onClick: () => setRetornoDe(id) }] : []),
      ...(s !== 'inativo' ? [{ rotulo: 'Desligar colaborador', icone: <UserMinus size={20} />, onClick: () => ir('colaborador-desligamento', id) }] : []),
    ];
  };
  const linhas: LinhaLista[] = colabs.map((c) => ({
    id: c.id, nome: c.nome, funcao: c.funcao, admissao: dataBr(c.admissao), salario: brl(c.salario), status: situacaoDe(c.id), vinculo: c.vinculo, esocial: esocial.estado(c.vinculo),
  }));
  // A coluna e a tag do eSocial aparecem sempre, inclusive para quem já está vinculado; a faixa de aviso só enquanto falta vincular
  const vincPendentes = (['mei', 'domestico'] as Vinculo[]).filter((v) => linhas.some((l) => l.vinculo === v && l.esocial !== 'confirmado'));
  const doisPendentes = ambos && vincPendentes.length === 2 && vincPendentes.every((v) => esocial.estado(v) === 'pendente');
  // Lista vazia: não há colaborador para carregar a faixa, então o aviso do prazo e o botão de vincular vão dentro da própria tela vazia
  const vinculosDoPerfil: Vinculo[] = [...(ctx.perfis.includes('mei') ? ['mei' as const] : []), ...(ctx.perfis.includes('empregador') ? ['domestico' as const] : [])];
  const vazioPendentes = vinculosDoPerfil.filter((v) => esocial.estado(v) === 'pendente' || esocial.estado(v) === 'rejeitado');
  const textoVazio = 'Cadastre seu colaborador para gerenciar a folha de pagamento e as guias pelo OltPlan.'
    + (vazioPendentes.length ? ' Antes, vincule seu cadastro ao eSocial para permitir o envio das informações.' : '');
  const ROTULO_VINCULAR: Record<Vinculo, string> = { mei: 'Vincular cadastro MEI', domestico: 'Vincular pessoa física' };
  // Hierarquia: o aviso do prazo é secundário, "Cadastrar colaborador" é a ação principal e as vinculações (só as que faltam) ficam agrupadas abaixo, em outline
  const acaoVazio = (
    <div className={styles.vazioAcoes}>
      <div className={styles.vazioAviso}>
        <Feedback type="info" title="Atenção ao prazo de admissão" message="O registro do colaborador deve ser enviado ao eSocial até o dia anterior ao início das atividades." />
      </div>
      <Button iconLeft={<UserPlus size={18} />} className={styles.vazioPrincipal} onClick={() => ctx.ir('colaborador-novo')}>Cadastrar colaborador</Button>
      {vazioPendentes.length > 0 && (
        <div className={styles.vazioVincular} role="group" aria-labelledby="vazio-vincular">
          <p id="vazio-vincular" className={styles.vazioVincularTitulo}>{vazioPendentes.length > 1 ? 'Vincule seus cadastros ao eSocial' : 'Vincule seu cadastro ao eSocial'}</p>
          <div className={styles.vazioVincularBotoes}>
            {vazioPendentes.map((v) => <Button key={v} variant="outline" size="sm" onClick={() => setVincular(v)}>{ROTULO_VINCULAR[v]}</Button>)}
          </div>
        </div>
      )}
    </div>
  );
  const novo = (
    <Button iconLeft={<Plus size={18} />} disabled={limiteMei} aria-describedby={limiteMei ? 'aviso-limite' : undefined} onClick={() => ctx.ir('colaborador-novo')}>
      Novo colaborador
    </Button>
  );

  return (
    <>
      <PageHeader
        titulo={tituloModulo(soEmp)}
        apoio={ambos ? 'Quem trabalha para o seu MEI e para você, a folha de cada mês e as guias' : soEmp ? 'Quem trabalha para você, a folha de cada mês e as guias.' : 'Seu colaborador, a folha de cada mês e as guias.'}
        acoes={linhas.length > 0 && estado !== 'erro' ? novo : undefined}
      />
      <div className={styles.colunaLarga}>
        {limiteMei && (
          <div id="aviso-limite">
            <Feedback
              type="info" title="Você já tem 1 colaborador"
              message="O MEI pode ter apenas 1 colaborador ativo por vez. Por isso o botão de novo colaborador está indisponível."
            />
          </div>
        )}
        {estado === 'padrao' && (doisPendentes
          ? <AvisoEsocialDois onAbrir={setVincular} />
          : vincPendentes.map((v) => <AvisoEsocial key={v} estado={esocial.estado(v)} empregador={ambos ? ROTULO_VINCULO[v] : undefined} onAbrir={() => setVincular(v)} />))}
        {estado === 'erro' ? (
          <Feedback
            type="error" title="Não conseguimos carregar os colaboradores"
            message="Confira sua conexão e tente de novo."
            link={{ label: 'Tentar de novo', onClick: () => ctx.ir('colaboradores') }}
          />
        ) : (
          !celular ? (
            <Table<LinhaLista>
              title="Colaboradores"
              caption="Colaboradores cadastrados"
              loading={estado === 'carregando'}
              loadingRows={3}
              emptyVariant="no-records"
              empty={{
                icon: <UsersThree size={32} />,
                title: 'Nenhum colaborador cadastrado',
                description: textoVazio,
                action: acaoVazio,
              }}
              columns={[
                { key: 'nome', label: 'Nome', card: 'title' },
                { key: 'funcao', label: 'Função' },
                ...(ambos ? [{ key: 'vinculo', label: 'Empregador', type: 'badge', statusMap: STATUS_VINCULO } satisfies TableColumn<LinhaLista>] : []),
                { key: 'admissao', label: 'Admissão' },
                { key: 'salario', label: 'Salário base', align: 'right' },
                { key: 'status', label: 'Situação', type: 'badge', statusMap: STATUS_SITUACAO },
                { key: 'esocial', label: 'eSocial', type: 'badge', statusMap: TAG_ESOCIAL },
                {
                  key: 'id', label: 'Ações', type: 'actions',
                  actionItems: [
                    { icon: <Eye size={18} />, label: 'Ver detalhes', onClick: (row) => abrir(row.id) },
                    { icon: <CalendarX size={18} />, label: 'Registrar afastamento', hidden: (row) => row.status !== 'ativo', onClick: (row) => ir('colaborador-afastamento', row.id) },
                    { icon: <ArrowCounterClockwise size={18} />, label: 'Registrar retorno ao trabalho', hidden: (row) => row.status !== 'afastado', onClick: (row) => setRetornoDe(row.id) },
                    { icon: <UserMinus size={18} />, label: 'Desligar colaborador', hidden: (row) => row.status === 'inativo', onClick: (row) => ir('colaborador-desligamento', row.id) },
                  ],
                },
              ]}
              rows={linhas}
            />
          ) : estado === 'carregando' ? (
            <EsqueletoRegistros quantidade={3} label="Carregando colaboradores" />
          ) : linhas.length === 0 ? (
            <EmptyState
              variant="no-records" icon={<UsersThree size={32} />} title="Nenhum colaborador cadastrado"
              description={textoVazio}
              action={acaoVazio}
            />
          ) : (
            <ListaRegistros label="Colaboradores cadastrados">
              {linhas.map((l) => (
                <CartaoRegistro
                  key={l.id} href="#colaborador-detalhe" onAbrir={() => abrir(l.id)}
                  menu={<MenuAcoes rotulo={`Ações de ${l.nome}`} acoes={acoesDe(l.id)} />}
                >
                  <LinhaTitulo titulo={l.nome} />
                  <span className={lista.grupo}>
                    <LinhaApoio texto={l.funcao} />
                    <span>
                      <Badge status={STATUS_SITUACAO[l.status].status}>{STATUS_SITUACAO[l.status].label}</Badge>
                      {ambos && <> <Badge status={STATUS_VINCULO[l.vinculo].status}>{STATUS_VINCULO[l.vinculo].label}</Badge></>}
                      <> <Badge status={TAG_ESOCIAL[l.esocial].status}>{TAG_ESOCIAL[l.esocial].label}</Badge></>
                    </span>
                  </span>
                  <Metas><Meta rotulo="Admissão" valor={l.admissao} /></Metas>
                </CartaoRegistro>
              ))}
            </ListaRegistros>
          )
        )}
      </div>
      {vincular && <VincularEsocial ctx={ctx} vinculo={vincular} open onClose={() => setVincular(null)} />}
      <DialogRetorno
        aberto={retornoDe !== null} nome={colabs.find((x) => x.id === retornoDe)?.nome ?? ''} inicioAfastamento={retornoDe ? afastamentoDe(retornoDe)?.inicio : undefined}
        onClose={() => setRetornoDe(null)}
        onConfirmar={() => { if (retornoDe) definirSituacao(retornoDe, 'ativo'); setRetornoDe(null); show({ type: 'success', message: 'Retorno ao trabalho registrado.' }); }}
      />
    </>
  );
}

/* ---------------------------------------------------------------- Novo */

export type EstadoNovo = 'padrao' | 'erros' | 'limite' | 'erro-salvar' | 'dependentes' | 'endereco' | 'contrato' | 'horas-parcial' | 'adm-transferencia' | 'adm-consorcio' | 'adm-cpf' | 'unidade-variavel';
export function NovoColaborador(props: { ctx: RotaCtx; estado?: EstadoNovo; vinculoInicial?: Vinculo; meiComColaborador?: boolean }) {
  if (props.ctx.pendentes?.includes('trabalho')) {
    return <CadastroPendente ctx={props.ctx} titulo="Novo colaborador" icone={<MapPin size={40} />} tituloAviso="Falta o local de trabalho para cadastrar colaboradores" descricao="Precisamos do endereço da residência onde o empregado doméstico realizará suas atividades. Leva só um minuto." />;
  }
  return <NovoColaboradorForm {...props} />;
}

function NovoColaboradorForm({ ctx, estado = 'padrao', vinculoInicial, meiComColaborador }: { ctx: RotaCtx; estado?: EstadoNovo; vinculoInicial?: Vinculo; meiComColaborador?: boolean }) {
  useFocoTitulo(estado);
  const situacaoDe = useSituacoes();
  // Sem valor vindo da story, vale o que o protótipo registrou: o MEI está "ocupado" se o colaborador MEI não foi desligado
  const meiOcupado = meiComColaborador ?? colaboradoresDoPerfil(ctx.perfis).some((x) => x.vinculo === 'mei' && situacaoDe(x.id) !== 'inativo');
  if (estado === 'limite') {
    return (
      <>
        <PageHeader titulo="Novo colaborador" />
        <div className={styles.coluna}>
          <Card padding="lg">
            <EmptyState
              icon={<UsersThree size={32} />}
              title="Limite de colaboradores atingido"
              description="O MEI pode ter apenas 1 colaborador ativo por vez, e você já tem um cadastrado. Quando essa regra mudar, você poderá cadastrar outra pessoa por aqui."
              action={<Button onClick={() => ctx.ir('colaboradores')}>Ver meu colaborador</Button>}
            />
          </Card>
        </div>
      </>
    );
  }
  return <NovoColaboradorPassos ctx={ctx} vinculoInicial={vinculoInicial} meiComColaborador={meiOcupado} estado={estado} />;
}

/* ---------------------------------------------------------------- Detalhe */

export type EstadoDetalhe = 'padrao' | 'carregando' | 'erro' | 'retorno';

type LinhaFolhaPessoa = { id: string; mes: string; vencimentos: string; descontos: string; liquido: string; situacao: 'edicao' | 'concluida' | 'sem' };

/** Folhas da própria pessoa (a em edição e as concluídas); as folhas de todos os colaboradores ficam em "Folha de pagamento". */
function FolhaDoColaborador({ c, ctx, exclusaoInicial = false }: { c: Colaborador; ctx: RotaCtx; exclusaoInicial?: boolean }) {
  const celular = useCompacto();
  const { show } = useToast();
  const [, refazer] = useState(0);
  const [excluindo, setExcluindo] = useState<string | null>(exclusaoInicial ? COMPETENCIA_VIGENTE : null);
  const [recuperando, setRecuperando] = useState<string | null>(null);
  const linhas: LinhaFolhaPessoa[] = COMPETENCIAS.filter((m) => m.value <= COMPETENCIA_VIGENTE).map((m) => {
    const t = totais(remuneracaoDe(c, m.value));
    if (remuneracaoExcluida(c.id, m.value)) return { id: m.value, mes: tituloCompetencia(m.value), vencimentos: '—', descontos: '—', liquido: '—', situacao: 'sem' as const };
    return { id: m.value, mes: tituloCompetencia(m.value), vencimentos: brl(t.vencimentos), descontos: brl(t.descontos), liquido: brl(t.liquido), situacao: situacaoFolha(m.value, c.vinculo) };
  });
  const baixar = () => show({ type: 'success', message: 'Recibo baixado.' });
  const detalhe = (comp: string, modo: ModoDetalhe = 'normal') => { abrirDetalheFolha(c.id, comp, modo); ctx.ir('folha-detalhe'); };
  const emEdicao = (l: LinhaFolhaPessoa) => l.situacao === 'edicao';
  const sem = (l: LinhaFolhaPessoa) => l.situacao === 'sem';
  /* sem remuneração num mês já encerrado: recalcular/informar só depois de reabrir a folha */
  const recuperavel = (l: LinhaFolhaPessoa) => sem(l) && situacaoFolha(l.id, c.vinculo) === 'edicao';
  /* mês encerrado (só consulta): excluir pede reabrir a folha antes */
  const encerrada = (l?: LinhaFolhaPessoa) => l?.situacao === 'concluida';
  const alvo = linhas.find((l) => l.id === excluindo);
  const confirmar = () => {
    if (excluindo) {
      if (encerrada(alvo)) reabrirFolha(excluindo, c.vinculo);
      excluirRemuneracao(c.id, excluindo);
    }
    setExcluindo(null); refazer((n) => n + 1);
    show({ type: 'success', message: encerrada(alvo) ? 'Folha reaberta e remuneração excluída. Encerre a folha de novo depois de ajustar.' : 'Remuneração excluída.' });
  };
  const dialogo = (
    <>
      <RecuperarRemuneracao
        aberto={recuperando !== null} nome={c.nome} competencia={recuperando ?? COMPETENCIA_VIGENTE} onClose={() => setRecuperando(null)}
        onRecalcular={() => recuperando && detalhe(recuperando, 'recalcular')} onManual={() => recuperando && detalhe(recuperando, 'manual')}
      />
      <ExcluirRemuneracao aberto={excluindo !== null} nome={c.nome} competencia={excluindo ?? COMPETENCIA_VIGENTE} encerrada={encerrada(alvo)} onClose={() => setExcluindo(null)} onConfirmar={confirmar} />
    </>
  );

  if (celular) {
    return (
      <>
        <ListaRegistros label="Folhas do colaborador">
          {linhas.map((l) => (
            <CartaoRegistro
              key={l.id} href="#folha-detalhe" onAbrir={() => (sem(l) ? (recuperavel(l) ? setRecuperando(l.id) : undefined) : detalhe(l.id))}
              menu={<MenuAcoes rotulo={`Ações da remuneração de ${l.mes}`} acoes={[
                ...(sem(l) ? (!recuperavel(l) ? [] : [
                  { rotulo: 'Recalcular remuneração', icone: <ArrowsClockwise size={20} />, onClick: () => detalhe(l.id, 'recalcular') },
                  { rotulo: 'Informar manualmente', icone: <PencilSimple size={20} />, onClick: () => detalhe(l.id, 'manual') },
                ]) : [
                  { rotulo: 'Ver detalhe', icone: <Eye size={20} />, onClick: () => detalhe(l.id) },
                  ...(emEdicao(l) ? [] : [{ rotulo: 'Baixar recibo', icone: <DownloadSimple size={20} />, onClick: baixar }]),
                  { rotulo: 'Excluir remuneração', icone: <Trash size={20} />, onClick: () => setExcluindo(l.id) },
                ]),
              ]} />}
            >
              <LinhaTitulo titulo={l.mes} direita={sem(l) ? <Badge status="neutral">Remuneração excluída</Badge> : emEdicao(l) ? <Badge status="warning" dot>Em edição</Badge> : <Badge status="success" dot>Concluída</Badge>} />
              {sem(l) ? null : (
                <>
                  <span className={lista.grupo}><LinhaValor valor={l.liquido} apoio="líquido" /></span>
                  <Metas><Meta rotulo="Vencimentos" valor={l.vencimentos} /><Meta rotulo="Descontos" valor={l.descontos} /></Metas>
                </>
              )}
            </CartaoRegistro>
          ))}
        </ListaRegistros>
        {dialogo}
      </>
    );
  }
  return (
    <>
      <Table<LinhaFolhaPessoa>
        title="Folhas de pagamento"
        caption="Folhas de pagamento do colaborador"
        columns={[
          { key: 'mes', label: 'Mês', card: 'title' },
          { key: 'vencimentos', label: 'Vencimentos', align: 'right' },
          { key: 'descontos', label: 'Descontos', align: 'right' },
          { key: 'liquido', label: 'Líquido', align: 'right' },
          { key: 'situacao', label: 'Situação', type: 'badge', statusMap: { edicao: { label: 'Em edição', status: 'warning' }, concluida: { label: 'Concluída', status: 'success' }, sem: { label: 'Remuneração excluída', status: 'neutral' } } },
          { key: 'id', label: 'Ações', type: 'actions', actionItems: [
            { icon: <ArrowsClockwise size={18} />, label: 'Recalcular remuneração', onClick: (r) => detalhe(r.id, 'recalcular'), hidden: (r) => !recuperavel(r) },
            { icon: <PencilSimple size={18} />, label: 'Informar manualmente', onClick: (r) => detalhe(r.id, 'manual'), hidden: (r) => !recuperavel(r) },
            { icon: <Eye size={18} />, label: 'Ver detalhe', onClick: (r) => detalhe(r.id), hidden: sem },
            { icon: <DownloadSimple size={18} />, label: 'Baixar recibo', onClick: baixar, hidden: (r) => emEdicao(r) || sem(r) },
            { icon: <Trash size={18} />, label: 'Excluir remuneração', danger: true, onClick: (r) => setExcluindo(r.id), hidden: sem },
          ] },
        ]}
        rows={linhas}
      />
      {dialogo}
    </>
  );
}

export function ColaboradorDetalhe({ ctx, estado = 'padrao', aba = 0, excluirFolha = false }: { ctx: RotaCtx; estado?: EstadoDetalhe; /** Só para a story: abre a confirmação de excluir a remuneração em edição. */ excluirFolha?: boolean; /** Aba aberta: 0 dados, 1 dependentes, 2 folha. */ aba?: 0 | 1 | 2 }) {
  const ambos = temAmbos(ctx);
  const c: Colaborador = colaboradorAberto(ctx.perfis);
  const situacaoDe = useSituacoes();
  const esocial = useEsocial();
  const [vincular, setVincular] = useState(false);
  const sit = situacaoDe(c.id);
  const afastamento = afastamentoDe(c.id);
  const { show } = useToast();
  const [deps, setDeps] = useState<Dependente[]>(c.dependentes);
  const [retornando, setRetornando] = useState(estado === 'retorno');
  useFocoTitulo(estado);
  const noCelular = useCompacto();

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Colaborador" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando os dados do colaborador">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="10rem" radius="md" />
              <Skeleton variant="rect" height="8rem" radius="md" />
              <Skeleton variant="rect" height="6rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }
  if (estado === 'erro') {
    return (
      <>
        <PageHeader titulo="Colaborador" />
        <div className={styles.coluna}>
          <Feedback
            type="error" title="Não conseguimos carregar este colaborador" message="Confira sua conexão e tente de novo."
            link={{ label: 'Tentar de novo', onClick: () => ctx.ir('colaborador-detalhe') }}
          />
        </div>
      </>
    );
  }

  // Quem está ativo pode ser afastado; quem está afastado volta ao trabalho; quem foi desligado não tem mais ações
  const acoes = sit === 'inativo' ? [] : [
    sit === 'afastado'
      ? { rotulo: 'Registrar retorno ao trabalho', icone: <ArrowCounterClockwise size={20} />, onClick: () => setRetornando(true) }
      : { rotulo: 'Registrar afastamento', icone: <CalendarX size={20} />, onClick: () => ctx.ir('colaborador-afastamento') },
    { rotulo: 'Desligar colaborador', icone: <UserMinus size={20} />, onClick: () => ctx.ir('colaborador-desligamento') },
  ];
  // No computador as duas ações ficam à vista no topo com texto curto; o nome completo aparece no tooltip (e é o nome acessível). No celular são os botões abaixo do subtítulo
  const rotuloAfastar = sit === 'afastado' ? 'Registrar retorno ao trabalho' : 'Registrar afastamento';
  const botoes = (
    <>
      <Tooltip content={rotuloAfastar} placement="bottom" describe={false}>
        {sit === 'afastado'
          ? <Button variant="secondary" aria-label={rotuloAfastar} iconLeft={<ArrowCounterClockwise size={18} />} onClick={() => setRetornando(true)}>Retornar</Button>
          : <Button variant="secondary" aria-label={rotuloAfastar} iconLeft={<CalendarX size={18} />} onClick={() => ctx.ir('colaborador-afastamento')}>Afastar</Button>}
      </Tooltip>
      <Tooltip content="Desligar colaborador" placement="bottom" describe={false}>
        <Button variant="destructive" aria-label="Desligar colaborador" iconLeft={<UserMinus size={18} />} onClick={() => ctx.ir('colaborador-desligamento')}>Desligar</Button>
      </Tooltip>
    </>
  );
  const apoio = (
    <span className={styles.apoioDetalhe}>
      <span>{c.funcao}</span>
      <Badge status={STATUS_SITUACAO[sit].status} dot>{STATUS_SITUACAO[sit].label}</Badge>
      {ambos && <Badge status={STATUS_VINCULO[c.vinculo].status}>{STATUS_VINCULO[c.vinculo].label}</Badge>}
      {esocial.estado(c.vinculo) !== 'confirmado' && <Badge status={TAG_ESOCIAL[esocial.estado(c.vinculo)].status}>{TAG_ESOCIAL[esocial.estado(c.vinculo)].label}</Badge>}
    </span>
  );

  // Os dados seguem a ordem e a posição do formulário de cadastro: no computador, os campos sozinhos ocupam a linha toda e os demais ficam em pares como no formulário
  const dados = (
    <Stack gap="lg">
      <Card title="Dados pessoais" padding="lg" compactHeader>
        <dl className={styles.dados}>
          <div className={styles.inteira}><dt>Nome completo</dt><dd>{c.nome}</dd></div>
          <div><dt>CPF</dt><dd>{c.cpf}</dd></div>
          <div><dt>Data de nascimento</dt><dd>{dataBr(c.nascimento)}</dd></div>
          <div><dt>País de nascimento</dt><dd>{rotuloDe(PAISES, c.paisNasc)}</dd></div>
          <div><dt>País de nacionalidade</dt><dd>{rotuloDe(PAISES, c.paisNac)}</dd></div>
          <div><dt>Sexo</dt><dd>{rotuloDe(SEXO, c.sexo)}</dd></div>
          <div><dt>Estado civil</dt><dd>{rotuloDe(ESTADO_CIVIL, c.estadoCivil) || 'Não informado'}</dd></div>
          <div className={styles.inteira}><dt>Etnia e raça</dt><dd>{rotuloDe(RACA_COR, c.raca)}</dd></div>
          <div className={styles.inteira}><dt>Pessoa com deficiência ou reabilitada</dt><dd>{c.pcd === 'sim' ? 'Sim' : 'Não'}</dd></div>
          <div className={styles.inteira}><dt>Grau de instrução</dt><dd>{rotuloDe(GRAU_INSTRUCAO, c.instrucao)}</dd></div>
          <div className={styles.inteira}><dt>Celular</dt><dd>{c.celular || 'Não informado'}</dd></div>
        </dl>
      </Card>
      <Card title="Endereço" padding="lg" compactHeader><p className={styles.explicacao}>{c.endereco}</p></Card>
      <Card title="Contrato de trabalho" padding="lg" compactHeader>
        <dl className={styles.dados}>
          <div className={styles.inteira}><dt>Categoria</dt><dd>{rotuloDe(CATEGORIAS, c.categoria)}</dd></div>
          <div className={styles.inteira}><dt>Tipo de regime previdenciário</dt><dd>{rotuloDe(REGIME_PREVIDENCIARIO, c.regimePrev)}</dd></div>
          <div><dt>Tipo de admissão</dt><dd>{rotuloDe(TIPO_ADMISSAO, c.tipoAdm)}</dd></div>
          <div><dt>Indicativo de admissão</dt><dd>{rotuloDe(INDICATIVO_ADMISSAO, c.indAdm)}</dd></div>
          <div><dt>Data de admissão</dt><dd>{dataBr(c.admissao)}</dd></div>
          <div><dt>Natureza da atividade</dt><dd>{rotuloDe(NATUREZA_ATIVIDADE, c.natureza)}</dd></div>
          <div><dt>Nome do cargo</dt><dd>{c.funcao}</dd></div>
          <div><dt>CBO</dt><dd>{c.cbo}</dd></div>
          <div className={styles.inteira}><dt>Salário base</dt><dd>{brl(c.salario)}</dd></div>
          <div className={styles.inteira}><dt>Regime de jornada</dt><dd>{rotuloDe(REGIME_JORNADA, c.regimeJornada)}</dd></div>
          <div className={styles.inteira}><dt>Tipo da jornada</dt><dd>{rotuloDe(TIPO_JORNADA, c.tipoJornada)}</dd></div>
          <div className={styles.inteira}><dt>Carga horária semanal</dt><dd>{c.jornada}</dd></div>
        </dl>
      </Card>
    </Stack>
  );

  return (
    <>
      <PageHeader titulo={c.nome} apoio={apoio} acoes={!noCelular && acoes.length > 0 ? botoes : undefined} />
      <div className={styles.coluna}>
        <AvisoEsocial estado={esocial.estado(c.vinculo)} onAbrir={() => setVincular(true)} />
        {sit === 'afastado' && afastamento && (
          <Feedback
            type="info" title="Afastado temporariamente"
            message={`Desde ${dataBr(afastamento.inicio)}${afastamento.termino ? `, até ${dataBr(afastamento.termino)}` : ', sem data de término'}. Motivo: ${rotuloDe(MOTIVOS_AFASTAMENTO, afastamento.motivo)}`}
          />
        )}
        {noCelular && acoes.length > 0 && (
          <div className={styles.acoesDetalhe}>
            {sit === 'afastado'
              ? <Button variant="secondary" iconLeft={<ArrowCounterClockwise size={18} />} onClick={() => setRetornando(true)}>Registrar retorno ao trabalho</Button>
              : <Button variant="secondary" iconLeft={<CalendarX size={18} />} onClick={() => ctx.ir('colaborador-afastamento')}>Registrar afastamento</Button>}
            <Button variant="destructive" iconLeft={<UserMinus size={18} />} onClick={() => ctx.ir('colaborador-desligamento')}>Desligar colaborador</Button>
          </div>
        )}
        <Tab
          aria-label="Informações do colaborador" defaultIndex={aba}
          tabs={[
            { label: 'Dados', content: dados },
            { label: 'Dependentes', content: <ListaDependentes deps={deps} onChange={setDeps} /> },
            { label: 'Folha', content: <FolhaDoColaborador c={c} ctx={ctx} exclusaoInicial={excluirFolha} /> },
          ]}
        />
      </div>
      {vincular && <VincularEsocial ctx={ctx} vinculo={c.vinculo} open onClose={() => setVincular(false)} />}
      <DialogRetorno
        aberto={retornando} nome={c.nome} inicioAfastamento={afastamento?.inicio}
        onClose={() => setRetornando(false)}
        onConfirmar={() => { definirSituacao(c.id, 'ativo'); setRetornando(false); show({ type: 'success', message: 'Retorno ao trabalho registrado.' }); }}
      />
    </>
  );
}
