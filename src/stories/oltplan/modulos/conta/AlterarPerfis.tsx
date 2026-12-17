/**
 * Alterar meus perfis (Meu perfil): a pessoa escolhe MEI, empregador doméstico ou os dois.
 * Adicionar um perfil que o plano não atende leva ao fluxo de mudança de plano que já existe (só vale depois do pagamento);
 * remover um perfil não mexe no plano e avisa o que deixa de estar disponível. Nenhum dado é apagado.
 */
import { useEffect, useRef, useState } from 'react';
import { Button, ChoiceCardGroup, Dialog, Feedback, Stack, useToast } from '../../../../index';
import type { RotaCtx } from '../tipos';
import { escolhaDosPerfis, OPCOES_PERFIS, passagemPerfis, perfisDaEscolha, planoCobre, planoMinimoPara, rotuloPerfis, type EscolhaPerfis } from '../perfisConta';
import { planoPorId } from '../gestao/mock';

export function AlterarPerfis({ ctx, open, onClose, escolhaInicial }: { ctx: RotaCtx; open: boolean; onClose: () => void; /** Só para stories: já abre com esta escolha. */ escolhaInicial?: EscolhaPerfis }) {
  const { show } = useToast();
  const atual = escolhaDosPerfis(ctx.perfis);
  const [escolha, setEscolha] = useState<EscolhaPerfis>(escolhaInicial ?? atual);
  const [salvando, setSalvando] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (open) setEscolha(escolhaInicial ?? atual); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const novos = perfisDaEscolha(escolha);
  const adicionados = novos.filter((p) => !ctx.perfis.includes(p));
  const removidos = ctx.perfis.filter((p) => !novos.includes(p));
  const planoId = ctx.plano ?? planoMinimoPara(ctx.perfis).id;
  const precisaPlano = adicionados.length > 0 && !planoCobre(planoId, novos);
  const mudou = adicionados.length > 0 || removidos.length > 0;
  const exigido = planoPorId(planoMinimoPara(novos).id);

  const confirmar = () => {
    if (precisaPlano) {
      passagemPerfis.alvo = novos;
      onClose();
      ctx.ir('assinatura-plano-perfil');
      return;
    }
    setSalvando(true);
    timer.current = window.setTimeout(() => {
      setSalvando(false);
      ctx.alterarPerfis?.(novos);
      onClose();
      show({ type: 'success', message: 'Seus perfis foram atualizados.' });
    }, 800);
  };

  return (
    <Dialog
      open={open} onClose={onClose} size="md" title="Alterar meus perfis"
      actions={(
        <>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button disabled={!mudou} loading={salvando} loadingLabel="Salvando" onClick={confirmar}>
            {precisaPlano ? 'Continuar para o plano' : removidos.length ? 'Confirmar remoção' : 'Confirmar'}
          </Button>
        </>
      )}
    >
      <Stack gap="md">
        <ChoiceCardGroup
          name="perfis-conta" label="Perfis que você quer manter" selectedLabel={false}
          value={escolha} onChange={(v) => setEscolha(v as EscolhaPerfis)} options={OPCOES_PERFIS}
        />

        {precisaPlano && (
          <Feedback
            type="info" title="Seu plano precisa mudar"
            message={`Para adicionar o perfil ${rotuloPerfis(adicionados)}, é preciso atualizar para o ${exigido.nome}. Na próxima tela você vê o valor antes de confirmar. A mudança de perfil só vale depois do pagamento.`}
          />
        )}
        {adicionados.length > 0 && !precisaPlano && (
          <Feedback type="info" message={`Seu plano já inclui o perfil ${rotuloPerfis(adicionados)}. A cobrança não muda.`} />
        )}
        {removidos.length > 0 && (
          <Feedback
            type="warning" title={`Ao remover o perfil ${rotuloPerfis(removidos)}`}
            message={`As funcionalidades desse perfil deixam de estar disponíveis. Seus dados, empregados ou colaboradores, folhas de pagamento, guias e documentos continuam guardados. Seu plano não muda sozinho: para ajustar o valor, acesse Minha assinatura.`}
            link={precisaPlano ? undefined : { label: 'Ir para Minha assinatura', onClick: () => { onClose(); ctx.ir('assinatura'); } }}
          />
        )}
      </Stack>
    </Dialog>
  );
}
