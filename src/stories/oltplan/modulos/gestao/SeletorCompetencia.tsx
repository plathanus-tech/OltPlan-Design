/** Seletor de competência da folha: botão compacto que abre um popover (desktop) ou bottom sheet (celular) com ano e meses. */
import { useRef, useState } from 'react';
import { CalendarBlank, CaretDown, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { Button, Dialog, Popover } from '../../../../index';
import { useCompacto } from '../../Shell';
import { ANOS_FOLHA, MESES_FOLHA, anoDe, mesDe, tituloCompetencia } from './folhaDados';
import styles from './Gestao.module.css';

type Props = { competencia: string; onChange: (competencia: string) => void; /** Competência vigente: o atalho "Ir para o mês atual" aparece quando se está em outra. */ atual: string; /** Só para a story: abre o seletor. */ abertoInicial?: boolean };

export function SeletorCompetencia({ competencia, onChange, atual, abertoInicial = false }: Props) {
  const celular = useCompacto();
  const ancora = useRef<HTMLSpanElement>(null);
  const [aberto, setAberto] = useState(abertoInicial);
  // O ano navegado dentro do painel; começa no da competência escolhida a cada abertura
  const [ano, setAno] = useState(Number(anoDe(competencia)));
  const mes = mesDe(competencia);
  const maisNovo = Math.max(...ANOS_FOLHA);
  const maisAntigo = Math.min(...ANOS_FOLHA);
  const meses = MESES_FOLHA.filter((m) => m.value !== '13');
  const decimo = MESES_FOLHA.find((m) => m.value === '13');

  const abrir = () => { setAno(Number(anoDe(competencia))); setAberto(true); };
  const escolher = (valor: string) => { onChange(`${ano}-${valor}`); setAberto(false); };
  const noMesAtual = () => { onChange(atual); setAberto(false); };
  const selecionada = (valor: string) => Number(anoDe(competencia)) === ano && valor === mes;

  const opcao = (m: { value: string; label: string }) => (
    <Button
      key={m.value} variant={selecionada(m.value) ? 'primary' : 'ghost'} aria-pressed={selecionada(m.value)}
      aria-label={`${m.label} de ${ano}`} onClick={() => escolher(m.value)}
    >
      {m.value === '13' ? m.label : m.label.slice(0, 3)}
    </Button>
  );

  const conteudo = (
    <div role="group" aria-label="Competência da folha" className={styles.competenciaCorpo}>
      <div className={styles.competenciaAno}>
        <Button variant="ghost" iconOnly iconLeft={<CaretLeft size={20} />} aria-label="Ano anterior" disabled={ano <= maisAntigo} onClick={() => setAno(ano - 1)} />
        <strong className={styles.competenciaAnoValor} aria-live="polite">{ano}</strong>
        <Button variant="ghost" iconOnly iconLeft={<CaretRight size={20} />} aria-label="Próximo ano" disabled={ano >= maisNovo} onClick={() => setAno(ano + 1)} />
      </div>
      <div className={styles.competenciaMeses}>{meses.map(opcao)}</div>
      {decimo && <div className={styles.competenciaDecimo}>{opcao(decimo)}</div>}
      {competencia !== atual && <Button variant="ghost" onClick={noMesAtual}>Ir para o mês atual</Button>}
    </div>
  );

  return (
    <div className={styles.competencia}>
      <span ref={ancora} className={styles.competenciaGatilho}>
        <Button
          variant="outline" iconLeft={<CalendarBlank size={20} />} iconRight={<CaretDown size={16} />}
          aria-haspopup="dialog" aria-expanded={aberto} aria-label={`Competência: ${tituloCompetencia(competencia)}. Alterar`}
          onClick={() => (aberto ? setAberto(false) : abrir())}
        >
          {tituloCompetencia(competencia)}
        </Button>
      </span>
      {celular ? (
        <Dialog open={aberto} onClose={() => setAberto(false)} title="Competência da folha" size="sm" sheet>{conteudo}</Dialog>
      ) : (
        <Popover open={aberto} onClose={() => setAberto(false)} anchorRef={ancora} label="Competência da folha" align="start">{conteudo}</Popover>
      )}
    </div>
  );
}
