/** Detalhe da remuneração de um colaborador em um mês: vencimentos, descontos e data de pagamento. */
import { useEffect, useState } from 'react';
import { Plus, Trash } from '@phosphor-icons/react';
import { Badge, Button, Card, DatePicker, Feedback, Input, Skeleton, SkeletonGroup, Tooltip } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { Meta, Metas } from '../ListaCards';
import { InfoPopover } from '../InfoPopover';
import { RubricasDialog, TEXTO_DIALOG } from './RubricasDialog';
import { RUBRICAS, type Rubrica } from './rubricas';
import { colaboradorAberto } from './mock';
import {
  COMPETENCIA_VIGENTE, avisoFolha, folhaSelecao, inssDe, matriculaDe, paraNumero, referencia, remuneracaoDe, remuneracaoEmBranco, type ModoDetalhe, salvarRemuneracao, situacaoFolha, tituloCompetencia,
  type ItemRemuneracao,
} from './folhaDados';
import { useFocoTitulo } from './util';
import styles from './Gestao.module.css';

export type EstadoFolhaDetalhe = 'padrao' | 'carregando' | 'salvando' | 'erro-salvar';
type Aberto = 'vencimento' | 'desconto' | null;
/** Valor do campo guardado como texto (com máscara de moeda) enquanto a pessoa edita. */
type ItemEditavel = { codigo: string; nome: string; valor: string };
const emTexto = (i: ItemRemuneracao): ItemEditavel => ({ codigo: i.codigo, nome: i.nome, valor: brl(i.valor) });
const emNumero = (i: ItemEditavel): ItemRemuneracao => ({ codigo: i.codigo, nome: i.nome, valor: paraNumero(i.valor) });
const soma = (itens: ItemEditavel[]) => Math.round(itens.reduce((t, i) => t + paraNumero(i.valor), 0) * 100) / 100;
const INFO_INSS = 'Descontado do salário do empregado. O OltPlan calcula a partir dos vencimentos, você não precisa informar';
const INFO: Record<string, string> = {
  eSocial1000: 'Valor referente ao salário mensal do empregado, ou dos dias trabalhados no mês em caso de contratação por hora, dia ou semana',
};

const infoDe = (codigo: string) => RUBRICAS.find((r) => r.codigo === codigo)?.info ?? INFO[codigo];

function Rotulo({ nome, info }: { nome: string; info?: string }) {
  return (
    <span className={styles.remunRotulo}>
      {nome}
      {info && <InfoPopover nome={nome}>{info}</InfoPopover>}
    </span>
  );
}

export function FolhaDetalhe({ ctx, estado = 'padrao', abrir = null, buscaInicial = '', competencia, modo: modoStory }: { ctx: RotaCtx; /** Só para a story: abre como "recalcular" (sugestão para revisar) ou "manual" (em branco). */ modo?: ModoDetalhe; estado?: EstadoFolhaDetalhe; /** Só para a story: mês aberto (no app vem da tela anterior). */ competencia?: string; /** Só para a story: abre o modal de rubricas. */ abrir?: Aberto; buscaInicial?: string }) {
  const celular = useCompacto();
  const c = colaboradorAberto(ctx.perfis);
  const comp = competencia ?? (folhaSelecao.competencia || COMPETENCIA_VIGENTE);
  const editavel = situacaoFolha(comp, c.vinculo) === 'edicao';
  useFocoTitulo(estado);
  const modo = modoStory ?? folhaSelecao.modo;
  const inicial = modo === 'manual' ? remuneracaoEmBranco(comp) : remuneracaoDe(c, comp);
  const [venc, setVenc] = useState<ItemEditavel[]>(inicial.vencimentos.map(emTexto));
  const [desc, setDesc] = useState<ItemEditavel[]>(inicial.descontos.map(emTexto));
  const [pagamento, setPagamento] = useState(inicial.pagamento);
  const [dialogo, setDialogo] = useState<Aberto>(abrir);
  const [erroData, setErroData] = useState('');
  const [salvando, setSalvando] = useState(estado === 'salvando');
  const [falhou, setFalhou] = useState(false);
  useEffect(() => { setDialogo(abrir); }, [abrir]);

  const totalVenc = soma(venc);
  const inss = inssDe(venc.map(emNumero));
  const totalDesc = Math.round((inss + soma(desc)) * 100) / 100;
  const liquido = Math.round((totalVenc - totalDesc) * 100) / 100;

  const titulo = 'Remuneração do colaborador';
  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo={titulo} />
        <div className={styles.colunaDetalhe}>
          <SkeletonGroup label="Carregando a remuneração">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="6rem" radius="md" />
              <Skeleton variant="rect" height="12rem" radius="md" />
              <Skeleton variant="rect" height="12rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const adicionar = (tipo: 'vencimento' | 'desconto', rubricas: Rubrica[]) => {
    const novos = rubricas.map((r) => ({ codigo: r.codigo, nome: r.nome, valor: brl(0) }));
    if (tipo === 'vencimento') setVenc((l) => [...l, ...novos]); else setDesc((l) => [...l, ...novos]);
    setDialogo(null);
  };
  const salvar = () => {
    if (!pagamento) { setErroData('Informe a data do pagamento'); return; }
    setErroData(''); setFalhou(false); setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      if (estado === 'erro-salvar') { setFalhou(true); return; }
      salvarRemuneracao(c.id, comp, { vencimentos: venc.map(emNumero), descontos: desc.map(emNumero), pagamento });
      avisoFolha.msg = `Remuneração de ${c.nome} (${tituloCompetencia(comp).toLowerCase()}) ${modo === 'normal' ? 'alterada' : 'informada'} com sucesso`;
      folhaSelecao.modo = 'normal';
      ctx.ir('folha');
    }, 900);
  };

  const campo = (lista: ItemEditavel[], set: (l: ItemEditavel[]) => void, i: ItemEditavel, idx: number) => (
    <Input
      aria-label={`Valor de ${i.nome}`} mask="currency" value={i.valor} disabled={!editavel}
      onChange={(e) => set(lista.map((x, k) => (k === idx ? { ...x, valor: e.target.value } : x)))}
    />
  );
  const excluir = (lista: ItemEditavel[], set: (l: ItemEditavel[]) => void, i: ItemEditavel) => (
    editavel && (() => {
      const botao = <Button variant="ghost" iconOnly iconLeft={<Trash size={20} />} aria-label={`Excluir ${i.nome}`} onClick={() => set(lista.filter((x) => x.codigo !== i.codigo))} />;
      return celular ? botao : <Tooltip content="Excluir" describe={false}>{botao}</Tooltip>;
    })()
  );
  const bloco = (tipo: 'vencimento' | 'desconto', lista: ItemEditavel[], set: (l: ItemEditavel[]) => void) => {
    const adicionar = editavel ? <Button variant="secondary" size="sm" iconLeft={<Plus size={18} />} onClick={() => setDialogo(tipo)}>{TEXTO_DIALOG[tipo].titulo}</Button> : null;
    return (
    <Card title={tipo === 'vencimento' ? 'Vencimentos' : 'Descontos'} actions={celular ? undefined : adicionar} padding="lg" compactHeader headingLevel={2}>
      <div className={styles.remunCorpo}>
        {celular && adicionar && <div className={styles.remunAdicionar}>{adicionar}</div>}
        <ul className={styles.remunLista} aria-label={tipo === 'vencimento' ? 'Vencimentos' : 'Descontos'} aria-live="polite">
          {tipo === 'desconto' && (
            <li className={styles.remunLinha}>
              <Rotulo nome="Contribuição previdenciária do empregado (INSS)" info={INFO_INSS} />
              <Input aria-label="Valor do INSS" mask="currency" value={brl(inss)} disabled readOnly />
              <span />
            </li>
          )}
          {lista.map((i, idx) => (
            <li key={i.codigo} className={styles.remunLinha}>
              <Rotulo nome={i.nome} info={infoDe(i.codigo)} />
              {campo(lista, set, i, idx)}
              {excluir(lista, set, i)}
            </li>
          ))}
        </ul>
        <p className={styles.remunTotal}><span>{tipo === 'vencimento' ? 'Total de vencimentos' : 'Total de descontos'}</span><strong>{brl(tipo === 'vencimento' ? totalVenc : totalDesc)}</strong></p>
      </div>
    </Card>
    );
  };

  return (
    <>
      <PageHeader titulo={titulo} />
      <div className={styles.colunaDetalhe}>
        {falhou && <Feedback type="error" title="Não conseguimos salvar a remuneração" message="O que você preencheu continua na tela. Tente de novo em instantes." />}
        {editavel && modo === 'recalcular' && <Feedback type="info" title="Sugestão de remuneração" message="Calculamos estes valores com os dados do contrato de trabalho. Revise e salve. Os valores só seguem para o eSocial quando a folha for encerrada." />}
        {editavel && modo === 'manual' && <Feedback type="info" title="Informe a remuneração" message="Preencha os vencimentos e os descontos desta competência e salve. Os valores só seguem para o eSocial quando a folha for encerrada." />}
        {!editavel && <Feedback type="info" title="Esta folha já foi concluída" message="Os valores aparecem só para consulta." />}
        <Card padding="lg" compactHeader title="Dados da folha" headingLevel={2}>
          <dl className={styles.detalheTopo}>
            <div><dt>Colaborador</dt><dd>{c.nome}</dd></div>
            <div><dt>Matrícula</dt><dd>{matriculaDe(c.id)}</dd></div>
            <div><dt>Mês de referência</dt><dd>{tituloCompetencia(comp)}</dd></div>
            <div><dt>Situação da folha de {referencia(comp)}</dt><dd><Badge status={editavel ? 'warning' : 'success'} dot>{editavel ? 'Em edição' : 'Concluída'}</Badge></dd></div>
          </dl>
        </Card>
        <div className={styles.detalheGrade}>
          {bloco('vencimento', venc, setVenc)}
          {bloco('desconto', desc, setDesc)}
        </div>
        <Card title="Informações do FGTS sobre 13º salário" padding="lg" compactHeader headingLevel={2}>
          <Metas>
            <Meta rotulo="13º salário" valor={brl(c.salario)} />
            <Meta rotulo="Afastamentos com incidência de FGTS" valor={brl(0)} />
            <Meta rotulo="Desconto do adiantamento" valor={brl(0)} />
            <Meta rotulo="Base FGTS" valor={brl(c.salario)} />
          </Metas>
        </Card>
        <div className={styles.pagamentoLinha}>
          <DatePicker label="Data do pagamento ao trabalhador" required value={pagamento} error={erroData} disabled={!editavel} onChange={(v) => { setPagamento(v); setErroData(''); }} />
          <p className={styles.liquido}><span>Valor líquido</span><strong>{brl(liquido)}</strong></p>
        </div>
        {editavel && (
          <div className={styles.acoes}>
            <Button variant="ghost" onClick={() => { folhaSelecao.modo = 'normal'; ctx.ir('folha'); }}>Cancelar</Button>
            <Button loading={salvando} loadingLabel="Salvando" onClick={salvar}>Salvar remuneração</Button>
          </div>
        )}
      </div>
      <RubricasDialog
        aberto={dialogo !== null} tipo={dialogo ?? 'vencimento'} buscaInicial={buscaInicial}
        jaIncluidas={(dialogo === 'desconto' ? desc : venc).map((i) => i.codigo)}
        onClose={() => setDialogo(null)} onAdicionar={(r) => dialogo && adicionar(dialogo, r)}
      />
    </>
  );
}
