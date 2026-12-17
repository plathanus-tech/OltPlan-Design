/**
 * Botão que, quando a pessoa tem MEI e empregador doméstico, abre um painel para escolher de qual empregador é a ação
 * (encerrar folha, emitir guia, reabrir). Cada folha e cada guia é de um empregador. Com um só empregador, vai direto.
 * Opção indisponível fica desabilitada e diz o motivo na própria linha (vale também no celular, que não tem tooltip).
 */
import { useRef, useState, type ReactNode } from 'react';
import { Button, Popover } from '../../../../index';
import { NOME_EMPREGADOR, type Empregador } from './folhaDados';
import styles from './Gestao.module.css';

export type OpcaoEmpregador = { empregador: Empregador; /** Se existir, a opção fica desabilitada e mostra este motivo. */ motivo?: string };

export function EscolhaEmpregador({ rotulo, variant = 'primary', opcoes, desabilitado, onEscolher }: {
  rotulo: ReactNode; variant?: 'primary' | 'secondary' | 'ghost'; opcoes: OpcaoEmpregador[]; desabilitado?: boolean; onEscolher: (e: Empregador) => void;
}) {
  const [aberto, setAberto] = useState(false);
  const ancora = useRef<HTMLSpanElement>(null);
  const unica = opcoes.length === 1;
  const clicar = () => (unica ? onEscolher(opcoes[0].empregador) : setAberto((v) => !v));
  return (
    <>
      <span ref={ancora} className={styles.escolhaAncora}>
        <Button variant={variant} disabled={desabilitado} aria-haspopup={unica ? undefined : 'menu'} aria-expanded={unica ? undefined : aberto} onClick={clicar}>{rotulo}</Button>
      </span>
      {!unica && (
        <Popover open={aberto} onClose={() => setAberto(false)} anchorRef={ancora} label="Escolha o empregador" align="start">
          <p className={styles.escolhaTitulo}>De qual empregador?</p>
          <ul className={styles.escolhaLista}>
            {opcoes.map((o) => (
              <li key={o.empregador}>
                <button type="button" className={styles.escolhaItem} disabled={Boolean(o.motivo)} onClick={() => { setAberto(false); onEscolher(o.empregador); }}>
                  <span>{NOME_EMPREGADOR[o.empregador]}</span>
                  {o.motivo && <span className={styles.escolhaMotivo}>{o.motivo}</span>}
                </button>
              </li>
            ))}
          </ul>
        </Popover>
      )}
    </>
  );
}
