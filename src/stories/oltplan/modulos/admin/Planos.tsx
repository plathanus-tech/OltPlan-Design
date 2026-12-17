/** Planos do Admin: listar, editar e ativar ou inativar (não há cadastro de plano novo). Nomes e valores finais ainda vêm do cliente. */
import { FormEvent, useState } from 'react';
import { CheckCircle, PencilSimple, Package } from '@phosphor-icons/react';
import { Button, Dialog, Feedback, Input, Skeleton, SkeletonGroup, Stack, Textarea, Toggle, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { MODULOS, PLANOS, Plano, brl, planoDe } from './mock';
import { AdminCtx, fluxo } from './tipos';
import { iconeSituacao } from '../IconesSituacao';
import { TabelaAdmin } from './TabelaAdmin';
import styles from './Admin.module.css';

export type EstadoPlanos = 'padrao' | 'vazio' | 'carregando' | 'erro';
type Linha = { id: string; nome: string; descricao: string; mensal: string; anual: string; status: 'ativo' | 'inativo' };
/** Igual ao app: situação em selo; ativar e inativar pela ação da linha, com confirmação. */
const STATUS = { ativo: { label: 'Ativo', status: 'success' as const }, inativo: { label: 'Inativo', status: 'neutral' as const } };

export function Planos({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoPlanos }) {
  const toast = useToast();
  const [lista, setLista] = useState<Plano[]>(estado === 'vazio' ? [] : PLANOS);
  const [falhou, setFalhou] = useState(estado === 'erro');
  const [alvo, setAlvo] = useState<Plano | null>(null);

  const inativando = !!alvo?.ativo;
  const confirmar = () => {
    if (!alvo) return;
    setLista((l) => l.map((x) => (x.id === alvo.id ? { ...x, ativo: !inativando } : x)));
    toast.show({ type: 'success', message: inativando ? 'Plano inativado' : 'Plano ativado' });
    setAlvo(null);
  };
  const rows: Linha[] = lista.map((p) => ({ id: p.id, nome: p.nome, descricao: p.descricao, mensal: brl(p.mensal), anual: brl(p.anual), status: p.ativo ? 'ativo' : 'inativo' }));

  return (
    <>
      <PageHeader titulo="Planos" apoio="Os planos que os clientes podem contratar"  />
      {falhou ? (
        <div className={`${styles.coluna} ${styles.larga}`}>
          <Feedback type="error" title="Não foi possível carregar os planos" message="Verifique sua conexão e tente de novo." />
          <Button variant="secondary" onClick={() => setFalhou(false)}>Tentar de novo</Button>
        </div>
      ) : (
        <TabelaAdmin<Linha>
          caption="Planos" loading={estado === 'carregando'} loadingRows={4}
          columns={[
            { key: 'nome', label: 'Plano', card: 'title' },
            { key: 'descricao', label: 'Descrição' },
            { key: 'mensal', label: 'Valor mensal' },
            { key: 'anual', label: 'Valor anual' },
            { key: 'status', label: 'Status', type: 'badge', statusMap: STATUS },
            {
              key: 'id', label: 'Ações', type: 'actions', actionItems: [
                { icon: <PencilSimple size={16} />, label: 'Editar plano', onClick: (l) => { fluxo.planoId = l.id; ctx.ir('admin-plano-editar'); } },
                { icon: (l) => iconeSituacao(l.status === 'ativo', 18), label: (l) => (l.status === 'ativo' ? 'Inativar plano' : 'Ativar plano'), onClick: (l) => setAlvo(planoDe(l.id) ?? null) },
              ],
            },
          ]}
          rows={rows}
          emptyVariant="no-records"
          empty={{ icon: <Package size={40} />, title: 'Nenhum plano disponível', description: 'Os planos são definidos pelo OltPlan e aparecem aqui para você editar.' }}
        />
      )}
      <Dialog
        open={!!alvo} onClose={() => setAlvo(null)} title={inativando ? 'Inativar plano?' : 'Ativar plano?'}
        actions={(
          <>
            <Button variant="secondary" onClick={() => setAlvo(null)}>Cancelar</Button>
            <Button variant={inativando ? 'destructive' : 'primary'} onClick={confirmar}>{inativando ? 'Inativar' : 'Ativar'}</Button>
          </>
        )}
      >
        {inativando
          ? 'Ele deixa de aparecer para novas contratações. Quem já assina continua com o plano, e você pode reativá-lo quando quiser.'
          : `${alvo?.nome} volta a aparecer para novas contratações.`}
      </Dialog>
    </>
  );
}

export type EstadoPlanoForm = 'padrao' | 'erros' | 'erro-salvar' | 'carregando';

/** Edição do plano (formulário direto na tela). Os módulos aparecem só para consulta. */
export function PlanoForm({ ctx, estado = 'padrao' }: { ctx: AdminCtx; estado?: EstadoPlanoForm }) {
  const editar = true;
  const toast = useToast();
  const base = editar ? planoDe(fluxo.planoId) ?? PLANOS[0] : undefined;
  const [nome, setNome] = useState(estado === 'erros' ? '' : base?.nome ?? '');
  const [descricao, setDescricao] = useState(base?.descricao ?? '');
  const [mensal, setMensal] = useState(estado === 'erros' ? '' : base ? base.mensal.toFixed(2).replace('.', ',') : '');
  const [anual, setAnual] = useState(estado === 'erros' ? '' : base ? base.anual.toFixed(2).replace('.', ',') : '');
  const modulos = base?.modulos ?? [];
  const [erros, setErros] = useState<Record<string, string>>(estado === 'erros' ? { nome: 'Informe o nome do plano.', mensal: 'Informe o valor mensal.', anual: 'Informe o valor anual.' } : {});
  const [falha, setFalha] = useState(estado === 'erro-salvar');
  const [salvando, setSalvando] = useState(false);
  const [ativo, setAtivo] = useState(base?.ativo ?? true);

  if (estado === 'carregando') {
    return (<><PageHeader titulo={editar ? 'Editar plano' : 'Novo plano'} /><SkeletonGroup label="Carregando plano"><div className={styles.coluna}><Skeleton variant="rect" height="3rem" radius="md" /><Skeleton variant="rect" height="3rem" radius="md" /><Skeleton variant="rect" height="6rem" radius="md" /></div></SkeletonGroup></>);
  }
  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!nome.trim()) e.nome = 'Informe o nome do plano.';
    if (!mensal) e.mensal = 'Informe o valor mensal.';
    if (!anual) e.anual = 'Informe o valor anual.';
    setErros(e); setFalha(false);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => { setSalvando(false); toast.show({ type: 'success', title: editar ? 'Plano atualizado' : 'Plano cadastrado', message: 'A alteração já vale no app.' }); ctx.ir('admin-planos'); }, 700);
  };

  return (
    <>
      <PageHeader titulo={editar ? 'Editar plano' : 'Novo plano'} />
      <form className={styles.coluna} onSubmit={enviar} noValidate>
        {falha && <Feedback type="error" title="Não foi possível salvar o plano" message="Tente de novo em instantes." />}
        <Input label="Nome do plano" value={nome} error={erros.nome} onChange={(e) => setNome(e.target.value)} />
        <Textarea label="Descrição" optional value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        <div className={styles.linha2}>
          <Input label="Valor mensal" mask="currency" placeholder="R$ 0,00" value={mensal} error={erros.mensal} onChange={(e) => setMensal(e.target.value)} />
          <Input label="Valor anual" mask="currency" placeholder="R$ 0,00" value={anual} error={erros.anual} onChange={(e) => setAnual(e.target.value)} />
        </div>
        <Stack gap="sm">
          <div>
            <h2 id="plano-modulos" className={styles.legenda}>Módulos incluídos</h2>
            <p className={styles.legendaApoio}>Definidos pelo OltPlan. Não dá para alterar aqui</p>
          </div>
          <ul className={styles.modulosLeitura} aria-labelledby="plano-modulos">
            {MODULOS.filter((m) => modulos.includes(m)).map((m) => (
              <li key={m}><CheckCircle size={20} weight="fill" aria-hidden="true" />{m}</li>
            ))}
          </ul>
        </Stack>
        <Toggle label={ativo ? 'Plano ativo' : 'Plano inativo'} checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
        <div className={styles.acoesDireita}>
          <Button type="button" variant="secondary" onClick={() => ctx.ir('admin-planos')}>Cancelar</Button>
          <Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar plano</Button>
        </div>
      </form>
    </>
  );
}
