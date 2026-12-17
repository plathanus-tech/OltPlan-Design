/**
 * Excluir conta (RF1305, LGPD): Dialog forte, com explicação em linguagem simples e confirmação digitando EXCLUIR.
 * Fases: formulário, excluindo, erro e concluída.
 */
import { useEffect, useRef, useState } from 'react';
import { Button, Dialog, Feedback, Input, Stack } from '../../../../index';
import styles from './Conta.module.css';

export type FaseExcluir = 'form' | 'excluindo' | 'erro' | 'concluida';
export const PALAVRA = 'EXCLUIR';

export interface ExcluirContaProps {
  open: boolean;
  onClose: () => void;
  /** Leva à tela de assinatura (cancelar a assinatura é outra coisa). */
  onAssinatura?: () => void;
  /** Depois de concluída: volta para a tela de entrada. */
  onConcluir?: () => void;
  faseInicial?: FaseExcluir;
  /** Valor digitado ao abrir (revisão do estado com a palavra já escrita). */
  valorInicial?: string;
}

export function ExcluirConta({ open, onClose, onAssinatura, onConcluir, faseInicial = 'form', valorInicial = '' }: ExcluirContaProps) {
  const [fase, setFase] = useState<FaseExcluir>(faseInicial);
  const [valor, setValor] = useState(valorInicial);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (open) { setFase(faseInicial); setValor(valorInicial); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const confere = valor.trim().toUpperCase() === PALAVRA;
  const excluir = () => {
    if (!confere) return;
    setFase('excluindo');
    timer.current = window.setTimeout(() => setFase('concluida'), 1200);
  };

  if (fase === 'concluida') {
    return (
      <Dialog
        open={open} onClose={() => { onClose(); onConcluir?.(); }} size="sm" title="Sua conta foi excluída"
        subtitle="Seus dados pessoais foram anonimizados e você saiu do OltPlan."
        actions={<Button onClick={() => { onClose(); onConcluir?.(); }}>Ir para o início</Button>}
      />
    );
  }

  return (
    <Dialog
      open={open} onClose={() => fase !== 'excluindo' && onClose()} size="md" className={styles.dialogExcluir} title="Excluir minha conta?"
      subtitle="Essa ação não pode ser desfeita."
      actions={(
        <>
          <Button variant="ghost" disabled={fase === 'excluindo'} onClick={onClose}>Cancelar</Button>
          <Button variant="destructive" disabled={!confere} loading={fase === 'excluindo'} onClick={excluir}>Excluir minha conta</Button>
        </>
      )}
    >
      <Stack gap="lg">
        <Stack gap="sm">
          <p className={styles.texto}>Ao excluir sua conta:</p>
          <ul className={styles.lista}>
            <li>Seus dados pessoais são anonimizados e deixam de identificar você</li>
            <li>Você perde o acesso ao OltPlan e não poderá mais entrar com essa conta</li>
            <li>Registros que a lei exige guardar, como notas fiscais, são mantidos por até 5 anos, sem identificação pessoal</li>
          </ul>
        </Stack>
        <div className={styles.destaque}>
          <p className={styles.destaqueTitulo}>Só quer parar de pagar?</p>
          <p className={styles.texto}>Cancele sua assinatura sem excluir sua conta ou perder seus dados</p>
          {onAssinatura && <Button variant="secondary" size="sm" onClick={() => { onClose(); onAssinatura(); }}>Ir para Assinatura</Button>}
        </div>
        {fase === 'erro' && <Feedback type="error" title="Não foi possível excluir agora" message="Sua conta continua ativa. Tente de novo em instantes." />}
        <Input
          label={`Para confirmar, digite ${PALAVRA}`} value={valor} onChange={(e) => { setValor(e.target.value); if (fase === 'erro') setFase('form'); }}
          autoComplete="off" autoCapitalize="characters" disabled={fase === 'excluindo'}
        />
      </Stack>
    </Dialog>
  );
}
