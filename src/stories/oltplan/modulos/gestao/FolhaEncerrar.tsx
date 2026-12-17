/** Encerrar a folha do mês: prévia do DAE para conferir e confirmar; depois, a guia, os recibos e o relatório. */
import { useState } from 'react';
import { Info } from '@phosphor-icons/react';
import { InfoPopover } from '../InfoPopover';
import { Button, Card, Feedback, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { colaboradoresDoPerfil } from './mock';
import {
  COMPETENCIA_VIGENTE, NOME_EMPREGADOR, type Empregador, calcularDae, encerrarFolha, folhaSelecao, mesDe, referencia, remuneracaoDe, remuneracaoExcluida, situacaoFolha, totais,
} from './folhaDados';
import { dataBr, useFocoTitulo } from './util';
import styles from './Gestao.module.css';

export type EstadoFolhaEncerrar = 'previa' | 'encerrada' | 'erro-confirmar';

export function FolhaEncerrar({ ctx, estado = 'previa', competencia, empregador }: { ctx: RotaCtx; estado?: EstadoFolhaEncerrar; /** Só para a story: de qual empregador é a folha (no app vem da escolha na tela anterior). */ empregador?: Empregador; /** Só para a story: mês aberto (no app vem da tela anterior). */ competencia?: string }) {
  const comp = competencia ?? (folhaSelecao.competencia || COMPETENCIA_VIGENTE);
  const { show } = useToast();
  /* a folha e a guia são de um empregador: com um só perfil é ele; com MEI e doméstico, o escolhido na tela anterior */
  const emp: Empregador = empregador ?? (ctx.perfis.length === 1 ? (ctx.perfis[0] === 'mei' ? 'mei' : 'domestico') : folhaSelecao.empregador);
  const doisPerfis = ctx.perfis.length > 1;
  const [encerrada] = useState(estado === 'encerrada' || situacaoFolha(comp, emp) === 'concluida');
  const [enviando, setEnviando] = useState(false);
  const [falhou, setFalhou] = useState(estado === 'erro-confirmar');
  useFocoTitulo(String(encerrada));

  const doEmpregador = colaboradoresDoPerfil(ctx.perfis).filter((c) => c.vinculo === emp);
  const dados = doEmpregador.filter((c) => !remuneracaoExcluida(c.id, comp)).map((c) => {
    const t = totais(remuneracaoDe(c, comp));
    return { salario: c.salario, vencimentos: t.vencimentos, inss: t.inss };
  });
  const semRemuneracao = doEmpregador.filter((c) => remuneracaoExcluida(c.id, comp)).length;
  /* só MEI: o DAE do MEI reúne INSS do empregado, INSS patronal de 3%, FGTS mensal de 8% e o IRRF do empregado, quando houver (sem DARF separado); sem GILRAT nem FGTS compensatório */
  const soMei = emp === 'mei';
  const dae = calcularDae(dados, comp, soMei);
  const confirmar = () => {
    setFalhou(false); setEnviando(true);
    window.setTimeout(() => {
      setEnviando(false);
      if (estado === 'erro-confirmar') { setFalhou(true); return; }
      encerrarFolha(comp, emp);
      show({ type: 'success', message: doisPerfis ? `Folha de ${NOME_EMPREGADOR[emp]} encerrada. A guia DAE e os recibos já podem ser emitidos.` : 'Folha encerrada. A guia DAE e os recibos já podem ser emitidos.' });
      ctx.ir('folha');
    }, 900);
  };
  const emitir = (o: string) => show({ type: 'success', message: `${o} emitido.` });

  return (
    <>
      <PageHeader
        titulo="Encerrar folha"
        apoio={encerrada ? undefined : 'Confira os valores da guia antes de confirmar. Depois de encerrada, a folha não pode mais ser alterada sem reabrir'}
      />
      <div className={styles.colunaDae}>
        {encerrada && <Feedback type="success" title="Folha de pagamento encerrada com sucesso" message="A guia DAE, os recibos e o relatório consolidado já podem ser emitidos" />}
        {!encerrada && semRemuneracao > 0 && (
          <Feedback
            type="warning" title={semRemuneracao === 1 ? '1 colaborador sem remuneração nesta competência' : `${semRemuneracao} colaboradores sem remuneração nesta competência`}
            message="Eles não entram na guia. Para incluí-los, volte à folha e recalcule ou informe a remuneração."
          />
        )}
        {falhou && <Feedback type="error" title="Não conseguimos encerrar a folha" message="Nada foi alterado. Tente de novo em instantes." />}
        {doisPerfis && <p className={styles.competenciaBarra}>Empregador: <strong>{NOME_EMPREGADOR[emp]}</strong></p>}
        <p className={styles.competenciaBarra}>Competência da folha (mês/ano): <strong>{referencia(comp)}</strong></p>
        {encerrada && (
          <p className={styles.daeApoio}>
            Para acompanhar ou editar a guia, acesse <a href="#guias" className={styles.linkTexto} onClick={(e) => { e.preventDefault(); ctx.ir('guias'); }}>Guias</a>.
          </p>
        )}
        <section aria-labelledby="dae-titulo" className={styles.daeSecao}>
          <h2 id="dae-titulo" className={styles.daeTitulo}>Prévia do DAE</h2>
          {encerrada && (
            <div className={styles.daeEmitir}>
              <Button onClick={() => emitir('Guia')}>Emitir guia</Button>
              <Button variant="secondary" onClick={() => emitir('Recibos')}>Emitir recibos</Button>
              <Button variant="secondary" onClick={() => emitir('Relatório consolidado')}>Emitir relatório consolidado</Button>
            </div>
          )}
          <Card padding="lg">
            <table className={styles.dae}>
              <caption className={styles.daeLegenda}>Bases de cálculo</caption>
              <thead><tr><th scope="col">Bases de cálculo</th><th scope="col">Valor R$</th></tr></thead>
              <tbody>
                <tr><th scope="row">{soMei ? 'Contribuição Previdenciária Patronal' : 'Contribuição Previdenciária do Empregador Doméstico'}<InfoPopover nome={soMei ? 'Contribuição Previdenciária Patronal' : 'Contribuição Previdenciária do Empregador Doméstico'}>{soMei ? 'Base de cálculo da contribuição previdenciária patronal e da contribuição descontada do empregado. ' : 'Base de cálculo da contribuição previdenciária patronal, da contribuição descontada do empregado e do GILRAT. '}Em caso de salário-maternidade, o desconto da contribuição do segurado será efetuado diretamente pelo INSS quando do pagamento do benefício</InfoPopover></th><td>{brl(dae.base)}</td></tr>
                <tr><th scope="row">FGTS</th><td>{brl(dae.fgtsBase)}</td></tr>
                <tr className={styles.daeFilha}><th scope="row">FGTS mensal</th><td>{brl(dae.base)}</td></tr>
                {dae.segunda13 > 0 && <tr className={styles.daeFilha}><th scope="row">FGTS sobre 2ª parcela de 13º salário<InfoPopover nome="FGTS sobre 2ª parcela de 13º salário">Base de cálculo para recolhimento do FGTS sobre 13º salário, obtido da folha de décimo terceiro. Corresponde ao valor do 13º salário menos o desconto do adiantamento dos trabalhadores</InfoPopover></th><td>{brl(dae.segunda13)}</td></tr>}
              </tbody>
            </table>
            <table className={styles.dae}>
              <caption className={styles.daeLegenda}>Valores a recolher no DAE</caption>
              <thead><tr><th scope="col" colSpan={2} className={styles.daeCentro}>Valores a recolher no DAE com vencimento até {dataBr(dae.vencimento)}<InfoPopover nome="Prazo de recolhimento">{soMei ? 'O prazo para recolhimento é o dia 20 do mês seguinte à competência ou o dia útil imediatamente anterior' : 'O prazo para recolhimento é o dia 20 do mês de vencimento ou o dia útil imediatamente anterior'}</InfoPopover></th></tr></thead>
              <tbody>
                {dae.recolher.map((r) => <tr key={r.nome}><th scope="row">{r.nome}</th><td>{brl(r.valor)}</td></tr>)}
                <tr className={styles.daeTotal}><th scope="row">Total</th><td>{brl(dae.total)}</td></tr>
              </tbody>
            </table>
          </Card>
        </section>
        {!encerrada && (
          <div className={styles.acoes}>
            <Button variant="ghost" onClick={() => ctx.ir('folha')}>Cancelar</Button>
            <Button loading={enviando} loadingLabel="Encerrando" onClick={confirmar}>Confirmar</Button>
          </div>
        )}
        {encerrada && <div className={styles.acoes}><Button variant="ghost" onClick={() => ctx.ir('folha')}>Voltar</Button></div>}
        {!encerrada && (
        <aside className={styles.daeNotas} aria-label="Observações sobre a guia">
          <Info size={20} aria-hidden="true" />
          <div>
            <>
                <p>As informações prestadas têm caráter declaratório e constituem instrumento hábil e suficiente para a exigência dos tributos e encargos apurados</p>
                {mesDe(comp) === '12' && <p>No DAE desta competência será incluída a importância devida a título de FGTS incidente sobre o saldo restante (2ª parcela) do 13º salário{soMei ? '' : ', bem como o valor do imposto de renda incidente sobre o valor total pago a título de 13º salário'}</p>}
            </>
          </div>
        </aside>
        )}
      </div>
    </>
  );
}
