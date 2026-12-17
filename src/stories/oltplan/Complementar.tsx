/**
 * Complementação cadastral (depois da contratação): o que falta para usar tudo, em grupos curtos.
 * Nada aqui bloqueia o app: cada grupo mostra se está concluído, pendente ou necessário para uma funcionalidade.
 * SIMULAÇÕES: consulta do CNPJ (BrasilAPI no produto) e gravação. Nada é enviado nem salvo.
 */
import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle, WarningCircle } from '@phosphor-icons/react';
import {
  Accordion, Address, AddressFields, Badge, Button, Card, Checkbox, DatePicker, Dropdown, EMPTY_ADDRESS, Feedback, Input, MultiSelect, Progress, Stack,
  isValidCnpj, onlyDigits,
} from '../../index';
import { PageHeader, useCompacto } from './Shell';
import { ESTADO_CIVIL } from './modulos/gestao/esocial';
import { CNAES_EXEMPLO, CNPJ_EXEMPLO, Perfil } from './mock';
import { APOIO_LOCAL_TRABALHO, Busca, Cnae, consultarCnpj } from './cadastroUtil';
import styles from './Complementar.module.css';

export type GrupoId = 'pessoal' | 'empresa' | 'trabalho';
export interface Grupo { id: GrupoId; titulo: string; apoio: string; /** Funcionalidade que depende deste grupo. */ necessarioPara?: string }

/** Grupos de informação, de acordo com os perfis escolhidos na contratação. */
export function gruposDe(perfis: Perfil[]): Grupo[] {
  return [
    { id: 'pessoal', titulo: 'Dados pessoais', apoio: 'Nascimento, profissão, estado civil e endereço de quem responde pela conta.' },
    ...(perfis.includes('mei') ? [{ id: 'empresa' as const, titulo: 'Dados do MEI', apoio: 'Conferimos o seu CNPJ e você só confirma.', necessarioPara: 'emitir notas fiscais' }] : []),
    ...(perfis.includes('empregador') ? [{ id: 'trabalho' as const, titulo: 'Local de trabalho', apoio: APOIO_LOCAL_TRABALHO, necessarioPara: 'cadastrar colaboradores' }] : []),
  ];
}

type Erros = Record<string, string>;
const HOJE_ISO = new Date().toISOString().slice(0, 10);

/** Estado de um grupo como aparece no cartão de progresso e na lista. */
export function EstadoGrupo({ grupo, feito }: { grupo: Grupo; feito: boolean }) {
  if (feito) return <Badge status="success" icon={<CheckCircle size={14} weight="fill" />}>Concluído</Badge>;
  if (grupo.necessarioPara) return <Badge status="warning" dot>Necessário para {grupo.necessarioPara}</Badge>;
  return <Badge status="neutral" dot>Pendente</Badge>;
}

/** Estado no cabeçalho do grupo: ícone e cor dizem se já foi preenchido ou se falta. No celular só o ícone (com rótulo para leitor de tela). */
export function EstadoCurto({ feito }: { feito: boolean }) {
  const celular = useCompacto();
  const rotulo = feito ? 'Concluído' : 'Falta preencher';
  if (celular) {
    return (
      <span className={feito ? styles.iconeFeito : styles.iconeFalta} role="img" aria-label={rotulo}>
        {feito ? <CheckCircle size={24} weight="fill" /> : <WarningCircle size={24} weight="fill" />}
      </span>
    );
  }
  return feito
    ? <Badge status="success" icon={<CheckCircle size={14} weight="fill" />}>{rotulo}</Badge>
    : <Badge status="warning" icon={<WarningCircle size={14} weight="fill" />}>{rotulo}</Badge>;
}

export interface ComplementarProps {
  perfis: Perfil[];
  /** Grupos já concluídos. */
  feitos: GrupoId[];
  /** Chamado ao salvar um grupo. */
  onSalvar?: (id: GrupoId) => void;
  onNavigate?: (id: string) => void;
  /** Abre este grupo já com os erros de validação (revisão da tela de erro). */
  erroEm?: GrupoId;
}

export function Complementar({ perfis, feitos, onSalvar, onNavigate, erroEm }: ComplementarProps) {
  const grupos = gruposDe(perfis);
  const [aberto, setAberto] = useState<GrupoId | null>(erroEm ?? grupos.find((g) => !feitos.includes(g.id))?.id ?? null);
  const [rev, setRev] = useState(0);
  const total = grupos.length;
  const feitosAgora = grupos.filter((g) => feitos.includes(g.id)).length;

  // Dados que os grupos compartilham (o endereço da casa vale como sugestão para os outros)
  const [endCasa, setEndCasa] = useState<Address>(EMPTY_ADDRESS);

  return (
    <>
      <PageHeader titulo="Complete seu cadastro" apoio="Sem pressa: você já pode usar o app. Pedimos isto quando uma função precisar" />
      <div className={styles.coluna}>
        <Card>
          <Progress
            label="Cadastro" status="neutral" value={feitosAgora} max={total}
            valueText={feitosAgora === total ? 'Tudo completo' : `${feitosAgora} de ${total} grupos concluídos`}
          />
        </Card>

        <Accordion
          key={rev} headingLevel={2} allowMultiple defaultOpenIndex={aberto ? [grupos.findIndex((x) => x.id === aberto)] : []}
          items={grupos.map((g) => {
            const feito = feitos.includes(g.id);
            const fechar = () => { setAberto(null); setRev((r) => r + 1); };
            const salvar = () => { onSalvar?.(g.id); setAberto(grupos.find((x) => x.id !== g.id && !feitos.includes(x.id))?.id ?? null); setRev((r) => r + 1); };
            return {
              title: g.titulo,
              subtitle: !feito && g.necessarioPara ? <span className={styles.apoioTag}><span>{g.apoio}</span><Badge status="warning" dot>Necessário para {g.necessarioPara}</Badge></span> : g.apoio,
              meta: <EstadoCurto feito={feito} />,
              content: (
                <>
                  {g.id === 'pessoal' && <GrupoPessoal end={endCasa} onEnd={setEndCasa} comErros={erroEm === g.id} onSalvar={salvar} onCancelar={fechar} />}
                  {g.id === 'empresa' && <GrupoEmpresa endCasa={endCasa} comErros={erroEm === g.id} onSalvar={salvar} onCancelar={fechar} />}
                  {g.id === 'trabalho' && <GrupoTrabalho endCasa={endCasa} comErros={erroEm === g.id} onSalvar={salvar} onCancelar={fechar} />}
                </>
              ),
            };
          })}
        />

        {onNavigate && feitosAgora === total && <Button variant="secondary" onClick={() => onNavigate('inicio')}>Voltar ao início</Button>}
      </div>
    </>
  );
}

interface GrupoProps { onSalvar: () => void; onCancelar: () => void; comErros?: boolean }

function Acoes({ onCancelar }: { onCancelar: () => void }) {
  return (
    <div className={styles.acoes}>
      <Button type="button" variant="ghost" onClick={onCancelar}>Preencher depois</Button>
      <Button type="submit">Salvar</Button>
    </div>
  );
}

function GrupoPessoal({ end, onEnd, comErros, onSalvar, onCancelar }: GrupoProps & { end: Address; onEnd: (a: Address) => void }) {
  const [nasc, setNasc] = useState('');
  const [profissao, setProfissao] = useState('');
  const [estadoCivil, setEstadoCivil] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const limpar = (campo: string) => setErros((x) => ({ ...x, [campo]: '' }));
  const validar = (): Erros => {
    const e: Erros = {};
    if (!nasc) e.nascimento = 'Informe a data de nascimento.';
    if (!profissao.trim()) e.profissao = 'Informe sua profissão.';
    if (!estadoCivil) e.estadoCivil = 'Escolha o estado civil.';
    if (!end.cep || !end.number) e.endereco = 'Informe o CEP e o número do endereço.';
    return e;
  };
  useEffect(() => { if (comErros) setErros(validar()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (!Object.keys(e).length) onSalvar();
  };
  return (
    <form onSubmit={enviar} noValidate>
      <Stack gap="lg">
        <DatePicker
          label="Data de nascimento" autoComplete="bday" value={nasc} max={HOJE_ISO} error={erros.nascimento}
          onChange={(v) => { setNasc(v); limpar('nascimento'); }}
        />
        <Stack gap="md">
          <Input label="Profissão" required autoComplete="organization-title" value={profissao} error={erros.profissao} onChange={(e) => { setProfissao(e.target.value); limpar('profissao'); }} />
          <Dropdown label="Estado civil" required placeholder="Escolha" options={ESTADO_CIVIL} value={estadoCivil} error={erros.estadoCivil} onChange={(v) => { setEstadoCivil(v); limpar('estadoCivil'); }} />
        </Stack>
        <Stack gap="md">
          <h3 className={styles.secao}>Endereço residencial</h3>
          <AddressFields streetType value={end} onChange={onEnd} errors={erros.endereco ? { cep: erros.endereco } : undefined} />
        </Stack>
        <Acoes onCancelar={onCancelar} />
      </Stack>
    </form>
  );
}

function GrupoEmpresa({ endCasa, comErros, onSalvar, onCancelar }: GrupoProps & { endCasa: Address }) {
  const [cnpj, setCnpj] = useState(comErros ? '' : CNPJ_EXEMPLO.cnpj);
  const [busca, setBusca] = useState<Busca>('parado');
  const [razao, setRazao] = useState('');
  const [fantasia, setFantasia] = useState('');
  const [inicio, setInicio] = useState('');
  const [primarias, setPrimarias] = useState<string[]>([]);
  const [secundarias, setSecundarias] = useState<string[]>([]);
  const [apiCnaes, setApiCnaes] = useState<Cnae[]>([]);
  const [igual, setIgual] = useState(false);
  const [end, setEnd] = useState<Address>(EMPTY_ADDRESS);
  const [erros, setErros] = useState<Erros>({});

  // CNPJ completo e válido: busca sozinha. Se a consulta falhar, os campos ficam livres para preencher.
  useEffect(() => {
    const d = onlyDigits(cnpj);
    if (d.length < 14 || !isValidCnpj(cnpj)) { setBusca('parado'); return; }
    setBusca('buscando');
    const ctl = new AbortController();
    const preencher = (r: { razao: string; fantasia: string; inicio: string; principal: Cnae; secundarias: Cnae[] }) => {
      setApiCnaes([r.principal, ...r.secundarias]);
      setRazao(r.razao); setFantasia(r.fantasia); setInicio(r.inicio); setPrimarias([r.principal.value]); setSecundarias(r.secundarias.map((c) => c.value));
      setBusca('ok');
    };
    if (d === CNPJ_EXEMPLO.cnpj) {
      const t = window.setTimeout(() => preencher({
        razao: CNPJ_EXEMPLO.razaoSocial, fantasia: CNPJ_EXEMPLO.nomeFantasia, inicio: CNPJ_EXEMPLO.inicioAtividade, principal: CNAES_EXEMPLO[0], secundarias: [CNAES_EXEMPLO[1], CNAES_EXEMPLO[2]],
      }), 800);
      return () => window.clearTimeout(t);
    }
    consultarCnpj(d, ctl.signal).then(preencher).catch((e) => { if (e?.name !== 'AbortError') setBusca('falha'); });
    return () => ctl.abort();
  }, [cnpj]);

  const opcoes = [...CNAES_EXEMPLO, ...apiCnaes.filter((c) => !CNAES_EXEMPLO.some((x) => x.value === c.value))];
  const validar = (): Erros => {
    const e: Erros = {};
    if (!isValidCnpj(cnpj)) e.cnpj = 'Informe um CNPJ válido.';
    if (!razao.trim()) e.razao = 'Informe a razão social.';
    if (!inicio) e.inicio = 'Informe a data de início da atividade.';
    if (!primarias.length) e.primarias = 'Escolha ao menos uma atividade primária.';
    if (!igual && (!end.cep || !end.number)) e.endereco = 'Informe o CEP e o número do endereço da empresa.';
    return e;
  };
  useEffect(() => { if (comErros) setErros(validar()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (!Object.keys(e).length) onSalvar();
  };

  return (
    <form onSubmit={enviar} noValidate>
      <Stack gap="lg">
        <Stack gap="md">
          <Input
            label="CNPJ" mask="cnpj" inputMode="numeric" value={cnpj} error={erros.cnpj}
            helperText={busca === 'buscando' ? 'Buscando os dados da empresa…' : undefined}
            success={busca === 'ok' ? 'Encontramos os dados. Confira e corrija se precisar.' : undefined}
            onChange={(e) => setCnpj(e.target.value)}
          />
          {busca === 'falha' && <Feedback type="warning" message="Não conseguimos buscar os dados agora. Preencha abaixo, sem problema." />}
          <Input label="Razão social" value={razao} error={erros.razao} onChange={(e) => setRazao(e.target.value)} />
          <Input label="Nome fantasia" optional value={fantasia} onChange={(e) => setFantasia(e.target.value)} />
          <DatePicker label="Início de atividade" value={inicio} max={HOJE_ISO} error={erros.inicio} onChange={(v) => { setInicio(v); setErros((x) => ({ ...x, inicio: '' })); }} />
          <MultiSelect
            label="Atividade primária" placeholder="Escolha uma ou mais" options={opcoes.filter((c) => !secundarias.includes(c.value))} value={primarias} error={erros.primarias}
            helperText={busca === 'ok' ? 'Vem da Receita Federal. Você pode adicionar ou tirar atividades' : undefined}
            onChange={(v) => { setPrimarias(v); setErros((x) => ({ ...x, primarias: '' })); }}
          />
          <MultiSelect
            label="Atividades secundárias" optional placeholder="Escolha uma ou mais" options={opcoes.filter((c) => !primarias.includes(c.value))}
            value={secundarias} onChange={setSecundarias} helperText={secundarias.length > 1 ? `${secundarias.length} atividades escolhidas.` : undefined}
          />
        </Stack>
        <Stack gap="md">
          <h3 className={styles.secao}>Endereço da empresa</h3>
          <Checkbox
            label={endCasa.cep ? 'É o mesmo endereço onde eu moro' : 'É o mesmo endereço onde eu moro (preencha “Dados pessoais” antes)'}
            checked={igual} disabled={!endCasa.cep} onChange={(e) => setIgual(e.target.checked)}
          />
          {!igual && <AddressFields streetType value={end} onChange={setEnd} errors={erros.endereco ? { cep: erros.endereco } : undefined} />}
        </Stack>
        <Acoes onCancelar={onCancelar} />
      </Stack>
    </form>
  );
}

function GrupoTrabalho({ endCasa, comErros, onSalvar, onCancelar }: GrupoProps & { endCasa: Address }) {
  const [igual, setIgual] = useState(false);
  const [end, setEnd] = useState<Address>(EMPTY_ADDRESS);
  const [erros, setErros] = useState<Erros>({});
  const validar = (): Erros => (!igual && (!end.cep || !end.number) ? { endereco: 'Informe o CEP e o número do local de trabalho.' } : {});
  useEffect(() => { if (comErros) setErros(validar()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (!Object.keys(e).length) onSalvar();
  };
  return (
    <form onSubmit={enviar} noValidate>
      <Stack gap="lg">
        <Stack gap="md">
          <Checkbox
            label={endCasa.cep ? 'É o mesmo endereço onde eu moro' : 'É o mesmo endereço onde eu moro (preencha “Dados pessoais” antes)'}
            checked={igual} disabled={!endCasa.cep} onChange={(e) => setIgual(e.target.checked)}
          />
          {!igual && <AddressFields streetType value={end} onChange={setEnd} errors={erros.endereco ? { cep: erros.endereco } : undefined} />}
          <Feedback type="info" message="As outras informações do eSocial (como os dados do colaborador) serão pedidas quando você cadastrar o primeiro." />
        </Stack>
        <Acoes onCancelar={onCancelar} />
      </Stack>
    </form>
  );
}
