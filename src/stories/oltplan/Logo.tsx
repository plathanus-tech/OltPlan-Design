/** Logo do OltPlan (Manual de Marca): monograma OP + nome ao lado. Arquivos SVG (vetoriais). */
import icone from '../../assets/brand/op-icone.svg';
import iconeSemFundo from '../../assets/brand/op-icone-sem-fundo.svg';
import nomeAzul from '../../assets/brand/oltplan-nome-azul.svg';
import nomeBranco from '../../assets/brand/oltplan-nome-branco.svg';
import styles from './Logo.module.css';

/**
 * `fundo="escuro"` usa o nome em branco e o monograma sem o quadrado azul (só o OP em branco), sempre.
 * `fundo="claro"` usa a versão colorida, sempre.
 * `fundo="auto"` (padrão) segue o tema: colorido no claro e tudo em branco no modo escuro, para manter o contraste.
 */
export function Logo({ somenteIcone = false, fundo = 'auto' }: { somenteIcone?: boolean; fundo?: 'auto' | 'claro' | 'escuro' }) {
  const claro = fundo !== 'escuro';
  const escuro = fundo !== 'claro';
  const classe = (base: string, versao: 'claro' | 'escuro') => [base, fundo === 'auto' ? (versao === 'claro' ? styles.versaoClara : styles.versaoEscura) : ''].filter(Boolean).join(' ');
  return (
    <span className={styles.logo} role="img" aria-label="OltPlan">
      {claro && <img className={classe(styles.icone, 'claro')} src={icone} alt="" />}
      {escuro && <img className={classe(styles.icone, 'escuro')} src={iconeSemFundo} alt="" />}
      {!somenteIcone && claro && <img className={classe(styles.nome, 'claro')} src={nomeAzul} alt="" />}
      {!somenteIcone && escuro && <img className={classe(styles.nome, 'escuro')} src={nomeBranco} alt="" />}
    </span>
  );
}
