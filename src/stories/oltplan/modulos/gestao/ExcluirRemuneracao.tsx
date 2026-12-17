/**
 * Confirmação de "Excluir remuneração" (folha do mês e aba Folha do colaborador).
 * Exclui só a remuneração da competência: o colaborador continua cadastrado e vinculado à empresa.
 * Folha encerrada: antes é preciso reabri-la (e encerrar de novo depois).
 */
import { Button, Dialog } from '../../../../index';
import { tituloCompetencia } from './folhaDados';
import styles from './Gestao.module.css';

export function ExcluirRemuneracao({ aberto, nome, competencia, encerrada, onClose, onConfirmar }: {
  aberto: boolean; nome: string; competencia: string; /** A folha desta competência está encerrada (só consulta). */ encerrada: boolean; onClose: () => void; onConfirmar: () => void;
}) {
  const mes = tituloCompetencia(competencia).toLowerCase();
  return (
    <Dialog
      open={aberto} onClose={onClose} size="sm" sheet
      title={encerrada ? 'Reabrir a folha para excluir?' : 'Excluir remuneração?'}
      subtitle={encerrada
        ? `A folha de ${mes} está encerrada. Para excluir a remuneração de ${nome}, é preciso reabri-la. Depois da alteração, será necessário encerrar a folha novamente`
        : `A remuneração de ${nome} será excluída da competência ${mes}. O vínculo com a empresa será mantido, mas será necessário informar ou recalcular os valores novamente`}
      actions={(
        <>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button variant="destructive" onClick={onConfirmar}>{encerrada ? 'Reabrir e excluir' : 'Excluir remuneração'}</Button>
        </>
      )}
    >
      <p className={styles.daeApoio}>
        {encerrada ? 'Só a remuneração desta competência é excluída: o colaborador continua cadastrado. ' : ''}
        Excluir é diferente de zerar: a remuneração fica sem nenhum dado e a folha só pode ser encerrada depois de recalcular ou informar os valores.
      </p>
    </Dialog>
  );
}

/** Escolha de como recuperar uma remuneração excluída (no celular, ao tocar no cartão "Sem remuneração"). */
export function RecuperarRemuneracao({ aberto, nome, competencia, onClose, onRecalcular, onManual }: {
  aberto: boolean; nome: string; competencia: string; onClose: () => void; onRecalcular: () => void; onManual: () => void;
}) {
  return (
    <Dialog
      open={aberto} onClose={onClose} size="sm" sheet title="Remuneração excluída"
      subtitle={`A remuneração de ${nome} em ${tituloCompetencia(competencia).toLowerCase()} foi excluída. O colaborador continua vinculado à empresa`}
      actions={(
        <>
          <Button variant="secondary" onClick={onManual}>Informar manualmente</Button>
          <Button onClick={onRecalcular}>Recalcular remuneração</Button>
        </>
      )}
    >
      <p className={styles.daeApoio}>Recalcular gera uma sugestão com os dados do contrato, que você revisa antes de salvar. Informar manualmente abre o formulário em branco. Os valores só seguem para o eSocial quando a folha for encerrada.</p>
    </Dialog>
  );
}
