/**
 * Gerar a folha do mês (fechamento no eSocial, para todos os colaboradores de uma vez); parte do botão "Gerar folha" da Folha do mês.
 * Reúne as perguntas da tela de referência da cliente.
 * A "solicitação de transmissão imediata da DCTFWeb" não aparece: vai sempre marcada, enviada só pelo backend.
 */
import { FormEvent, useState } from 'react';
import { Button, Feedback, RadioButton, Stack, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { competenciaExtenso } from './util';
import styles from './Gestao.module.css';

export type EstadoFolhaGerar = 'padrao' | 'erro-salvar';

/** Competência em aberto (a folha de dezembro ainda não foi gerada). */
const COMPETENCIA_ABERTA = '2026-12';

/** Sempre verdadeiro e nunca exibido: o envio da folha pede a transmissão imediata da DCTFWeb (só o backend manda). */
export const TRANSMISSAO_IMEDIATA_DCTFWEB = true;

const simNao = [{ label: 'Não', value: 'nao' }, { label: 'Sim', value: 'sim' }];
const PERGUNTAS = [
  { id: 'remuneracao', rotulo: 'Possui informações relativas à remuneração de trabalhadores ou provento/pensão de beneficiários no período de apuração?' },
  { id: 'rendimentos', rotulo: 'Possui informações de pagamento de rendimentos do trabalho no período de apuração?' },
  { id: 'producao', rotulo: 'Possui informações de comercialização de produção?' },
  { id: 'avulsos', rotulo: 'Contratou, por intermédio de sindicato, serviços de trabalhadores avulsos não portuários?' },
  { id: 'desoneracao', rotulo: 'Possui informações de desoneração de folha de pagamento ou, sendo empresa enquadrada no Simples, possui informações sobre a receita obtida em atividades cuja contribuição previdenciária incidente sobre a folha de pagamento é concomitantemente substituída e não substituída?' },
  { id: 'exclusaoRural', rotulo: 'Indicativo de exclusão de apuração das aquisições de produção rural (eventos S-1250) do período de apuração' },
  { id: 'naoValidacao', rotulo: 'Indicativo de não validação das regras de fechamento' },
] as const;

export function FolhaGerar({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoFolhaGerar }) {
  const { show } = useToast();
  const [r, setR] = useState<Record<string, string>>(() => Object.fromEntries(PERGUNTAS.map((p) => [p.id, 'nao'])));
  const [enviando, setEnviando] = useState(false);
  const [falhou, setFalhou] = useState(estado === 'erro-salvar');

  const gerar = (ev: FormEvent) => {
    ev.preventDefault();
    setFalhou(false);
    setEnviando(true);
    window.setTimeout(() => {
      setEnviando(false);
      if (estado === 'erro-salvar') { setFalhou(true); return; }
      // No envio vai também transmissaoImediataDctfWeb: TRANSMISSAO_IMEDIATA_DCTFWEB (sem campo na tela)
      show({ type: 'success', message: 'Geração da folha solicitada.' });
      ctx.ir('folha');
    }, 900);
  };

  return (
    <>
      <PageHeader titulo="Gerar folha" apoio={`Folha de ${competenciaExtenso(COMPETENCIA_ABERTA)}`} />
      <div className={styles.coluna}>
        <form onSubmit={gerar} noValidate>
          <Stack gap="lg">
            {falhou && <Feedback type="error" title="Não conseguimos gerar a folha" message="Suas respostas continuam na tela. Tente de novo em instantes." />}
            {PERGUNTAS.map((p) => (
              <RadioButton key={p.id} name={`folha-${p.id}`} label={p.rotulo} orientation="horizontal" options={simNao} value={r[p.id]} onChange={(v) => setR((x) => ({ ...x, [p.id]: v }))} />
            ))}
            <div className={styles.acoes}>
              <Button type="button" variant="ghost" onClick={() => ctx.ir('folha')}>Cancelar</Button>
              <Button type="submit" loading={enviando} loadingLabel="Gerando">Gerar folha</Button>
            </div>
          </Stack>
        </form>
      </div>
    </>
  );
}
