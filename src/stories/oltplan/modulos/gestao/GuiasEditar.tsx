/**
 * Abater ou editar guia (Manual WEB MEI 4.3.1 e 4.3.2): abater guias DAE já pagas da mesma competência e escolher o que entra na nova guia
 * (quais tributos, valores menores que os calculados, quais trabalhadores têm FGTS). Mostra a prévia antes de emitir.
 * Nunca passa do valor calculado pelo eSocial. Os valores não incluídos precisam ser pagos em outra guia, com multa e juros se houver atraso.
 */
import { useMemo, useState } from 'react';
import { Plus, Trash } from '@phosphor-icons/react';
import { Button, Card, Checkbox, DatePicker, Feedback, Input } from '../../../../index';
import { PageHeader } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import { NOME_EMPREGADOR, tituloCompetencia, type Empregador } from './folhaDados';
import { HOJE, fgtsPorTrabalhador, guiaSelecao, linhasDoAno } from './guiasDados';
import { EmitirGuia } from './GuiasDialogs';
import { dataBr } from './util';
import styles from './Gestao.module.css';

const arred = (n: number) => Math.round(n * 100) / 100;
const paraNumero = (s: string) => Number(s.replace(/\D/g, '')) / 100;
const ehFgts = (nome: string) => nome.startsWith('FGTS');

export function GuiasEditar({ ctx, competencia, empregador }: { ctx: RotaCtx; /** Só para a story: competência e empregador (no app vêm da tela anterior). */ competencia?: string; empregador?: Empregador }) {
  const comp = competencia ?? guiaSelecao.competencia;
  const emp = empregador ?? guiaSelecao.empregador;
  const doisPerfis = ctx.perfis.length > 1;
  const linha = useMemo(() => linhasDoAno(Number(comp.slice(0, 4)), [emp]).find((l) => l.competencia === comp), [comp, emp]);
  const trabalhadores = useMemo(() => fgtsPorTrabalhador(comp, emp), [comp, emp]);

  const [abatidas, setAbatidas] = useState<string[]>([]);
  const [manuais, setManuais] = useState<string[]>([]);
  const [numero, setNumero] = useState('');
  const [incluir, setIncluir] = useState<Record<string, boolean>>({});
  const [editados, setEditados] = useState<Record<string, string>>({});
  const [comFgts, setComFgts] = useState<string[]>(trabalhadores.map((t) => t.id));
  const [data, setData] = useState(HOJE);
  const [emitindo, setEmitindo] = useState(false);

  if (!linha || linha.situacao === 'edicao') {
    return (
      <>
        <PageHeader titulo="Abater ou editar guia" />
        <div className={styles.coluna}>
          <Feedback type="warning" title="A folha desta competência não está encerrada" message="Só é possível abater ou editar a guia de uma folha encerrada." link={{ label: 'Ver consulta de guias', onClick: () => ctx.ir('guias') }} />
        </div>
      </>
    );
  }

  const pagasMes = linha.pagas;
  /* O abatimento só vale quando o pago não passa do calculado; se passar, o caminho é pedir restituição ao órgão arrecadador */
  const pagoAMais = linha.tributos.some((t) => pagasMes.some((p) => (p.porTributo[t.chave] ?? 0) > t.valor + 0.004));
  const abatidoDe = (chave: string) => (pagoAMais ? 0 : arred(pagasMes.filter((p) => abatidas.includes(p.id)).reduce((s, p) => s + (p.porTributo[chave] ?? 0), 0)));

  const fgtsCalculado = (nome: string) => arred(trabalhadores.filter((t) => comFgts.includes(t.id)).reduce((s, t) => s + (nome === 'FGTS' ? t.mensal : t.compensatorio), 0));
  const calculado = (t: { chave: string; nome: string; valor: number }) => (ehFgts(t.nome) ? fgtsCalculado(t.nome) : t.valor);
  const saldo = (t: { chave: string; nome: string; valor: number }) => Math.max(0, arred(calculado(t) - abatidoDe(t.chave)));
  const incluido = (chave: string) => incluir[chave] ?? true;
  const valorDe = (t: { chave: string; nome: string; valor: number }) => (ehFgts(t.nome) || editados[t.chave] === undefined ? saldo(t) : paraNumero(editados[t.chave]));
  const erro = (t: { chave: string; nome: string; valor: number }) => (!ehFgts(t.nome) && incluido(t.chave) && valorDe(t) > saldo(t) + 0.004 ? `Não pode passar de ${brl(saldo(t))}, o máximo permitido` : undefined);

  const itens = linha.tributos.filter((t) => incluido(t.chave) && valorDe(t) > 0).map((t) => ({ chave: t.chave, nome: t.nome, codigo: t.codigo, valor: valorDe(t) }));
  const totalNova = arred(itens.reduce((s, t) => s + t.valor, 0));
  const totalCalculado = arred(linha.tributos.reduce((s, t) => s + t.valor, 0));
  const totalAbatido = arred(linha.tributos.reduce((s, t) => s + abatidoDe(t.chave), 0));
  const deFora = arred(totalCalculado - totalAbatido - totalNova);
  const temErro = linha.tributos.some((t) => erro(t));
  const vencida = HOJE > linha.vencimento;

  const trocaAbatimento = (id: string, marcado: boolean) => { setEditados({}); setAbatidas((l) => (marcado ? [...l, id] : l.filter((x) => x !== id))); };
  const adicionarNumero = () => { const n = numero.replace(/\D/g, ''); if (n.length < 8) return; setManuais((l) => (l.includes(n) ? l : [...l, n])); setNumero(''); };
  const erroNumero = numero.trim() !== '' && numero.replace(/\D/g, '').length < 8 ? 'Informe o número completo da guia, só com dígitos' : undefined;

  return (
    <>
      <PageHeader titulo="Abater ou editar guia" apoio={`${tituloCompetencia(comp)}${doisPerfis ? ` · ${NOME_EMPREGADOR[emp]}` : ''}`} />
      <div className={styles.colunaDae}>
        <Card title="Pagamentos anteriores" subtitle="Abata guias DAE mensais já pagas desta competência para gerar uma guia só com o saldo" padding="lg" headingLevel={2}>
          <div className={styles.guiaCorpo}>
            {pagoAMais && <Feedback type="warning" title="Abatimento indisponível" message="O valor pago é maior que o calculado. Procure o órgão arrecadador (Receita Federal e/ou Caixa) para pedir a restituição do que foi pago a mais" />}
            {pagasMes.length === 0 && manuais.length === 0 && <p className={styles.daeApoio}>Nenhum pagamento processado para esta competência</p>}
            {pagasMes.map((p) => (
              <Checkbox
                key={p.id} disabled={pagoAMais} checked={abatidas.includes(p.id)} onChange={(e) => trocaAbatimento(p.id, e.target.checked)}
                label={`Guia ${p.numero} · paga em ${dataBr(p.pagoEm)} · ${brl(p.valor)}`}
              />
            ))}
            {manuais.map((n) => (
              <div key={n} className={styles.guiaPlano}>
                <span>Guia {n} · o valor será identificado pelo eSocial quando o pagamento for processado</span>
                <Button variant="ghost" iconOnly iconLeft={<Trash size={20} />} aria-label={`Remover a guia ${n}`} onClick={() => setManuais((l) => l.filter((x) => x !== n))} />
              </div>
            ))}
            <Input label="Número da guia anterior" value={numero} error={erroNumero} onChange={(e) => setNumero(e.target.value)} helperText="Use se o pagamento ainda não foi processado pelo eSocial" />
            <div><Button variant="secondary" iconLeft={<Plus size={18} />} disabled={pagoAMais || numero.replace(/\D/g, '').length < 8} onClick={adicionarNumero}>Adicionar guia</Button></div>
            <p className={styles.guiaLegenda}>Vale só para DAE mensal, e para contribuição previdenciária e FGTS</p>
          </div>
        </Card>

        <Card title="Valores da nova guia" subtitle="Escolha o que entra na guia. Você pode reduzir os valores, nunca aumentar" padding="lg" headingLevel={2}>
          <div className={styles.guiaCorpo}>
            <ul className={styles.editLista}>
              {linha.tributos.map((t) => (
                <li key={t.chave} className={styles.editLinha}>
                  <Checkbox label={`${t.nome} (${t.codigo})`} checked={incluido(t.chave)} onChange={(e) => setIncluir((m) => ({ ...m, [t.chave]: e.target.checked }))} />
                  <dl className={styles.editValores}>
                    <div><dt>Calculado</dt><dd>{brl(calculado(t))}</dd></div>
                    <div><dt>Abatido</dt><dd>{abatidoDe(t.chave) > 0 ? `− ${brl(abatidoDe(t.chave))}` : '—'}</dd></div>
                  </dl>
                  {ehFgts(t.nome) ? (
                    <p className={styles.editFixo}>{incluido(t.chave) ? brl(saldo(t)) : '—'}</p>
                  ) : (
                    <Input
                      aria-label={`Valor de ${t.nome} na nova guia`} mask="currency" disabled={!incluido(t.chave)} error={erro(t)}
                      value={editados[t.chave] ?? brl(saldo(t))} onChange={(e) => setEditados((m) => ({ ...m, [t.chave]: e.target.value }))}
                    />
                  )}
                </li>
              ))}
            </ul>
            {trabalhadores.length > 0 && (
              <fieldset className={styles.editFgts}>
                <legend>Trabalhadores com FGTS nesta guia</legend>
                <p className={styles.guiaLegenda}>O valor do FGTS de cada trabalhador não pode ser editado, só incluído ou não</p>
                {trabalhadores.map((t) => (
                  <Checkbox
                    key={t.id} label={`${t.nome} · ${brl(t.mensal + t.compensatorio)}`} checked={comFgts.includes(t.id)}
                    onChange={(e) => { setEditados({}); setComFgts((l) => (e.target.checked ? [...l, t.id] : l.filter((x) => x !== t.id))); }}
                  />
                ))}
              </fieldset>
            )}
            <DatePicker
              label="Data de pagamento" value={data} onChange={setData} disabled={!vencida} min={HOJE}
              helperText={vencida ? 'Até o último dia útil do mês da emissão' : `Só pode ser alterada depois do vencimento normal, em ${dataBr(linha.vencimento)}`}
            />
          </div>
        </Card>

        <Card title="Prévia da nova guia" padding="lg" headingLevel={2}>
          <div className={styles.guiaCorpo}>
            <div className={styles.tabelaRolavel}>
              <table className={styles.guiaTabela}>
                <caption className={styles.daeLegenda}>Resultado da edição</caption>
                <tbody>
                  <tr><th scope="row">Valor original calculado</th><td className={styles.num}>{brl(totalCalculado)}</td></tr>
                  <tr><th scope="row">Pagamentos anteriores abatidos</th><td className={styles.num}>{totalAbatido > 0 ? `− ${brl(totalAbatido)}` : '—'}</td></tr>
                  <tr><th scope="row">Fora desta guia</th><td className={styles.num}>{deFora > 0 ? `− ${brl(deFora)}` : '—'}</td></tr>
                  <tr className={styles.guiaTotal}><th scope="row">Total da nova guia</th><td className={styles.num}>{brl(totalNova)}</td></tr>
                </tbody>
              </table>
            </div>
            {deFora > 0 && <p className={styles.daeApoio}>O que ficou de fora precisa ser pago em outra guia e pode ter multa e juros, conforme a data do pagamento</p>}
            {manuais.length > 0 && <p className={styles.daeApoio}>As guias informadas pelo número serão abatidas quando o eSocial identificar o pagamento. Este total ainda não considera esse abatimento</p>}
          </div>
        </Card>

        <div className={styles.acoes}>
          <Button disabled={temErro || totalNova <= 0} onClick={() => setEmitindo(true)}>Emitir DAE</Button>
          <Button variant="ghost" onClick={() => ctx.ir('guias')}>Cancelar</Button>
        </div>
      </div>
      <EmitirGuia
        aberto={emitindo} linha={linha} tributos={itens} abatido={totalAbatido} editada doisPerfis={doisPerfis} pagarAte={vencida ? data : undefined}
        onClose={() => setEmitindo(false)}
      />
    </>
  );
}
