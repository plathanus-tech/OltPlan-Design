/**
 * REGRA DO "i" (info) NO PRODUTO — sempre abre com clique/toque, nunca só por hover (no celular não há hover):
 * 1. Explica um termo ou valor, em um parágrafo curto, sem título  → `InfoPopover` (painel junto ao "i").
 * 2. Explica um assunto, com título, várias partes ou lista       → `Dialog` (no celular, de baixo para cima), aberto por um botão "i".
 * 3. `Tooltip` só dá nome a botão que tem apenas ícone (ex.: "Excluir"); nunca carrega informação.
 * O botão "i" é sempre o mesmo (`BotaoInfo`): ícone de 20px, área de toque de 32px.
 */
import { ButtonHTMLAttributes, ReactNode, RefObject, useRef, useState } from 'react';
import { Info } from '@phosphor-icons/react';
import { Popover } from '../../../index';
import styles from './InfoPopover.module.css';

/** Botão "i" padrão do produto (use direto quando a explicação abre um Dialog). */
export function BotaoInfo({ nome, ancoraRef, ...rest }: { nome: string; ancoraRef?: RefObject<HTMLSpanElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <span ref={ancoraRef} className={styles.ancora}>
      <button type="button" className={styles.botao} aria-label={`Explicação: ${nome}`} {...rest}><Info size={20} aria-hidden="true" /></button>
    </span>
  );
}

/** "i" que abre, ao clicar, uma explicação curta num painel junto dele. `nome` = o termo explicado. */
export function InfoPopover({ nome, children }: { nome: string; children: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const ancora = useRef<HTMLSpanElement>(null);
  return (
    <>
      <BotaoInfo nome={nome} ancoraRef={ancora} aria-expanded={aberto} onClick={() => setAberto((v) => !v)} />
      <Popover open={aberto} onClose={() => setAberto(false)} anchorRef={ancora} label={`Explicação: ${nome}`} align="start">
        <p className={styles.texto}>{children}</p>
      </Popover>
    </>
  );
}
