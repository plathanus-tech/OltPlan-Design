/** Janelas de Consultar guias pagas: detalhar a composição da guia DAE e emitir a guia (visualizar, imprimir, salvar). */
import { useState } from 'react';
import { Eye, FileArrowDown, Printer } from '@phosphor-icons/react';
import { Button, Dialog, Feedback, useToast } from '../../../../index';
import { brl } from '../../mock';
import { NOME_EMPREGADOR, tituloCompetencia, type Empregador } from './folhaDados';
import { HOJE, acrescimos, type LinhaGuia, type Tributo } from './guiasDados';
import { dataBr } from './util';
import styles from './Gestao.module.css';

/** Composição da guia DAE (não é o detalhe da folha de cada colaborador): valor por código de receita, juros e multa. */
export function DetalharGuia({ linha, doisPerfis, onClose }: { linha: LinhaGuia | null; doisPerfis: boolean; onClose: () => void }) {
  return (
    <Dialog
      open={linha !== null} onClose={onClose} size="md" sheet title="Detalhar guia"
      subtitle={linha ? `${tituloCompetencia(linha.competencia)}${doisPerfis ? ` · ${NOME_EMPREGADOR[linha.empregador]}` : ''}` : undefined}
    >
      {linha && (
        <div className={styles.guiaCorpo}>
          <div className={styles.tabelaRolavel}>
            <table className={styles.guiaTabela}>
              <caption className={styles.daeLegenda}>Composição da guia DAE</caption>
              <thead><tr><th scope="col">Tributo ou encargo</th><th scope="col">Código de receita</th><th scope="col" className={styles.num}>Declarado</th><th scope="col" className={styles.num}>Pago</th></tr></thead>
              <tbody>
                {linha.tributos.map((t) => (
                  <tr key={t.chave}>
                    <th scope="row">{t.nome}</th><td>{t.codigo}</td><td className={styles.num}>{brl(t.valor)}</td>
                    <td className={styles.num}>{linha.pagas.length ? brl(linha.pagas[0].porTributo[t.chave] ?? 0) : '—'}</td>
                  </tr>
                ))}
                <tr><th scope="row">Multa e juros</th><td>—</td><td className={styles.num}>—</td><td className={styles.num}>{linha.jurosMulta > 0 ? brl(linha.jurosMulta) : '—'}</td></tr>
                <tr className={styles.guiaTotal}><th scope="row">Total</th><td /><td className={styles.num}>{brl(linha.declarado ?? 0)}</td><td className={styles.num}>{brl(linha.pago + linha.jurosMulta)}</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.daeApoio}>Pago mostra só o que já foi processado, e pode levar alguns dias depois do pagamento. A coluna Pago da lista não inclui multa e juros. Não há detalhamento do FGTS por trabalhador</p>
        </div>
      )}
    </Dialog>
  );
}

/**
 * Emitir guia: gera o DAE com o valor total devido da competência, com acréscimos se houver atraso, sem abater pagamentos anteriores.
 * No fluxo Abater ou editar, `tributos` e `abatido` trazem o resultado da edição. Emitir não é pagar.
 */
export function EmitirGuia({ aberto, linha, tributos, abatido = 0, editada = false, doisPerfis, pagarAte, jaGerada = false, onClose, onGerada }: {
  /** Guia já emitida antes: abre direto em "Guia DAE gerada", pronta para visualizar, imprimir ou salvar. */ jaGerada?: boolean; aberto: boolean; linha: { competencia: string; empregador: Empregador; vencimento: string }; tributos: Tributo[]; abatido?: number; editada?: boolean; doisPerfis: boolean; /** Data de pagamento escolhida no fluxo Abater ou editar (só depois do vencimento). */ pagarAte?: string; onClose: () => void; /** Avisa a tela de origem que a guia foi gerada (emitida, não paga). */ onGerada?: () => void;
}) {
  const { show } = useToast();
  const [gerando, setGerando] = useState(false);
  const [gerada, setGerada] = useState(jaGerada);
  const [previa, setPrevia] = useState(false);
  const valor = Math.round(tributos.reduce((t, x) => t + x.valor, 0) * 100) / 100;
  const ac = acrescimos(valor, linha.vencimento);
  const total = Math.round((valor + ac.total) * 100) / 100;
  const fechar = () => { setGerada(false); setPrevia(false); setGerando(false); onClose(); };
  const gerar = () => { setGerando(true); window.setTimeout(() => { setGerando(false); setGerada(true); onGerada?.(); }, 900); };
  const subtitulo = `${tituloCompetencia(linha.competencia)}${doisPerfis ? ` · ${NOME_EMPREGADOR[linha.empregador]}` : ''}`;

  return (
    <Dialog
      // Tamanho lg: com o modal médio, os três botões da guia gerada não cabem em uma linha no desktop e o último quebra
      open={aberto} onClose={fechar} size="lg" sheet title={gerada ? 'Guia DAE gerada' : 'Emitir guia'} subtitle={subtitulo}
      actions={gerada ? (
        <>
          <Button variant="ghost" iconLeft={<Eye size={18} />} aria-expanded={previa} onClick={() => setPrevia((v) => !v)}>Visualizar</Button>
          <Button variant="secondary" iconLeft={<Printer size={18} />} onClick={() => show({ type: 'success', message: 'Guia enviada para impressão.' })}>Imprimir</Button>
          <Button iconLeft={<FileArrowDown size={18} />} onClick={() => show({ type: 'success', message: 'Guia salva em PDF.' })}>Salvar em PDF</Button>
        </>
      ) : (
        <>
          <Button variant="ghost" onClick={fechar}>Cancelar</Button>
          <Button loading={gerando} loadingLabel="Gerando" onClick={gerar} disabled={valor <= 0}>Gerar guia</Button>
        </>
      )}
    >
      <div className={styles.guiaCorpo}>
        {gerada && <Feedback type="success" title="Guia gerada" message="Emitir a guia não confirma o pagamento. Depois de pagar, o valor pode levar alguns dias para aparecer como pago" />}
        {(!gerada || previa) && (
          <div className={styles.tabelaRolavel}>
            <table className={styles.guiaTabela}>
              <caption className={styles.daeLegenda}>Valores da guia</caption>
              <thead><tr><th scope="col">Tributo ou encargo</th><th scope="col" className={styles.num}>Valor R$</th></tr></thead>
              <tbody>
                {tributos.map((t) => <tr key={t.chave}><th scope="row">{t.nome}</th><td className={styles.num}>{brl(t.valor)}</td></tr>)}
                {abatido > 0 && <tr><th scope="row">Pagamentos anteriores abatidos</th><td className={styles.num}>− {brl(abatido)}</td></tr>}
                {ac.total > 0 && <tr><th scope="row">Multa e juros por atraso ({ac.dias} dias)</th><td className={styles.num}>{brl(ac.total)}</td></tr>}
                <tr className={styles.guiaTotal}><th scope="row">Total a pagar</th><td className={styles.num}>{brl(total)}</td></tr>
              </tbody>
            </table>
          </div>
        )}
        <p className={styles.daeApoio}>
          {gerada ? `Pague até ${dataBr(pagarAte ?? (ac.dias > 0 ? HOJE : linha.vencimento))} na rede bancária credenciada` : editada
            ? 'Esta guia traz só os valores escolhidos. O que ficou de fora precisa ser pago em outra guia e pode ter multa e juros'
            : 'A guia sai com o valor total devido da competência, mesmo que já existam pagamentos anteriores. Para pagar só o que falta, use Abater ou editar'}
        </p>
      </div>
    </Dialog>
  );
}
