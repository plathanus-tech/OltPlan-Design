/** Retorno ao trabalho de um colaborador afastado: a pessoa informa a data em que ele voltou (encerra o afastamento). */
import { useEffect, useState } from 'react';
import { Button, DatePicker, Dialog } from '../../../../index';

export function DialogRetorno({ aberto, nome, inicioAfastamento, onClose, onConfirmar }: {
  aberto: boolean; nome: string; /** Data de início do afastamento (o retorno não pode ser antes). */ inicioAfastamento?: string; onClose: () => void; onConfirmar: (data: string) => void;
}) {
  const [data, setData] = useState('');
  const [erro, setErro] = useState('');
  useEffect(() => { if (aberto) { setData(''); setErro(''); } }, [aberto]);

  const confirmar = () => {
    if (!data) { setErro('Informe a data de retorno ao trabalho.'); return; }
    onConfirmar(data);
  };
  return (
    <Dialog
      open={aberto} onClose={onClose} title="Registrar retorno ao trabalho" size="sm"
      subtitle={`${nome} volta a constar como ativo a partir da data informada`}
      actions={(
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={confirmar}>Registrar retorno</Button>
        </>
      )}
    >
      <DatePicker label="Data de retorno ao trabalho" value={data} min={inicioAfastamento || undefined} error={erro} onChange={(v) => { setData(v); setErro(''); }} />
    </Dialog>
  );
}
