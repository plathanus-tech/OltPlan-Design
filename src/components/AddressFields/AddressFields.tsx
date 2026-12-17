import { useEffect, useId, useRef, useState } from 'react';
import { ArrowSquareOut } from '@phosphor-icons/react';
import { Dropdown } from '../Dropdown/Dropdown';
import { Input } from '../Input/Input';
import { Spinner } from '../Spinner/Spinner';
import { BRAZIL_STATES, CepLookup, lookupViaCep } from '../../utils/cep';
import { onlyDigits } from '../../utils/masks';
import styles from './AddressFields.module.css';

export interface Address {
  /** CEP formatado (`00000-000`). */
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  /** Sigla da UF (`SP`). */
  state: string;
  /** Tipo do endereço (Rua, Avenida…), usado só com `streetType` ligado. Vale o rótulo de `STREET_TYPES`. */
  streetType?: string;
}

/** Tipos de endereço (logradouro) do campo opcional “Tipo de endereço”. */
export const STREET_TYPES = ['Rua', 'Avenida', 'Alameda', 'Travessa', 'Estrada', 'Rodovia', 'Servidão', 'Viela', 'Praça', 'Largo', 'Condomínio', 'Outro'].map((t) => ({ label: t, value: t }));

/** Separa o tipo do começo da rua (“Rua das Flores” vira Rua + “das Flores”), pois a busca de CEP traz os dois juntos. */
function separarTipo(street: string): { tipo: string; nome: string } | null {
  const m = STREET_TYPES.find((t) => t.value !== 'Outro' && street.toLowerCase().startsWith(`${t.value.toLowerCase()} `));
  return m ? { tipo: m.value, nome: street.slice(m.value.length + 1).trim() } : null;
}

/** Busca por endereço ou CEP dos Correios (oficial). */
export const CORREIOS_CEP_SEARCH = 'https://buscacepinter.correios.com.br/app/endereco/index.php';

export const EMPTY_ADDRESS: Address = { cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' };

export interface AddressFieldsLabels {
  cep: string;
  street: string;
  /** Rótulo do tipo de endereço (com `streetType`). */
  streetType: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  statePlaceholder: string;
  /** Ajuda do CEP (vazia por padrão: o preenchimento pelo CEP já é esperado). O link “Não sei meu CEP” vem depois. */
  cepHelper: string;
  /** Link no fim da ajuda (e do erro) do CEP, para quem não sabe o próprio CEP. */
  cepSearch: string;
  /** Aviso para leitor de tela de que o link abre em nova aba. */
  newTab: string;
  searching: string;
  notFound: string;
  failed: string;
  /** Anúncio ao preencher; `{address}` é trocado pelo endereço encontrado. */
  filled: string;
}

const DEFAULT_LABELS: AddressFieldsLabels = {
  cep: 'CEP',
  street: 'Rua',
  streetType: 'Tipo de endereço',
  number: 'Número',
  complement: 'Complemento',
  neighborhood: 'Bairro',
  city: 'Cidade',
  state: 'UF',
  statePlaceholder: 'Selecione',
  cepHelper: '',
  cepSearch: 'Não sei meu CEP',
  newTab: '(abre em nova aba)',
  searching: 'Buscando endereço…',
  notFound: 'CEP não encontrado. Confira os números ou preencha o endereço abaixo.',
  failed: 'Não foi possível buscar o CEP agora. Preencha o endereço abaixo.',
  filled: 'Endereço preenchido: {address}.',
};

export interface AddressFieldsProps {
  value: Address;
  onChange: (value: Address) => void;
  /**
   * Busca do endereço pelo CEP. Padrão: ViaCEP direto do navegador (`lookupViaCep`). Se o produto tiver backend,
   * pode passar uma função que consulte por ele (assim o CEP e o IP da pessoa não vão para terceiros).
   */
  lookup?: CepLookup;
  /**
   * Página para a pessoa descobrir o próprio CEP, no link “Não sei meu CEP” no fim da ajuda e do erro do CEP
   * (abre em nova aba).
   * Padrão: Busca CEP dos Correios. Passe `null` para esconder o link.
   */
  cepSearchUrl?: string | null;
  /** Todos os campos opcionais (ex.: endereço alternativo). Complemento é sempre opcional. */
  optional?: boolean;
  /** Com `optional`, não repete "(opcional)" em cada campo: use quando o título ou subtítulo do bloco já diz que é opcional. */
  hideOptionalTag?: boolean;
  /** Erros de validação por campo, ex.: `{ number: 'Informe o número.' }`. */
  errors?: Partial<Record<keyof Address, string>>;
  disabled?: boolean;
  /** Esconde Cidade e UF (o CEP ainda os preenche no `value`). Use quando a tela já perguntou o município antes, para não repetir. */
  hideCityState?: boolean;
  /**
   * Liga o campo “Tipo de endereço” (Rua, Avenida…): ao lado do endereço no desktop e acima dele no celular. Com ele, o campo
   * da rua passa a se chamar “Endereço” e a busca por CEP já separa o tipo quando ele vem no começo do nome.
   */
  streetType?: boolean;
  /** Textos (i18n). */
  labels?: Partial<AddressFieldsLabels>;
}

/**
 * Endereço brasileiro com preenchimento pelo CEP: ao completar os 8 dígitos, busca e preenche rua, bairro, cidade e
 * UF (continuam editáveis) e leva o foco ao Número (ou à Rua, em CEP geral de cidade). CEP não encontrado ou falha
 * na busca nunca travam o formulário: a pessoa preenche à mão. Use sempre este componente para endereço.
 */
export function AddressFields({
  value, onChange, lookup = lookupViaCep, cepSearchUrl = CORREIOS_CEP_SEARCH, optional, hideOptionalTag, errors = {}, disabled, hideCityState, streetType: comTipo, labels: labelsProp,
}: AddressFieldsProps) {
  const labels = { ...DEFAULT_LABELS, ...(comTipo ? { street: 'Endereço' } : {}), ...labelsProp };
  const uid = useId();
  const id = (f: keyof Address) => `${uid}-${f}`;
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'notFound' | 'failed'>('idle');
  const [announce, setAnnounce] = useState('');
  const lastLooked = useRef('');
  // Refs: a resposta da busca chega depois e deve usar o valor mais recente (não o do momento em que buscou)
  const valueRef = useRef(value);
  valueRef.current = value;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const lookupRef = useRef(lookup);
  lookupRef.current = lookup;
  const comTipoRef = useRef(comTipo);
  comTipoRef.current = comTipo;

  const set = (field: keyof Address) => (v: string) => onChange({ ...value, [field]: v });

  const cepDigits = onlyDigits(value.cep);
  useEffect(() => {
    if (cepDigits.length !== 8) {
      // CEP apagado ou incompleto: libera uma nova busca quando completar de novo
      if (lastLooked.current) { lastLooked.current = ''; setStatus('idle'); setAnnounce(''); }
      return;
    }
    if (cepDigits === lastLooked.current) return;
    lastLooked.current = cepDigits;
    const ctrl = new AbortController();
    let done = false;
    setStatus('loading');
    setAnnounce(labels.searching);
    lookupRef.current(cepDigits, ctrl.signal)
      .then((found) => {
        done = true;
        if (ctrl.signal.aborted) return;
        if (!found) { setStatus('notFound'); setAnnounce(labels.notFound); return; }
        // Novo CEP: o endereço anterior não vale mais; número e complemento ficam como estão
        const sep = comTipoRef.current ? separarTipo(found.street) : null;
        onChangeRef.current({
          ...valueRef.current, street: sep ? sep.nome : found.street, neighborhood: found.neighborhood, city: found.city, state: found.state,
          ...(sep ? { streetType: sep.tipo } : {}),
        });
        setStatus('found');
        const parts = [found.street, found.neighborhood, `${found.city} – ${found.state}`].filter(Boolean).join(', ');
        setAnnounce(labels.filled.replace('{address}', parts));
        // CEP geral de cidade (sem rua): foco na Rua; senão, direto no Número
        document.getElementById(id(found.street ? 'number' : 'street'))?.focus();
      })
      .catch((err: unknown) => {
        done = true;
        if (ctrl.signal.aborted || (err as { name?: string })?.name === 'AbortError') return;
        setStatus('failed');
        setAnnounce(labels.failed);
      });
    return () => {
      ctrl.abort();
      // Abortada antes de responder (ex.: CEP trocado): permite buscar o mesmo CEP de novo
      if (!done && lastLooked.current === cepDigits) lastLooked.current = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cepDigits]);

  const loading = status === 'loading';
  // “Não sei meu CEP” no fim da mensagem que estiver visível (ajuda, falha ou CEP não encontrado)
  const cepLink = cepSearchUrl ? (
    <>
      {' '}
      <a className={styles.cepSearch} href={cepSearchUrl} target="_blank" rel="noopener noreferrer">
        {labels.cepSearch}
        <ArrowSquareOut size={12} aria-hidden="true" />
        <span className={styles.srOnly}> {labels.newTab}</span>
      </a>
    </>
  ) : null;
  const withLink = (text: string) => (text ? <>{text}{cepLink}</> : cepLink ?? undefined);
  const cepError = errors.cep ?? (status === 'notFound' ? withLink(labels.notFound) : undefined);
  const cepHelper = withLink(status === 'failed' ? labels.failed : labels.cepHelper);
  const common = { optional: optional && !hideOptionalTag, disabled, required: !optional };

  return (
    <div className={styles.grid}>
      <span className={styles.srOnly} role="status">{announce}</span>
      <Input
        {...common} id={id('cep')} className={styles.cep} label={labels.cep} mask="cep" placeholder="00000-000"
        value={value.cep} onChange={(e) => set('cep')(e.target.value)}
        helperText={cepHelper} error={cepError} aria-busy={loading || undefined}
        iconRight={loading ? <Spinner size="sm" label={labels.searching} /> : undefined}
      />
      {comTipo && <Dropdown
        {...common} className={styles.streetType} label={labels.streetType} options={STREET_TYPES}
        placeholder={labels.statePlaceholder} value={value.streetType ?? ''} onChange={set('streetType')} error={errors.streetType}
      />}
      <Input
        {...common} id={id('street')} className={comTipo ? styles.streetWithType : styles.street} label={labels.street} autoComplete="address-line1"
        value={value.street} onChange={(e) => set('street')(e.target.value)} error={errors.street}
      />
      <Input
        {...common} id={id('number')} className={styles.number} label={labels.number} inputMode="numeric"
        value={value.number} onChange={(e) => set('number')(e.target.value)} error={errors.number}
      />
      <Input
        id={id('complement')} className={styles.complement} label={labels.complement} autoComplete="address-line2" optional={!hideOptionalTag}
        disabled={disabled} value={value.complement} onChange={(e) => set('complement')(e.target.value)} error={errors.complement}
      />
      <Input
        {...common} id={id('neighborhood')} className={styles.neighborhood} label={labels.neighborhood} autoComplete="address-level3"
        value={value.neighborhood} onChange={(e) => set('neighborhood')(e.target.value)} error={errors.neighborhood}
      />
      {!hideCityState && <Input
        {...common} id={id('city')} className={styles.city} label={labels.city} autoComplete="address-level2"
        value={value.city} onChange={(e) => set('city')(e.target.value)} error={errors.city}
      />}
      {!hideCityState && <Dropdown
        {...common} className={styles.state} label={labels.state} options={BRAZIL_STATES} searchable
        placeholder={labels.statePlaceholder} value={value.state} onChange={set('state')} error={errors.state}
      />}
    </div>
  );
}
