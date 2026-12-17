/**
 * Desligamento do colaborador (eSocial). Só os campos obrigatórios da tela de referência da cliente
 * (data, motivo e pagamento de aviso prévio indenizado) e o número do processo judicial, que é opcional.
 */
import { FormEvent, useEffect, useState } from 'react';
import { InfoPopover } from '../InfoPopover';
import { Button, DatePicker, Dialog, Dropdown, Feedback, Input, RadioButton, Stack, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { MOTIVOS_DESLIGAMENTO, temDireitoASaque } from './esocial';
import { colaboradorAberto, definirSituacao, registrarDesligamento } from './mock';
import styles from './Gestao.module.css';

export type EstadoDesligamento = 'padrao' | 'erros' | 'confirmar' | 'erro-salvar';

const simNao = [{ label: 'Não', value: 'nao' }, { label: 'Sim', value: 'sim' }];
type Dados = { data: string; motivo: string; avisoIndenizado: string; processo: string };
type Erros = Partial<Record<'data' | 'motivo' | 'avisoIndenizado', string>>;

const validar = (d: Dados): Erros => {
  const e: Erros = {};
  if (!d.data) e.data = 'Informe a data do desligamento.';
  if (!d.motivo) e.motivo = 'Escolha o motivo do desligamento.';
  if (!d.avisoIndenizado) e.avisoIndenizado = 'Responda se o aviso prévio será pago de forma indenizada.';
  return e;
};

export function Desligamento({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoDesligamento }) {
  const { show } = useToast();
  const c = colaboradorAberto(ctx.perfis);
  const [d, setD] = useState<Dados>(() => (estado === 'confirmar' || estado === 'erro-salvar'
    ? { data: '2026-12-07', motivo: '02', avisoIndenizado: 'sim', processo: '' }
    : { data: '', motivo: '', avisoIndenizado: '', processo: '' }));
  const [erros, setErros] = useState<Erros>({});
  const [confirmando, setConfirmando] = useState(estado === 'confirmar');
  const [salvando, setSalvando] = useState(false);
  const [falhou, setFalhou] = useState(estado === 'erro-salvar');
  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => { setD((x) => ({ ...x, [k]: v })); setErros((e) => ({ ...e, [k]: '' })); };

  useEffect(() => { if (estado === 'erros') setErros(validar(d)); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pedir = (ev: FormEvent) => {
    ev.preventDefault();
    setFalhou(false);
    const e = validar(d);
    setErros(e);
    if (Object.keys(e).length === 0) setConfirmando(true);
  };
  const desligar = () => {
    setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      setConfirmando(false);
      if (estado === 'erro-salvar') { setFalhou(true); return; }
      registrarDesligamento(c.id, { data: d.data, motivo: d.motivo });
      definirSituacao(c.id, 'inativo');
      show({ type: 'success', message: 'Colaborador desligado.' });
      ctx.ir('colaboradores');
    }, 900);
  };
  const nErros = Object.values(erros).filter(Boolean).length;
  /* Onde sai o FGTS do desligamento: MEI com direito a saque → guia do FGTS Digital; senão (e sempre no doméstico) → DAE */
  const doMei = c.vinculo === 'mei';
  const aviso = !d.motivo ? '' : !doMei
    ? 'O FGTS deste desligamento segue no DAE do eSocial Doméstico, sem guia do FGTS Digital'
    : temDireitoASaque(d.motivo)
      ? 'Este motivo dá direito a saque do FGTS. O FGTS da rescisão e a multa saem pela guia do FGTS Digital, em Guias. O DAE do mês segue para o que não é rescisório'
      : 'Este motivo não dá direito a saque do FGTS. O FGTS do desligamento segue no DAE, sem guia do FGTS Digital';

  return (
    <>
      <PageHeader titulo="Desligar colaborador" apoio={c.nome} />
      <div className={styles.coluna}>
        <form onSubmit={pedir} noValidate>
          <Stack gap="lg">
            {nErros > 0 && <Feedback type="error" title="Revise os campos" message={nErros === 1 ? 'Há 1 campo para corrigir.' : `Há ${nErros} campos para corrigir.`} />}
            {falhou && <Feedback type="error" title="Não conseguimos desligar o colaborador" message="Seus dados continuam na tela. Tente de novo em instantes." />}
            <div className={styles.linha}>
              <DatePicker label="Data do desligamento" value={d.data} error={erros.data} onChange={(v) => set('data', v)} />
              <Dropdown label="Motivo" placeholder="Escolha" labelAction={<InfoPopover nome="Motivo do desligamento">Por que o contrato terminou. O motivo define as verbas rescisórias, o saque do FGTS e o direito ao seguro-desemprego</InfoPopover>} searchable options={MOTIVOS_DESLIGAMENTO} value={d.motivo} error={erros.motivo} onChange={(v) => set('motivo', v)} />
            </div>
            {aviso && <Feedback type="info" title="Onde vai o FGTS deste desligamento" message={aviso} />}
            <div>
              <RadioButton
                name="aviso-indenizado" label="Pagamento de aviso prévio indenizado" orientation="horizontal" options={simNao}
                value={d.avisoIndenizado} error={erros.avisoIndenizado} onChange={(v) => set('avisoIndenizado', v)}
              />
              <p className={styles.ajudaCampo}>Marque Sim quando o aviso é pago em dinheiro em vez de trabalhado</p>
            </div>
            <Input
              label="Número do processo judicial" optional inputMode="numeric" value={d.processo} placeholder="Informe o número do processo"
              helperText="Só se houver processo que suspenda a contribuição social rescisória" onChange={(ev) => set('processo', ev.target.value)}
            />
            <div className={styles.acoes}>
              <Button type="button" variant="ghost" onClick={() => ctx.ir('colaborador-detalhe')}>Cancelar</Button>
              <Button type="submit" variant="destructive">Desligar colaborador</Button>
            </div>
          </Stack>
        </form>
      </div>
      <Dialog
        open={confirmando} onClose={() => setConfirmando(false)} title="Desligar o colaborador?" size="sm"
        subtitle="Confira a data e o motivo antes de confirmar. O desligamento será enviado ao eSocial"
        actions={(
          <>
            <Button variant="secondary" onClick={() => setConfirmando(false)} disabled={salvando}>Cancelar</Button>
            <Button variant="destructive" onClick={desligar} loading={salvando} loadingLabel="Desligando">Desligar</Button>
          </>
        )}
      >
        {aviso && <p>{aviso}</p>}
      </Dialog>
    </>
  );
}
