import { CheckCircle, XCircle, Warning, Info, X } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import styles from './Feedback.module.css';

const ICONS = {
  success: <CheckCircle size={18} />,
  error:   <XCircle size={18} />,
  warning: <Warning size={18} />,
  info:    <Info size={18} />,
};

export interface FeedbackLink {
  /** Texto visível do link (ex.: "Falar com o suporte"). */
  label: string;
  /** Destino. Com `href` o link é renderizado como `<a>`. */
  href?: string;
  /** Ação ao clicar. Só com `onClick` (sem `href`) é renderizado como `<button>`. */
  onClick?: () => void;
}

export interface FeedbackProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  /** Link de ação dentro da mensagem, logo abaixo do texto (ex.: "Falar com o suporte").
   *  Com `href` é um `<a>`; só com `onClick`, um botão. Sublinhado (não depende só da cor). */
  link?: FeedbackLink;
  /** Segundo link, ao lado do primeiro (ex.: “Tentar de novo” e “Atualizar cartão”). Só com `link`. */
  secondaryLink?: FeedbackLink;
  dismissible?: boolean;
  onDismiss?: () => void;
  /** Rótulo do botão de fechar (i18n). */
  dismissLabel?: string;
  /** Por padrão: `alert` para error/warning (interrompe) e `status` para success/info (educado). */
  role?: 'alert' | 'status';
}

/** Mensagem de status inline (banner). Para confirmações efêmeras use `Toast`. */
const renderLink = (l: FeedbackLink) => (l.href
  ? <a className={styles.link} href={l.href} onClick={l.onClick}>{l.label}</a>
  : <button className={styles.link} type="button" onClick={l.onClick}>{l.label}</button>);

export function Feedback({ type, message, title, link, secondaryLink, dismissible, onDismiss, dismissLabel = 'Fechar', role }: FeedbackProps) {
  const liveRole = role ?? (type === 'error' || type === 'warning' ? 'alert' : 'status');
  return (
    <div className={cx(styles.alert, styles[type])} role={liveRole}>
      <span className={styles.icon} aria-hidden="true">{ICONS[type]}</span>
      <div className={styles.body}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.message}>{message}</div>
        {link && (secondaryLink
          ? <div className={styles.links}>{renderLink(link)}{renderLink(secondaryLink)}</div>
          : renderLink(link))}
      </div>
      {dismissible && (
        <button className={styles.dismiss} onClick={onDismiss} aria-label={dismissLabel} type="button">
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
