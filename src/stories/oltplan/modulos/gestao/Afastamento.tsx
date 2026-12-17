/**
 * Afastamento temporário do colaborador (eSocial: motivo, início e término). Formulário direto na tela, com os
 * campos da tela de referência da cliente. O término é opcional (o afastamento pode não ter data para acabar).
 */
import { FormEvent, useEffect, useState } from 'react';
import { InfoPopover } from '../InfoPopover';
import { Button, Checkbox, DatePicker, Dropdown, Feedback, RadioButton, Stack, Textarea, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { MOTIVOS_AFASTAMENTO } from './esocial';
import { colaboradorAberto, definirSituacao } from './mock';
import styles from './Gestao.module.css';

export type EstadoAfastamento = 'padrao' | 'erros' | 'erro-salvar' | 'ferias';

/** Motivo "Férias ou Recesso": o término é obrigatório. */
const MOTIVO_FERIAS = '15';

const simNao = [{ label: 'Não', value: 'nao' }, { label: 'Sim', value: 'sim' }];
type Dados = { motivo: string; inicio: string; termino: string; mesmaDoenca: string; transito: boolean; obs: string };
type Erros = Partial<Record<'motivo' | 'inicio' | 'termino', string>>;

const validar = (d: Dados): Erros => {
  const e: Erros = {};
  if (!d.motivo) e.motivo = 'Escolha o motivo do afastamento.';
  if (!d.inicio) e.inicio = 'Informe a data de início.';
  if (d.motivo === MOTIVO_FERIAS && !d.termino) e.termino = 'Informe a data de término das férias.';
  if (d.inicio && d.termino && d.termino < d.inicio) e.termino = 'O término não pode ser antes do início.';
  return e;
};

export function Afastamento({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoAfastamento }) {
  const { show } = useToast();
  const c = colaboradorAberto(ctx.perfis);
  const [d, setD] = useState<Dados>(() => (estado === 'erro-salvar' || estado === 'ferias'
    ? { motivo: estado === 'ferias' ? MOTIVO_FERIAS : '03', inicio: '2026-12-10', termino: '', mesmaDoenca: 'nao', transito: false, obs: '' }
    : { motivo: '', inicio: '', termino: '', mesmaDoenca: 'nao', transito: false, obs: '' }));
  const [erros, setErros] = useState<Erros>({});
  const [salvando, setSalvando] = useState(false);
  const [falhou, setFalhou] = useState(estado === 'erro-salvar');
  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => { setD((x) => ({ ...x, [k]: v })); setErros((e) => ({ ...e, [k]: '' })); };

  useEffect(() => { if (estado === 'erros') setErros(validar(d)); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const salvar = (ev: FormEvent) => {
    ev.preventDefault();
    setFalhou(false);
    const e = validar(d);
    setErros(e);
    if (Object.keys(e).length) return;
    setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      if (estado === 'erro-salvar') { setFalhou(true); return; }
      definirSituacao(c.id, 'afastado', { motivo: d.motivo, inicio: d.inicio, termino: d.termino });
      show({ type: 'success', message: 'Afastamento registrado.' });
      ctx.ir('colaborador-detalhe');
    }, 900);
  };
  const nErros = Object.values(erros).filter(Boolean).length;

  return (
    <>
      <PageHeader titulo="Afastamento temporário" apoio={c.nome} />
      <div className={styles.coluna}>
        <form onSubmit={salvar} noValidate>
          <Stack gap="lg">
            {nErros > 0 && <Feedback type="error" title="Revise os campos" message={nErros === 1 ? 'Há 1 campo para corrigir.' : `Há ${nErros} campos para corrigir.`} />}
            {falhou && <Feedback type="error" title="Não conseguimos salvar" message="Seus dados continuam na tela. Tente salvar de novo em instantes." />}
            <Dropdown label="Motivo do afastamento" placeholder="Escolha" searchable options={MOTIVOS_AFASTAMENTO} value={d.motivo} error={erros.motivo} onChange={(v) => set('motivo', v)} />
            <div className={styles.linha}>
              <DatePicker label="Início do afastamento" value={d.inicio} error={erros.inicio} onChange={(v) => set('inicio', v)} />
              <DatePicker
                label="Término do afastamento" optional={d.motivo !== MOTIVO_FERIAS} value={d.termino} min={d.inicio || undefined} error={erros.termino} onChange={(v) => set('termino', v)}
                helperText={d.motivo === MOTIVO_FERIAS ? undefined : 'Deixe em branco se ainda não souber quando termina'}
              />
            </div>
            <RadioButton
              name="mesma-doenca" label="O afastamento decorre da mesma doença que gerou o afastamento anterior dentro de 60 dias?"
              labelAction={<InfoPopover nome="Mesmo afastamento em até 60 dias">Marque Sim se este afastamento é pela mesma doença de outro afastamento que terminou há menos de 60 dias. Isso muda a contagem dos 15 dias pagos pelo empregador</InfoPopover>}
              orientation="horizontal" options={simNao} value={d.mesmaDoenca} onChange={(v) => set('mesmaDoenca', v)}
            />
            <Checkbox label="Foi acidente de trânsito?" checked={d.transito} onChange={(ev) => set('transito', ev.target.checked)} />
            <Textarea label="Observação" optional value={d.obs} onChange={(ev) => set('obs', ev.target.value)} />
            <div className={styles.acoes}>
              <Button type="button" variant="ghost" onClick={() => ctx.ir('colaborador-detalhe')}>Cancelar</Button>
              <Button type="submit" loading={salvando} loadingLabel="Salvando">Registrar afastamento</Button>
            </div>
          </Stack>
        </form>
      </div>
    </>
  );
}
