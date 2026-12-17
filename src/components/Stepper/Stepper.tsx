import { Check, ExclamationMark } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import styles from './Stepper.module.css';

export interface StepperStep {
  label: string;
  /** Texto de apoio sob o rótulo (aparece no desktop). */
  description?: string;
}

export interface StepperLabels {
  /** Nome da lista de etapas. */
  list: string;
  /** Posição da etapa; `{n}` e `{total}` são trocados. */
  position: string;
  completed: string;
  current: string;
  pending: string;
  error: string;
}

const DEFAULT_LABELS: StepperLabels = {
  list: 'Etapas',
  position: 'Etapa {n} de {total}',
  completed: 'concluída',
  current: 'atual',
  pending: 'pendente',
  error: 'com erro',
};

export interface StepperProps {
  steps: StepperStep[];
  /** Índice da etapa atual (começa em 0). As anteriores ficam como concluídas. */
  current: number;
  /** Índices das etapas com erro (ex.: validação falhou ao voltar para revisar). */
  errors?: number[];
  /**
   * Torna as etapas **concluídas** (e as com erro) clicáveis, para voltar a elas. As pendentes nunca são clicáveis:
   * avançar é sempre pelo botão “Continuar” do formulário, que valida a etapa atual.
   */
  onStepClick?: (index: number) => void;
  /** `horizontal` (padrão): rótulos sob os círculos. `vertical`: lista com rótulo e descrição ao lado. */
  orientation?: 'horizontal' | 'vertical';
  /** Textos de acessibilidade (i18n). */
  labels?: Partial<StepperLabels>;
  className?: string;
}

type State = 'completed' | 'current' | 'pending' | 'error';

/**
 * Progresso de um fluxo em etapas (cadastro longo, assistente). Só mostra onde a pessoa está: os botões
 * “Voltar”/“Continuar” ficam no formulário. Em espaço estreito (≤ 640px do próprio Stepper, ex.: celular),
 * mantém os círculos e mostra só o nome da etapa atual, embaixo do círculo dela.
 */
export function Stepper({
  steps, current, errors = [], onStepClick, orientation = 'horizontal', labels: labelsProp, className,
}: StepperProps) {
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const total = steps.length;
  const position = (i: number) => labels.position.replace('{n}', String(i + 1)).replace('{total}', String(total));
  const stateOf = (i: number): State =>
    errors.includes(i) ? 'error' : i < current ? 'completed' : i === current ? 'current' : 'pending';

  return (
    <div className={cx(styles.root, styles[orientation], className)}>
      <ol className={styles.list} aria-label={labels.list}>
        {steps.map((step, i) => {
          const state = stateOf(i);
          const clickable = Boolean(onStepClick) && i !== current && (state === 'completed' || state === 'error');
          const content = (
            <>
              <span className={styles.marker} aria-hidden="true">
                {state === 'completed' ? <Check size={16} weight="bold" />
                  : state === 'error' ? <ExclamationMark size={16} weight="bold" />
                  : i + 1}
              </span>
              <span className={styles.text}>
                <span className={styles.label}>{step.label}</span>
                {step.description && <span className={styles.description}>{step.description}</span>}
                <span className={styles.srOnly}>, {position(i)}, {labels[state]}</span>
              </span>
            </>
          );
          return (
            <li
              key={i}
              className={cx(styles.step, styles[state], i < current && styles.passed)}
              aria-current={i === current ? 'step' : undefined}
            >
              {clickable ? (
                <button type="button" className={cx(styles.item, styles.clickable)} onClick={() => onStepClick?.(i)}>
                  {content}
                </button>
              ) : (
                <div className={styles.item}>{content}</div>
              )}
              {i < total - 1 && <span className={styles.connector} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
