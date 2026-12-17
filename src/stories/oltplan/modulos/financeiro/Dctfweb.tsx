/**
 * Equipe → Guias → aba DCTFWeb: acompanhamento das declarações de cada período e dos débitos que elas apuram.
 * REGRA (contabilidade): a DCTFWeb do MEI com empregado é gerada e transmitida automaticamente a partir do eSocial, quando a folha é
 * encerrada. O pagamento é só pelo DAE mensal (Guias): não há DARF, nem emissão, nem transmissão manual aqui.
 * O OltPlan só consulta e apresenta o que a Receita Federal devolve: não calcula tributo, não deixa editar valor e não guarda senha do gov.br.
 * Todos os dados são de exemplo (ver dctfwebDados.ts e as notas para o time de desenvolvimento).
 */
import { useEffect, useState } from 'react';
import { ArrowSquareOut, Eye, FileText, Receipt, WarningCircle } from '@phosphor-icons/react';
import { Badge, Button, Card, Dialog, EmptyState, Feedback, Skeleton, SkeletonGroup, Table } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { CartaoRegistro, EsqueletoRegistros, FiltroAno, LinhaApoio, LinhaTitulo, ListaRegistros, Meta, Metas, TituloComFiltro } from '../ListaCards';
import { colaboradoresDoPerfil } from '../gestao/mock';
import { HOJE } from '../gestao/guiasDados';
import { dataBr } from '../gestao/util';
import {
  ANOS_DCTFWEB, SITUACAO_DECL, declaracaoPorId, declaracoesDe, memoriaGuias, periodoTexto, selecaoDctfweb, temValores, totalDebitos,
  type Declaracao, type Variante,
} from './dctfwebDados';
import styles from './Financeiro.module.css';

const URL_ECAC = 'https://cav.receita.fazenda.gov.br';
const abrirEcac = () => window.open(URL_ECAC, '_blank', 'noopener,noreferrer');

export type EstadoDctfweb = 'padrao' | 'vazio' | 'carregando' | 'erro' | 'sem-autorizacao';

/** Quem é o contribuinte da tela: MEI com ou sem funcionário, ou empregador doméstico (só CPF). */
function varianteDe(ctx: RotaCtx, forcada?: Variante): Variante {
  if (forcada) return forcada;
  if (ctx.perfis.includes('mei')) return colaboradoresDoPerfil(['mei']).length > 0 ? 'mei-com' : 'mei-sem';
  return 'domestico';
}
const contribuinte = (v: Variante) => (v === 'domestico' ? 'CPF •••.456.789-••' : 'CNPJ 11.222.333/0001-81');

/** Janela de aviso antes de seguir para o site oficial: diz o que vai acontecer e que o OltPlan não guarda a senha. */
function IrParaReceita({ aberto, titulo, texto, acao, onClose }: { aberto: boolean; titulo: string; texto: string; acao: string; onClose: () => void }) {
  return (
    <Dialog
      open={aberto} onClose={onClose} size="md" title={titulo}
      actions={(
        <>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button iconRight={<ArrowSquareOut size={20} />} onClick={() => { abrirEcac(); onClose(); }}>{acao}</Button>
        </>
      )}
    >
      <div className={styles.dialogoCorpo}>
        <p className={styles.motivo}>{texto}</p>
        <p className={styles.apoio}>Lá você entra com certificado digital ou conta gov.br (prata ou ouro). O OltPlan não vê nem guarda sua senha</p>
      </div>
    </Dialog>
  );
}

/* ───────────────────────── Lista ───────────────────────── */

type Linha = { id: string; categoria: string; situacao: Declaracao['situacao']; periodoTexto: string; debitosTexto: string; transmissaoTexto: string; recolhimento: string };

/** `embutido`: a lista vive como aba de Equipe → Guias, que já tem o cabeçalho da página. */
export function Dctfweb({ ctx, estado = 'padrao', variante, embutido = false }: { ctx: RotaCtx; estado?: EstadoDctfweb; variante?: Variante; embutido?: boolean }) {
  const celular = useCompacto();
  const v = varianteDe(ctx, variante);
  const [ano, setAno] = useState('2026');
  const [tentando, setTentando] = useState(false);
  const [receita, setReceita] = useState<null | 'autorizar'>(null);
  const todas = estado === 'vazio' ? [] : declaracoesDe(v);
  const linhas: Linha[] = todas.filter((d) => d.periodo.startsWith(ano)).map((d) => {
    const valores = temValores(d) && d.linhas.length > 0;
    return {
      id: d.id, categoria: d.categoria, situacao: d.situacao, periodoTexto: periodoTexto(d.periodo),
      debitosTexto: valores ? brl(totalDebitos(d)) : '—',
      transmissaoTexto: d.transmitidaEm ? dataBr(d.transmitidaEm) : '—',
      recolhimento: d.situacao === 'ativa' && valores ? 'Pelo DAE' : '—',
    };
  });
  const abrir = (id: string) => { selecaoDctfweb.id = id; memoriaGuias.aba = 'dctfweb'; ctx.ir('dctfweb-detalhe'); };
  const opcoesAno = ANOS_DCTFWEB.map((a) => ({ value: String(a), label: String(a) }));
  const legenda = 'Cada linha é uma declaração de um período, gerada e transmitida automaticamente quando a folha é encerrada. O valor é o total de débitos apurado pela Receita Federal';
  const selo = (d: { situacao: Declaracao['situacao'] }) => <Badge status={SITUACAO_DECL[d.situacao].status} dot>{SITUACAO_DECL[d.situacao].texto}</Badge>;
  const tentar = () => { setTentando(true); window.setTimeout(() => setTentando(false), 1200); };

  // O aviso do DAE vira uma frase curta no cabeçalho: quem já usa o OltPlan aprende rápido onde fica o DAE
  const apoioCab = v === 'mei-com' ? 'Declarações geradas a partir da folha. O pagamento é pelo DAE mensal, na aba DAE' : v === 'domestico' ? 'Declarações da Receita Federal. Seu recolhimento mensal é pelo DAE' : 'Acompanhe as declarações da Receita Federal';
  const cabecalho = embutido ? null : <PageHeader titulo="DCTFWeb" apoio={apoioCab} />;
  const janelas = (
    <IrParaReceita
      aberto={receita === 'autorizar'} onClose={() => setReceita(null)} titulo="Autorizar o OltPlan na Receita Federal" acao="Ir para o e-CAC"
      texto="Para consultar suas declarações, o OltPlan precisa de uma autorização dada por você no e-CAC. Você escolhe o que autorizar e pode retirar a autorização quando quiser"
    />
  );

  if (estado === 'carregando') {
    return (
      <>
        {cabecalho}
        {celular ? <EsqueletoRegistros quantidade={4} label="Carregando as declarações" /> : (
          <SkeletonGroup label="Carregando as declarações"><div className={styles.larga}><Skeleton variant="rect" height="3rem" radius="md" /><Skeleton variant="rect" height="14rem" radius="md" /></div></SkeletonGroup>
        )}
      </>
    );
  }

  if (estado === 'erro') {
    return (
      <>
        {cabecalho}
        <EmptyState
          variant="no-records" icon={<WarningCircle size={40} />} title="Não conseguimos consultar a Receita Federal"
          description="Verifique sua conexão e tente de novo. Se o problema continuar, o serviço da Receita pode estar fora do ar. Nenhuma informação sua foi perdida"
          action={<Button variant="secondary" loading={tentando} loadingLabel="Consultando" onClick={tentar}>Tentar de novo</Button>}
        />
      </>
    );
  }

  if (estado === 'sem-autorizacao') {
    return (
      <>
        {cabecalho}
        <EmptyState
          variant="no-records" icon={<Receipt size={40} />} title="Autorize o OltPlan a consultar a DCTFWeb"
          description="Sem a sua autorização no e-CAC, o OltPlan não consegue ver as declarações. Você escolhe quando conceder e pode retirar depois"
          action={<Button onClick={() => setReceita('autorizar')}>Autorizar na Receita Federal</Button>}
        />
        {janelas}
      </>
    );
  }

  // Sem nada para mostrar: cada perfil recebe uma explicação própria, sem ações que não servem
  if (todas.length === 0) {
    const info = v === 'domestico'
      ? { titulo: 'Seu recolhimento é feito pelo DAE', texto: 'O empregador doméstico recolhe os encargos pelo DAE do eSocial Doméstico, sem DCTFWeb. Veja a guia de cada mês em Guias', acao: <Button variant="secondary" onClick={() => { memoriaGuias.aba = 'dae'; ctx.ir('guias'); }}>Ver DAE</Button> }
      : v === 'mei-sem'
        ? { titulo: 'Nenhuma declaração por enquanto', texto: 'A DCTFWeb do MEI nasce da folha de pagamento enviada ao eSocial. Sem empregado, não há declaração. Quando você cadastrar um colaborador e encerrar a folha, ela aparece aqui', acao: <Button variant="secondary" onClick={() => ctx.ir('colaboradores')}>Ver colaboradores</Button> }
        : { titulo: 'Nenhuma declaração disponível', texto: 'Depois que a folha de um mês é encerrada e processada pela Receita Federal, a declaração aparece aqui', acao: <Button variant="secondary" onClick={() => ctx.ir('folha')}>Ver folha de pagamento</Button> };
    return (
      <>
        {cabecalho}
        <EmptyState variant="no-records" icon={<FileText size={40} />} title={info.titulo} description={info.texto} action={info.acao} />
        {janelas}
      </>
    );
  }

  return (
    <>
      {cabecalho}
      <div className={styles.larga}>
        {celular ? (
          <div>
            <TituloComFiltro titulo={`Declarações de ${ano}`} apoio={legenda} filtro={<FiltroAno valor={ano} onChange={setAno} opcoes={opcoesAno} />} />
            {linhas.length === 0 ? (
              <EmptyState variant="no-records" icon={<FileText size={40} />} title={`Nenhuma declaração em ${ano}`} description="Escolha outro ano para ver as declarações de outros períodos" />
            ) : (
              <ListaRegistros label={`Declarações de ${ano}`}>
                {linhas.map((l) => (
                  <CartaoRegistro key={l.id} href="#dctfweb-detalhe" onAbrir={() => abrir(l.id)}>
                    <LinhaTitulo titulo={l.periodoTexto} />
                    <LinhaApoio texto={l.categoria} />
                    <div>{selo(l)}</div>
                    <Metas>
                      <Meta rotulo="Débitos" valor={l.debitosTexto} /><Meta rotulo="Transmitida em" valor={l.transmissaoTexto} /><Meta rotulo="Pagamento" valor={l.recolhimento} />
                    </Metas>
                  </CartaoRegistro>
                ))}
              </ListaRegistros>
            )}
          </div>
        ) : (
          <Table<Linha>
            title={`Declarações de ${ano}`} subtitle={legenda} activeFilters={ano === '2026' ? 0 : 1}
            actions={<FiltroAno valor={ano} onChange={setAno} opcoes={opcoesAno} />}
            caption={`Declarações DCTFWeb de ${ano}: período, situação, débitos, data da transmissão e forma de pagamento`}
            columns={[
              { key: 'periodoTexto', label: 'Período', card: 'title', type: 'link', onLinkClick: (r) => abrir(r.id), getHref: () => '#dctfweb-detalhe' },
              { key: 'categoria', label: 'Categoria' },
              { key: 'situacao', label: 'Situação', render: (_x, r) => selo(r) },
              { key: 'debitosTexto', label: 'Débitos', align: 'right' },
              { key: 'transmissaoTexto', label: 'Transmitida em' },
              { key: 'recolhimento', label: 'Pagamento' },
              { key: 'id', label: 'Ações', type: 'actions', actionItems: [
                { icon: <Eye size={18} />, label: 'Ver declaração', onClick: (r) => abrir(r.id) },
              ] },
            ]}
            rows={linhas}
            emptyVariant="no-records"
            empty={{ icon: <FileText size={40} />, title: `Nenhuma declaração em ${ano}`, description: 'Escolha outro ano para ver as declarações de outros períodos' }}
          />
        )}
      </div>
      {janelas}
    </>
  );
}

/* ───────────────────────── Detalhe ───────────────────────── */

export type EstadoDetalheDctfweb = 'padrao' | 'carregando' | 'erro';

export function DctfwebDetalhe({ ctx, id, estado = 'padrao', variante }: { ctx: RotaCtx; id?: string; estado?: EstadoDetalheDctfweb; variante?: Variante }) {
  const v = varianteDe(ctx, variante);
  const [idAtual, setIdAtual] = useState(id ?? selecaoDctfweb.id);
  const [tentando, setTentando] = useState(false);
  const decl = declaracaoPorId(idAtual);

  useEffect(() => { if (id) setIdAtual(id); }, [id]);

  const cabecalho = (titulo: string) => <PageHeader titulo={titulo} tituloNaPagina />;
  if (estado === 'carregando') {
    return (
      <>
        {cabecalho('DCTFWeb')}
        <div className={styles.coluna}><SkeletonGroup label="Carregando a declaração"><div className={styles.larga}><Skeleton variant="rect" height="12rem" radius="md" /><Skeleton variant="rect" height="10rem" radius="md" /></div></SkeletonGroup></div>
      </>
    );
  }
  if (estado === 'erro' || !decl) {
    return (
      <>
        {cabecalho('DCTFWeb')}
        <EmptyState
          variant="no-records" icon={<WarningCircle size={40} />} title="Não conseguimos consultar esta declaração"
          description="A Receita Federal não respondeu. Tente de novo em instantes. Nenhuma informação sua foi perdida"
          action={<Button variant="secondary" loading={tentando} loadingLabel="Consultando" onClick={() => { setTentando(true); window.setTimeout(() => setTentando(false), 1200); }}>Tentar de novo</Button>}
        />
      </>
    );
  }

  const valores = temValores(decl) && decl.linhas.length > 0;
  const linhasTabela = decl.linhas.map((l) => ({ ...l, id: l.codigo, originalTexto: brl(l.original), recolhimento: 'DAE do eSocial' }));
  const irParaAtiva = () => { if (decl.substituidaPor) { setIdAtual(decl.substituidaPor); selecaoDctfweb.id = decl.substituidaPor; } };
  const categoriaApoio = `${decl.categoria} · ${SITUACAO_DECL[decl.situacao].texto}`;

  return (
    <>
      <PageHeader titulo={`DCTFWeb de ${periodoTexto(decl.periodo)}`} apoio={categoriaApoio} />
      <div className={styles.detalheDctf}>
        {decl.situacao === 'aguardando' && (
          <Feedback
            type="info" title="A DCTFWeb ainda não processou este período"
            message={`A folha foi enviada ao eSocial em ${dataBr(decl.enviadaEsocialEm ?? HOJE)}. A declaração aparece aqui depois que a Receita Federal processar as informações. Isso pode levar alguns dias`}
            link={{ label: 'Ver folha de pagamento', onClick: () => ctx.ir('folha') }}
          />
        )}
        {decl.situacao === 'retificada' && (
          <Feedback
            type="info" title="Esta declaração foi retificada"
            message="Vale a declaração retificadora. Esta fica só como histórico"
            link={{ label: 'Ver a declaração retificadora', onClick: irParaAtiva }}
          />
        )}

        <Card padding="lg" compactHeader title="Dados da declaração" headingLevel={2}>
          <dl className={styles.dadosDecl}>
            <div><dt>Contribuinte</dt><dd>{contribuinte(v)}</dd></div>
            <div><dt>Período de apuração</dt><dd>{periodoTexto(decl.periodo)}</dd></div>
            <div><dt>Categoria</dt><dd>{decl.categoria}</dd></div>
            <div><dt>Situação</dt><dd><Badge status={SITUACAO_DECL[decl.situacao].status} dot>{SITUACAO_DECL[decl.situacao].texto}</Badge></dd></div>
            <div><dt>Gerada em</dt><dd>{decl.geradaEm ? dataBr(decl.geradaEm) : '—'}</dd></div>
            <div><dt>Transmitida em</dt><dd>{decl.transmitidaEm ? dataBr(decl.transmitidaEm) : '—'}</dd></div>
          </dl>
          {decl.transmitidaEm && <p className={styles.apoio}>A transmissão é automática: acontece quando a folha do mês é encerrada, sem nada para você fazer</p>}
        </Card>

        {valores && (
          <Card padding="lg" compactHeader title="Débitos da declaração" headingLevel={2}>
            <div className={styles.cartaoCorpo}>
              <p className={styles.apoio}>Os valores vêm da DCTFWeb e não podem ser alterados no OltPlan</p>
              <Table
                caption="Débitos da declaração por código de receita"
                columns={[
                  { key: 'codigo', label: 'Código', width: '6rem' },
                  { key: 'descricao', label: 'Descrição', card: 'title' },
                  { key: 'originalTexto', label: 'Valor', align: 'right' },
                  { key: 'recolhimento', label: 'Pagamento' },
                ]}
                rows={linhasTabela}
              />
              <dl className={`${styles.resumo} ${styles.totais}`}>
                <div className={styles.totalFinal}><dt>Total dos débitos</dt><dd>{brl(totalDebitos(decl))}</dd></div>
              </dl>
            </div>
          </Card>
        )}

        <Card padding="lg" compactHeader title="Pagamento" headingLevel={2}>
          <div className={styles.cartaoCorpo}>
            <p className={styles.motivo}>
              {decl.situacao === 'aguardando' ? 'O pagamento é feito pelo DAE do eSocial, que fica disponível depois que a folha do mês é encerrada'
                : decl.situacao === 'retificada' ? 'Esta declaração fica só como histórico. O pagamento vale na declaração retificadora'
                  : 'Os valores desta declaração são pagos no DAE mensal do eSocial, junto com o INSS e o FGTS. Não há DARF para emitir'}
            </p>
            <div className={styles.acoes}><Button variant="secondary" onClick={() => { memoriaGuias.aba = 'dae'; ctx.ir('guias'); }}>Ver DAE</Button></div>
          </div>
        </Card>
      </div>
    </>
  );
}
