/** Parâmetros globais: limite de faturamento do MEI, prazo de inadimplência, colaboradores por empresa e dados da plataforma. */
import { FormEvent, useState } from 'react';
import { Button, Feedback, Input, Skeleton, SkeletonGroup, useToast } from '../../../../index';
import { SecaoForm } from '../SecaoForm';
import { PageHeader } from '../../Shell';
import { PARAMETROS_INICIAIS as P } from './mock';
import type { AdminCtx } from './tipos';
import styles from './Admin.module.css';

export type EstadoParametros = 'padrao' | 'erros' | 'erro-salvar' | 'carregando';

export function Parametros({ estado = 'padrao' }: { ctx?: AdminCtx; estado?: EstadoParametros }) {
  const toast = useToast();
  const erro = estado === 'erros';
  const [limite, setLimite] = useState(erro ? '' : P.limiteMei);
  const [prazo, setPrazo] = useState(erro ? '0' : P.prazoInadimplencia);
  const [colab, setColab] = useState(P.colaboradores);
  const [razao, setRazao] = useState(P.razao);
  const [contato, setContato] = useState(P.contato);
  const [telefone, setTelefone] = useState(P.telefone);
  const [erros, setErros] = useState<Record<string, string>>(erro ? { limite: 'Informe o limite de faturamento.', prazo: 'Informe um prazo de pelo menos 1 dia.' } : {});
  const [falha, setFalha] = useState(estado === 'erro-salvar');
  const [salvando, setSalvando] = useState(false);

  if (estado === 'carregando') {
    return (<><PageHeader titulo="Parâmetros" /><SkeletonGroup label="Carregando parâmetros"><div className={`${styles.coluna} ${styles.larga}`}><Skeleton variant="rect" height="10rem" radius="md" /><Skeleton variant="rect" height="10rem" radius="md" /></div></SkeletonGroup></>);
  }
  const salvar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!limite) e.limite = 'Informe o limite de faturamento.';
    if (!prazo || Number(prazo) < 1) e.prazo = 'Informe um prazo de pelo menos 1 dia.';
    setErros(e); setFalha(false);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => { setSalvando(false); toast.show({ type: 'success', title: 'Parâmetros salvos', message: 'A alteração já vale no app.' }); }, 700);
  };
  return (
    <>
      <PageHeader titulo="Parâmetros" apoio="Valores que valem para todo o OltPlan" />
      <form className={`${styles.formSecoes} ${styles.larga}`} onSubmit={salvar} noValidate>
        {falha && <Feedback type="error" title="Não foi possível salvar os parâmetros" message="Tente de novo em instantes." />}
        <SecaoForm id="sec-param-regras" titulo="Regras do produto">
          <div className={styles.bloco}>
            <Input label="Limite de faturamento do MEI (por ano)" mask="currency" value={limite} error={erros.limite} onChange={(e) => setLimite(e.target.value)} helperText="Usado nos indicadores de faturamento do app" />
            <div className={styles.linha2}>
              <Input label="Prazo de inadimplência (dias)" inputMode="numeric" value={prazo} error={erros.prazo} onChange={(e) => setPrazo(e.target.value.replace(/\D/g, ''))} helperText="Dias antes do bloqueio parcial da conta" />
              <Input label="Colaboradores por empresa (MEI)" inputMode="numeric" value={colab} onChange={(e) => setColab(e.target.value.replace(/\D/g, ''))} />
            </div>
          </div>
        </SecaoForm>
        <SecaoForm id="sec-param-dados" titulo="Dados globais da plataforma">
          <div className={styles.bloco}>
            <Input label="Razão social" value={razao} onChange={(e) => setRazao(e.target.value)} />
            <div className={styles.linha2}>
              <Input label="E-mail de contato" type="email" value={contato} onChange={(e) => setContato(e.target.value)} />
              <Input label="Telefone" mask="phone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
            </div>
          </div>
        </SecaoForm>
        <div className={styles.acoesDireita}><Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar parâmetros</Button></div>
      </form>
    </>
  );
}
