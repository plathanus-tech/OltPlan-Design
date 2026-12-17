/**
 * Novo colaborador em 4 passos (dados pessoais, endereço, contrato, dependentes), com os campos do cadastro do
 * trabalhador no eSocial (S-2200) que a cliente enviou. Também exporta a lista e o cadastro de dependentes,
 * usados na aba Dependentes do detalhe.
 */
import { FormEvent, useEffect, useRef, useState } from 'react';
import { PencilSimple, Plus, Trash, UsersThree } from '@phosphor-icons/react';
import {
  AddressFields, Button, Card, Checkbox, DatePicker, Drawer, Dropdown, EmptyState, Feedback, Input, RadioButton, Stack, Stepper, Textarea,
  isValidCnpj, isValidCpf, onlyDigits, useToast, type Address,
} from '../../../../index';
import { PageHeader } from '../../Shell';
import { CartaoRegistro, LinhaTitulo, ListaRegistros, MenuAcoes, Meta, Metas } from '../ListaCards';
import type { RotaCtx } from '../tipos';
import {
  CBOS, DEFICIENCIAS, ESTADO_CIVIL, GRAU_INSTRUCAO, MES_DATA_BASE, NATUREZA_ATIVIDADE, PAISES, RACA_COR, SEXO, TEMPO_PARCIAL, TIPO_ADMISSAO,
  TIPO_DEPENDENTE, TIPO_JORNADA, UNIDADE_PAGAMENTO, rotuloDe,
} from './esocial';
import { registrarCadastro, type Dependente, type Vinculo } from './mock';
import { useEsocial } from './esocialVinculo';
import { VincularEsocial } from './VincularEsocial';
import { cpfMascarado, dataBr } from './util';
import styles from './Gestao.module.css';
import vendas from '../vendas/Vendas.module.css';

type Erros = Record<string, string>;
const HOJE = new Date().toISOString().slice(0, 10);
const dataCompleta = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
const simNao = [{ label: 'Não', value: 'nao' }, { label: 'Sim', value: 'sim' }];
const ETAPAS = [{ label: 'Pessoais' }, { label: 'Endereço' }, { label: 'Contrato' }, { label: 'Dependentes' }];
/** CNPJ do MEI (fictício): vem do cadastro da empresa, não é digitado. */
const CNPJ_DO_MEI = '12.345.678/0001-95';
const mascaraCaepf = (v: string) => onlyDigits(v).slice(0, 14).replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/\/(\d{3})(\d)/, '/$1-$2');
const ENDERECO_VAZIO: Address = { cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' };

export type EstadoNovoForm = 'padrao' | 'erros' | 'erro-salvar' | 'dependentes' | 'endereco' | 'contrato' | 'horas-parcial' | 'adm-transferencia' | 'adm-consorcio' | 'adm-cpf' | 'unidade-variavel';

/* ---------------------------------------------------------------- Dependentes */

const DEP_VAZIO: Dependente = { nome: '', cpf: '', nascimento: '', parentesco: '', tipo: '', ir: '', salarioFamilia: '', incapacidade: '' };
export const DEP_EXEMPLO: Dependente = {
  nome: 'Pedro Barbosa Santos', cpf: '390.533.447-05', nascimento: '2016-04-11', parentesco: 'Filho(a) ou enteado(a)', tipo: '03', ir: 'sim', salarioFamilia: 'sim', incapacidade: 'nao',
};

/** Cadastro e edição de um dependente (painel lateral). */
export function DependenteDrawer({ aberto, inicial, onFechar, onSalvar }: { aberto: boolean; inicial: Dependente | null; onFechar: () => void; onSalvar: (d: Dependente) => void }) {
  const [d, setD] = useState<Dependente>(DEP_VAZIO);
  const [erros, setErros] = useState<Erros>({});
  useEffect(() => { if (aberto) { setD(inicial ?? DEP_VAZIO); setErros({}); } }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (parte: Partial<Dependente>) => { setD((x) => ({ ...x, ...parte })); setErros((e) => { const n = { ...e }; Object.keys(parte).forEach((k) => delete n[k]); return n; }); };

  const salvar = () => {
    const e: Erros = {};
    if (d.nome.trim().split(/\s+/).length < 2) e.nome = 'Informe o nome completo do dependente.';
    if (d.cpf && !isValidCpf(d.cpf)) e.cpf = 'Informe um CPF válido ou deixe em branco.';
    if (!dataCompleta(d.nascimento)) e.nascimento = 'Informe a data de nascimento.';
    if (!d.ir) e.ir = 'Escolha se é dependente de imposto de renda.';
    if (!d.salarioFamilia) e.salarioFamilia = 'Escolha se é dependente de salário-família.';
    setErros(e);
    if (Object.keys(e).length) return;
    onSalvar({ ...d, parentesco: d.tipo ? rotuloDe(TIPO_DEPENDENTE, d.tipo).replace(/^\d+ · /, '') : 'Não informado' });
  };

  return (
    <Drawer
      open={aberto} onClose={onFechar} title={inicial ? 'Editar dependente' : 'Adicionar dependente'}
      subtitle="Dependentes entram no cálculo do imposto de renda e do salário-família"
      actions={(
        <>
          <Button variant="ghost" onClick={onFechar}>Cancelar</Button>
          <Button onClick={salvar}>{inicial ? 'Salvar dependente' : 'Adicionar'}</Button>
        </>
      )}
    >
      <Stack gap="md">
        <Input label="Nome completo" autoComplete="off" value={d.nome} error={erros.nome} onChange={(e) => set({ nome: e.target.value })} />
        <Input label="CPF" optional mask="cpf" inputMode="numeric" value={d.cpf} error={erros.cpf} onChange={(e) => set({ cpf: e.target.value })} />
        <DatePicker label="Data de nascimento" value={d.nascimento} max={HOJE} error={erros.nascimento} onChange={(v) => set({ nascimento: v })} />
        <Dropdown label="Tipo do dependente" optional placeholder="Escolha o tipo" options={TIPO_DEPENDENTE} value={d.tipo} onChange={(v) => set({ tipo: v })} />
        <div>
          <RadioButton name="dep-ir" label="Dependente de imposto de renda?" orientation="horizontal" options={simNao} value={d.ir} error={erros.ir} onChange={(v) => set({ ir: v })} />
        </div>
        <div>
          <RadioButton name="dep-sf" label="Dependente de salário-família?" orientation="horizontal" options={simNao} value={d.salarioFamilia} error={erros.salarioFamilia} onChange={(v) => set({ salarioFamilia: v })} />
          <p className={styles.ajudaCampo}>Filho até 14 anos ou inválido dá direito ao salário-família, para quem ganha até o limite do governo</p>
        </div>
        <div>
          <RadioButton name="dep-inc" label="Tem incapacidade física ou mental?" orientation="horizontal" options={simNao} value={d.incapacidade} onChange={(v) => set({ incapacidade: v })} />
          <p className={styles.ajudaCampo}>Se a incapacidade impede o dependente de trabalhar, ele continua dependente mesmo depois da idade limite</p>
        </div>
      </Stack>
    </Drawer>
  );
}

/** Lista dos dependentes com editar/remover e o botão de adicionar. */
export function ListaDependentes({ deps, onChange, erro }: { deps: Dependente[]; onChange: (l: Dependente[]) => void; erro?: string }) {
  const { show } = useToast();
  const [aberto, setAberto] = useState(false);
  const [editando, setEditando] = useState<number | null>(null);
  const abrir = (i: number | null) => { setEditando(i); setAberto(true); };
  const adicionar = <Button type="button" variant="secondary" iconLeft={<Plus size={18} />} onClick={() => abrir(null)}>Adicionar dependente</Button>;

  return (
    <Stack gap="md">
      {erro && <Feedback type="error" message={erro} />}
      {deps.length === 0 ? (
        <Card padding="lg">
          <EmptyState icon={<UsersThree size={32} />} title="Nenhum dependente cadastrado" description="Adicione filhos, cônjuge ou outras pessoas que dependem do colaborador." action={adicionar} />
        </Card>
      ) : (
        <>
          <ListaRegistros label="Dependentes">
            {deps.map((d, i) => (
              <CartaoRegistro
                key={`${d.nome}-${i}`} href={`#dependente-${i}`} onAbrir={() => abrir(i)}
                menu={(
                  <MenuAcoes rotulo={`Ações: ${d.nome}`} acoes={[
                    { rotulo: 'Editar dependente', icone: <PencilSimple size={20} />, onClick: () => abrir(i) },
                    { rotulo: 'Remover dependente', icone: <Trash size={20} />, onClick: () => { onChange(deps.filter((_, j) => j !== i)); show({ type: 'success', message: 'Dependente removido.' }); } },
                  ]} />
                )}
              >
                <LinhaTitulo titulo={d.nome} />
                <Metas>
                  <Meta rotulo="Tipo" valor={d.parentesco} />
                  <Meta rotulo="Nascimento" valor={d.nascimento ? dataBr(d.nascimento) : '—'} />
                  <Meta rotulo="CPF" valor={d.cpf ? cpfMascarado(d.cpf) : 'Não informado'} />
                  <Meta rotulo="Imposto de renda" valor={d.ir === 'sim' ? 'Sim' : 'Não'} />
                  <Meta rotulo="Salário-família" valor={d.salarioFamilia === 'sim' ? 'Sim' : 'Não'} />
                </Metas>
              </CartaoRegistro>
            ))}
          </ListaRegistros>
          <div>{adicionar}</div>
        </>
      )}
      <DependenteDrawer
        aberto={aberto} inicial={editando === null ? null : deps[editando]} onFechar={() => setAberto(false)}
        onSalvar={(d) => {
          onChange(editando === null ? [...deps, d] : deps.map((x, j) => (j === editando ? d : x)));
          setAberto(false);
          show({ type: 'success', message: editando === null ? 'Dependente adicionado.' : 'Dependente atualizado.' });
        }}
      />
    </Stack>
  );
}

/* ---------------------------------------------------------------- Formulário em passos */

type Dados = {
  nome: string; cpf: string; nasc: string; nomeSocial: string; celular: string; sexo: string; raca: string; estadoCivil: string; instrucao: string;
  paisNasc: string; dtChegada: string; paisNac: string; pcd: string; deficiencias: string[]; obsPcd: string;
  residencia: 'brasil' | 'exterior'; endereco: Address; paisRes: string; endExterior: string; cidadeExterior: string; postalExterior: string;
  admissao: string; matricula: string; tipoAdm: string; natureza: string; mesBase: string; cnpjSindicato: string;
  cargo: string; cbo: string; unidadePag: string; salario: string; descSalVar: string; inscricao: string;
  empAnterior: string; matrAnterior: string; dtTransf: string; cpfAntigo: string; dtAltCpf: string;
  horasSemanais: string; tipoJornada: string; tempoParcial: string; descJornada: string; noturno: string;
  temDep: string; deps: Dependente[];
};

const vazio = (): Dados => ({
  nome: '', cpf: '', nasc: '', nomeSocial: '', celular: '', sexo: '', raca: '', estadoCivil: '', instrucao: '', paisNasc: '105', dtChegada: '', paisNac: '105',
  pcd: 'nao', deficiencias: [], obsPcd: '', residencia: 'brasil', endereco: ENDERECO_VAZIO, paisRes: '', endExterior: '', cidadeExterior: '', postalExterior: '',
  admissao: '', matricula: '', tipoAdm: '1', natureza: '1', mesBase: '', cnpjSindicato: '',
  cargo: '', cbo: '', unidadePag: '', salario: '', descSalVar: '', inscricao: '',
  empAnterior: '', matrAnterior: '', dtTransf: '', cpfAntigo: '', dtAltCpf: '',
  horasSemanais: '', tipoJornada: '', tempoParcial: '', descJornada: '', noturno: '',
  temDep: '', deps: [],
});
/** Dados de exemplo para as stories que começam no meio do cadastro. */
const preenchido = (soEmp: boolean, comDep: boolean): Dados => ({
  ...vazio(), nome: 'Claudia Aparecida Siqueira', cpf: '529.982.247-25', nasc: '1989-10-23', sexo: 'F', raca: '3', instrucao: '07',
  endereco: { cep: '01310-100', street: 'Avenida Paulista', number: '1000', complement: 'Apto 52', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' },
  admissao: '2026-12-01', matricula: '1', mesBase: '12', cnpjSindicato: '10.290.910/0001-00', cargo: soEmp ? 'Empregada doméstica' : 'Cozinheira', cbo: soEmp ? '512105' : '513205',
  unidadePag: '5', salario: '1621,00', inscricao: soEmp ? '123.456.789/001-09' : '', horasSemanais: '44', tipoJornada: '4', tempoParcial: '0', descJornada: 'Segunda a sábado, das 8h às 16h48, com 1 hora de almoço', noturno: 'nao', temDep: comDep ? 'sim' : '', deps: comDep ? [DEP_EXEMPLO] : [],
});

/** Limite de horas semanais de cada opção de tempo parcial (a opção 0 não é tempo parcial: vale o máximo de 44). */
const LIMITE_TEMPO_PARCIAL: Record<string, number> = { '1': 25, '2': 30, '3': 26 };

export function NovoColaboradorPassos({ ctx, vinculoInicial, meiComColaborador = true, estado = 'padrao' }: { ctx: RotaCtx; vinculoInicial?: Vinculo; /** O MEI já tem o seu colaborador (limite de 1): com os dois perfis, a opção MEI fica desabilitada. */ meiComColaborador?: boolean; estado?: EstadoNovoForm }) {
  const { show } = useToast();
  // Com os dois perfis (MEI e empregador) a pessoa escolhe de qual cadastro é o colaborador; com um só, o vínculo já é conhecido
  const ambos = ctx.perfis.includes('mei') && ctx.perfis.includes('empregador');
  const meiBloqueado = ambos && meiComColaborador;
  const [vinculo, setVinculo] = useState<Vinculo | ''>(ambos ? (meiBloqueado && vinculoInicial === 'mei' ? '' : (vinculoInicial ?? '')) : ctx.perfis.includes('mei') ? 'mei' : 'domestico');
  const soEmp = vinculo === 'domestico';
  const [d, setD] = useState<Dados>(() => {
    if (estado === 'erro-salvar' || estado === 'dependentes') return preenchido(soEmp, true);
    // Abrem na etapa pedida com as anteriores preenchidas e a etapa em si vazia.
    if (estado === 'endereco') return { ...preenchido(soEmp, false), endereco: ENDERECO_VAZIO };
    // Contrato completo, mas com 40 horas semanais num tempo parcial de até 30 horas: o erro aparece ao abrir
    if (estado === 'horas-parcial') return { ...preenchido(soEmp, false), horasSemanais: '40', tempoParcial: '2' };
    if (estado === 'adm-transferencia') return { ...preenchido(soEmp, false), tipoAdm: '2' };
    if (estado === 'adm-consorcio') return { ...preenchido(soEmp, false), tipoAdm: '3' };
    if (estado === 'adm-cpf') return { ...preenchido(soEmp, false), tipoAdm: '6' };
    if (estado === 'unidade-variavel') return { ...preenchido(soEmp, false), unidadePag: '7' };
    if (estado === 'contrato') { const v = vazio(); return { ...preenchido(soEmp, false), admissao: v.admissao, matricula: v.matricula, mesBase: v.mesBase, cnpjSindicato: v.cnpjSindicato, cargo: v.cargo, cbo: v.cbo, unidadePag: v.unidadePag, salario: v.salario, inscricao: v.inscricao, horasSemanais: v.horasSemanais, tipoJornada: v.tipoJornada, tempoParcial: v.tempoParcial, descJornada: v.descJornada, noturno: v.noturno }; }
    return vazio();
  });
  const [etapa, setEtapa] = useState(estado === 'erro-salvar' || estado === 'dependentes' ? 3 : ['contrato', 'horas-parcial', 'adm-transferencia', 'adm-consorcio', 'adm-cpf', 'unidade-variavel'].includes(estado) ? 2 : estado === 'endereco' ? 1 : 0);
  const [erros, setErros] = useState<Erros>({});
  const [errosEtapa, setErrosEtapa] = useState<number[]>([]);
  const [salvando, setSalvando] = useState(false);
  const [falhou, setFalhou] = useState(estado === 'erro-salvar');
  const esocial = useEsocial();
  const [vincular, setVincular] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => { setD((x) => ({ ...x, [k]: v })); setErros((e) => ({ ...e, [k]: '' })); };

  useEffect(() => { if (primeira.current) { primeira.current = false; return; } titulo.current?.focus(); }, [etapa]);

  const validar = (n: number): Erros => {
    const e: Erros = {};
    if (n === 0) {
      if (ambos && !vinculo) e.vinculo = 'Escolha para qual cadastro é este colaborador.';
      if (d.nome.trim().split(/\s+/).length < 2) e.nome = 'Informe o nome completo.';
      if (!isValidCpf(d.cpf)) e.cpf = 'Informe um CPF válido.';
      if (!dataCompleta(d.nasc)) e.nasc = 'Informe a data de nascimento.';
      if (!d.sexo) e.sexo = 'Escolha o sexo.';
      if (!d.raca) e.raca = 'Escolha a etnia e raça.';
      if (!d.instrucao) e.instrucao = 'Escolha o grau de instrução.';
      if (!d.paisNasc) e.paisNasc = 'Escolha o país de nascimento.';
      if (!d.paisNac) e.paisNac = 'Escolha o país de nacionalidade.';
      if (d.paisNasc && d.paisNasc !== '105' && !dataCompleta(d.dtChegada)) e.dtChegada = 'Informe a data de chegada ao Brasil.';
      if (d.pcd === 'sim' && d.deficiencias.length === 0) e.deficiencias = 'Marque pelo menos uma opção.';
    }
    if (n === 1) {
      if (d.residencia === 'brasil') {
        const a = d.endereco;
        if (onlyDigits(a.cep).length !== 8) e.cep = 'Informe o CEP.';
        if (!a.street.trim()) e.street = 'Informe o logradouro.';
        if (!a.number.trim()) e.number = 'Informe o número ou “S/N”.';
        if (!a.city.trim()) e.city = 'Informe o município.';
        if (!a.state.trim()) e.state = 'Informe a UF.';
      } else {
        if (!d.paisRes) e.paisRes = 'Escolha o país.';
        if (!d.endExterior.trim()) e.endExterior = 'Informe o endereço.';
        if (!d.cidadeExterior.trim()) e.cidadeExterior = 'Informe a cidade.';
      }
    }
    if (n === 2) {
      if (!dataCompleta(d.admissao)) e.admissao = 'Informe a data de admissão.';
      if (!d.matricula.trim()) e.matricula = 'Informe a matrícula.';
      if (!d.mesBase) e.mesBase = 'Escolha o mês de data base.';
      if (!isValidCnpj(d.cnpjSindicato)) e.cnpjSindicato = 'Informe um CNPJ válido do sindicato.';
      if (!d.cargo.trim()) e.cargo = 'Informe o nome do cargo.';
      if (!d.cbo) e.cbo = 'Escolha a ocupação (CBO).';
      if (d.tipoAdm === '2' || d.tipoAdm === '3') {
        if (!isValidCnpj(d.empAnterior)) e.empAnterior = 'Informe um CNPJ válido do empregador anterior.';
        if (!dataCompleta(d.dtTransf)) e.dtTransf = 'Informe a data da transferência.';
      }
      if (d.tipoAdm === '6') {
        if (!isValidCpf(d.cpfAntigo)) e.cpfAntigo = 'Informe um CPF válido.';
        if (!d.matrAnterior.trim()) e.matrAnterior = 'Informe a matrícula anterior.';
        if (!dataCompleta(d.dtAltCpf)) e.dtAltCpf = 'Informe a data da alteração do CPF.';
      }
      if (!d.unidadePag) e.unidadePag = 'Escolha a unidade de pagamento.';
      if (d.unidadePag === '7' && !d.descSalVar.trim()) e.descSalVar = 'Descreva como é calculado o salário variável.';
      if (!d.salario || Number(onlyDigits(d.salario)) === 0) e.salario = 'Informe o salário base.';
      if (soEmp && onlyDigits(d.inscricao).length !== 14) e.inscricao = 'Informe o número do CAEPF, com 14 números.';
      const horas = Number(d.horasSemanais.replace(',', '.'));
      if (!(horas > 0)) e.horasSemanais = 'Informe as horas por semana.';
      else if (horas > 44) e.horasSemanais = 'O máximo é 44 horas por semana.';
      else if (LIMITE_TEMPO_PARCIAL[d.tempoParcial] && horas > LIMITE_TEMPO_PARCIAL[d.tempoParcial]) e.horasSemanais = `Com esse tempo parcial, o máximo é ${LIMITE_TEMPO_PARCIAL[d.tempoParcial]} horas por semana.`;
      if (!d.tipoJornada) e.tipoJornada = 'Escolha o tipo da jornada.';
      if (!d.tempoParcial) e.tempoParcial = 'Escolha uma opção de tempo parcial.';
      if (!d.descJornada.trim()) e.descJornada = 'Descreva a jornada da semana.';
      if (!d.noturno) e.noturno = 'Informe se há horário noturno.';
    }
    if (n === 3) {
      if (!d.temDep) e.temDep = 'Escolha se o colaborador tem dependentes.';
      if (d.temDep === 'sim' && d.deps.length === 0) e.deps = 'Adicione pelo menos um dependente ou marque “Não”.';
    }
    return e;
  };
  useEffect(() => {
    if (estado === 'erros') { const e = validar(0); setErros(e); setErrosEtapa([0]); }
    if (estado === 'horas-parcial') { const e = validar(2); setErros(e); setErrosEtapa([2]); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const continuar = () => {
    const e = validar(etapa);
    setErros(e);
    if (Object.keys(e).length) { setErrosEtapa((x) => Array.from(new Set([...x, etapa]))); return; }
    setErrosEtapa((x) => x.filter((i) => i !== etapa));
    setEtapa(etapa + 1);
  };
  const voltar = () => { setErros({}); setFalhou(false); setEtapa(etapa - 1); };

  const salvar = (ev: FormEvent) => {
    ev.preventDefault();
    if (etapa < 3) { continuar(); return; }
    const e = validar(3);
    setErros(e);
    setFalhou(false);
    if (Object.keys(e).length) { setErrosEtapa([3]); return; }
    setSalvando(true);
    window.setTimeout(() => {
      setSalvando(false);
      if (estado === 'erro-salvar') { setFalhou(true); return; }
      if (vinculo) registrarCadastro(vinculo);
      show({ type: 'success', message: 'Colaborador cadastrado.' });
      // Sem o vínculo com o eSocial o registro não é enviado: pede agora, e "fazer depois" deixa a tag de pendente na lista
      if (vinculo && esocial.estado(vinculo) === 'pendente') { setVincular(true); return; }
      ctx.ir('colaboradores');
    }, 900);
  };

  const nErros = Object.values(erros).filter(Boolean).length;
  const erroEndereco = { cep: erros.cep, street: erros.street, number: erros.number, city: erros.city, state: erros.state };

  return (
    <>
      {vinculo && <VincularEsocial ctx={ctx} vinculo={vinculo} open={vincular} onClose={() => { setVincular(false); ctx.ir('colaboradores'); }} />}
      <PageHeader
        titulo="Novo colaborador"
        apoio={vinculo === 'mei' ? 'O MEI pode ter 1 colaborador. Dados usados na folha e no eSocial' : 'Dados usados na folha de pagamento e no eSocial'}
      />
      <div className={styles.coluna}>
        <Stepper steps={ETAPAS} current={etapa} errors={errosEtapa} onStepClick={(i) => { setErros({}); setEtapa(i); }} />

        <form onSubmit={salvar} noValidate>
          <Stack gap="lg">
            {nErros > 0 && <Feedback type="error" title="Revise esta etapa" message={nErros === 1 ? 'Há 1 campo para corrigir.' : `Há ${nErros} campos para corrigir.`} />}
            {falhou && <Feedback type="error" title="Não conseguimos salvar" message="Seus dados continuam na tela. Tente salvar de novo em instantes." />}

            {etapa === 0 && (
              <Stack gap="md">
                {ambos && (
                  <RadioButton
                    name="vinculo" label="Este colaborador é de qual cadastro?" value={vinculo} error={erros.vinculo}
                    options={[
                      {
                        label: 'MEI', value: 'mei', disabled: meiBloqueado,
                        description: meiBloqueado ? 'O MEI só pode ter 1 colaborador e você já tem um cadastrado' : 'Contratado pelo CNPJ do seu MEI',
                      },
                      { label: 'Empregador doméstico', value: 'domestico', description: 'Contratado por você, pessoa física (CPF)' },
                    ]}
                    onChange={(v) => { setVinculo(v as Vinculo); setErros((x) => ({ ...x, vinculo: '' })); setErros((x) => ({ ...x, inscricao: '' })); }}
                  />
                )}
                <h2 className={vendas.secaoEtapa} ref={titulo} tabIndex={-1}>Dados pessoais</h2>
                <Input label="Nome completo" autoComplete="off" value={d.nome} error={erros.nome} onChange={(e) => set('nome', e.target.value)} />
                <Input label="Nome social" optional value={d.nomeSocial} onChange={(e) => set('nomeSocial', e.target.value)} helperText="Para pessoa travesti ou transexual que usa um nome social. Preencha só se o colaborador pedir" />
                <div className={styles.linha}>
                  <Input label="CPF" mask="cpf" inputMode="numeric" value={d.cpf} error={erros.cpf} onChange={(e) => set('cpf', e.target.value)} />
                  <DatePicker label="Data de nascimento" value={d.nasc} max={HOJE} error={erros.nasc} onChange={(v) => set('nasc', v)} />
                </div>
                <div className={styles.linha}>
                  <Dropdown label="País de nascimento" searchable options={PAISES} value={d.paisNasc} error={erros.paisNasc} onChange={(v) => set('paisNasc', v)} />
                  <Dropdown label="País de nacionalidade" searchable options={PAISES} value={d.paisNac} error={erros.paisNac} onChange={(v) => set('paisNac', v)} />
                </div>
                {d.paisNasc && d.paisNasc !== '105' && (
                  <DatePicker label="Data de chegada ao Brasil" value={d.dtChegada} max={HOJE} error={erros.dtChegada} onChange={(v) => set('dtChegada', v)} />
                )}
                <div className={styles.linha}>
                  <Dropdown label="Sexo" placeholder="Escolha" options={SEXO} value={d.sexo} error={erros.sexo} onChange={(v) => set('sexo', v)} />
                  <Dropdown label="Estado civil" optional placeholder="Escolha" options={ESTADO_CIVIL} value={d.estadoCivil} onChange={(v) => set('estadoCivil', v)} />
                </div>
                <Dropdown label="Etnia e raça" placeholder="Escolha" options={RACA_COR} value={d.raca} error={erros.raca} onChange={(v) => set('raca', v)} />
                <RadioButton
                  name="pcd" label="É pessoa com deficiência ou reabilitada?" orientation="horizontal" options={simNao} value={d.pcd}
                  onChange={(v) => setD((x) => ({ ...x, pcd: v, deficiencias: v === 'sim' ? x.deficiencias : [] }))}
                />
                {d.pcd === 'sim' && (
                  <>
                    <fieldset className={styles.grupo} aria-describedby={erros.deficiencias ? 'erro-pcd' : undefined}>
                      <legend className={styles.legenda}>Marque o que se aplica</legend>
                      {DEFICIENCIAS.map((x) => (
                        <Checkbox
                          key={x.id} label={x.label} checked={d.deficiencias.includes(x.id)}
                          onChange={(e) => set('deficiencias', e.target.checked ? [...d.deficiencias, x.id] : d.deficiencias.filter((y) => y !== x.id))}
                        />
                      ))}
                      {erros.deficiencias && <p id="erro-pcd" className={styles.erroGrupo}>{erros.deficiencias}</p>}
                    </fieldset>
                    <Textarea label="Observação" optional rows={3} value={d.obsPcd} onChange={(e) => set('obsPcd', e.target.value)} />
                  </>
                )}
                <Dropdown label="Grau de instrução" placeholder="Escolha o grau de instrução" options={GRAU_INSTRUCAO} value={d.instrucao} error={erros.instrucao} onChange={(v) => set('instrucao', v)} />
                <Input label="Celular" optional mask="phone" autoComplete="off" value={d.celular} onChange={(e) => set('celular', e.target.value)} />
              </Stack>
            )}

            {etapa === 1 && (
              <Stack gap="md">
                <h2 className={vendas.secaoEtapa} ref={titulo} tabIndex={-1}>Onde o colaborador mora</h2>
                <RadioButton
                  name="residencia" label="Local de residência" orientation="horizontal" value={d.residencia}
                  options={[{ label: 'Brasil', value: 'brasil' }, { label: 'Exterior', value: 'exterior' }]}
                  onChange={(v) => { set('residencia', v as Dados['residencia']); setErros({}); }}
                />
                {d.residencia === 'brasil' ? (
                  <AddressFields value={d.endereco} errors={erroEndereco} onChange={(a) => { setD((x) => ({ ...x, endereco: a })); setErros({}); }} />
                ) : (
                  <>
                    <Dropdown label="País" searchable placeholder="Escolha o país" options={PAISES.filter((p) => p.value !== '105')} value={d.paisRes} error={erros.paisRes} onChange={(v) => set('paisRes', v)} />
                    <Input label="Endereço" value={d.endExterior} error={erros.endExterior} onChange={(e) => set('endExterior', e.target.value)} helperText="Rua, número e complemento" />
                    <div className={styles.linha}>
                      <Input label="Cidade" value={d.cidadeExterior} error={erros.cidadeExterior} onChange={(e) => set('cidadeExterior', e.target.value)} />
                      <Input label="Código postal" optional value={d.postalExterior} onChange={(e) => set('postalExterior', e.target.value)} />
                    </div>
                  </>
                )}
              </Stack>
            )}

            {etapa === 2 && (
              <Stack gap="xl">
                <h2 className={vendas.secaoEtapa} ref={titulo} tabIndex={-1}>Contrato de trabalho</h2>

                <Stack gap="md">
                  <h3 className={styles.subsecao}>Regime trabalhista</h3>
                  <div className={styles.linha}>
                    <DatePicker label="Data de admissão" value={d.admissao} error={erros.admissao} onChange={(v) => set('admissao', v)} />
                    <Input label="Matrícula" autoComplete="off" value={d.matricula} error={erros.matricula} onChange={(e) => set('matricula', e.target.value)} helperText="Número que identifica o colaborador na empresa" />
                  </div>
                  <Dropdown label="Tipo de admissão" options={TIPO_ADMISSAO} value={d.tipoAdm} valueDescription={false} onChange={(v) => set('tipoAdm', v)} />
                  {(d.tipoAdm === '2' || d.tipoAdm === '3') && (
                    <Stack gap="md">
                      <Input label="CNPJ do empregador anterior" mask="cnpj" inputMode="numeric" value={d.empAnterior} error={erros.empAnterior} onChange={(e) => set('empAnterior', e.target.value)} />
                      <div className={styles.linha}>
                        <DatePicker label="Data da transferência" value={d.dtTransf} error={erros.dtTransf} onChange={(v) => set('dtTransf', v)} />
                        <Input label="Matrícula anterior" optional autoComplete="off" value={d.matrAnterior} onChange={(e) => set('matrAnterior', e.target.value)} />
                      </div>
                    </Stack>
                  )}
                  {d.tipoAdm === '6' && (
                    <Stack gap="md">
                      <div className={styles.linha}>
                        <Input label="CPF antigo" mask="cpf" inputMode="numeric" value={d.cpfAntigo} error={erros.cpfAntigo} onChange={(e) => set('cpfAntigo', e.target.value)} />
                        <Input label="Matrícula anterior" autoComplete="off" value={d.matrAnterior} error={erros.matrAnterior} onChange={(e) => set('matrAnterior', e.target.value)} />
                      </div>
                      <DatePicker label="Data da alteração do CPF" value={d.dtAltCpf} error={erros.dtAltCpf} onChange={(v) => set('dtAltCpf', v)} />
                    </Stack>
                  )}
                  <div className={styles.linha}>
                    <Dropdown label="Natureza da atividade" options={NATUREZA_ATIVIDADE} value={d.natureza} valueDescription={false} onChange={(v) => set('natureza', v)} />
                    <Dropdown label="Mês de data base" placeholder="Escolha o mês" helperText="Mês do reajuste anual da categoria, definido pelo sindicato ou pela convenção coletiva" options={MES_DATA_BASE} value={d.mesBase} error={erros.mesBase} onChange={(v) => set('mesBase', v)} />
                  </div>
                  <Input
                    label="CNPJ do sindicato representativo da categoria" helperText="Sindicato que representa a categoria do colaborador, como o dos trabalhadores domésticos da sua região" mask="cnpj" inputMode="numeric" value={d.cnpjSindicato} error={erros.cnpjSindicato}
                    onChange={(e) => set('cnpjSindicato', e.target.value)}
                  />
                </Stack>

                <Stack gap="md">
                  <h3 className={styles.subsecao}>Informações do cargo e da função</h3>
                  <Input label="Nome do cargo" placeholder={soEmp ? 'Ex.: empregada doméstica' : 'Ex.: cozinheira'} value={d.cargo} error={erros.cargo} onChange={(e) => set('cargo', e.target.value)} />
                  <Dropdown
                    label="CBO (Classificação Brasileira de Ocupações)" searchable searchPlaceholder="Buscar por nome ou código" emptyText="Nenhuma ocupação encontrada"
                    placeholder="Escolha a ocupação" options={CBOS} value={d.cbo} error={erros.cbo} onChange={(v) => set('cbo', v)}
                  />
                </Stack>

                <Stack gap="md">
                  <h3 className={styles.subsecao}>Remuneração e periodicidade de pagamento</h3>
                  <div className={styles.linha}>
                    <Dropdown label="Unidade de pagamento" placeholder="Escolha" helperText="Período a que o salário se refere. Para salário mensal, escolha Por mês" options={UNIDADE_PAGAMENTO} value={d.unidadePag} error={erros.unidadePag} valueDescription={false} onChange={(v) => set('unidadePag', v)} />
                    <Input label="Salário base" mask="currency" value={d.salario} error={erros.salario} onChange={(e) => set('salario', e.target.value)} />
                  </div>
                  {d.unidadePag === '7' && (
                    <Textarea label="Descrição do salário variável" rows={3} value={d.descSalVar} error={erros.descSalVar} helperText="Explique como é calculada a parte variável, como comissão ou prêmio por produção" onChange={(e) => set('descSalVar', e.target.value)} />
                  )}
                </Stack>

                <Stack gap="md">
                  <h3 className={styles.subsecao}>Local de trabalho</h3>
                  {soEmp ? (
                    <Input
                      label="Número de inscrição (CAEPF)" inputMode="numeric" placeholder="000.000.000/000-00" value={d.inscricao} error={erros.inscricao}
                      helperText="Número do seu CAEPF, o cadastro de pessoa física que você usa como empregador"
                      onChange={(e) => set('inscricao', mascaraCaepf(e.target.value))}
                    />
                  ) : (
                    <Input label="Número de inscrição (CNPJ)" readOnly value={CNPJ_DO_MEI} helperText="É o CNPJ do seu MEI, vem do cadastro da empresa" />
                  )}
                </Stack>

                <Stack gap="md">
                  <h3 className={styles.subsecao}>Horário contratual</h3>
                  <Input
                    label="Quantidade de horas semanais" inputMode="decimal" placeholder="Ex.: 44" value={d.horasSemanais} error={erros.horasSemanais}
                    helperText="Pode usar vírgula, como 42,5"
                    onChange={(e) => set('horasSemanais', e.target.value.replace(/[^\d,]/g, '').slice(0, 5))}
                  />
                  <Dropdown
                    label="Tipo da jornada" placeholder="Escolha o tipo da jornada" options={TIPO_JORNADA} value={d.tipoJornada} error={erros.tipoJornada}
                    valueDescription={false} helperText="Como os dias de trabalho e de folga se organizam" onChange={(v) => set('tipoJornada', v)}
                  />
                  <Dropdown
                    label="Tempo parcial" placeholder="Escolha uma opção" options={TEMPO_PARCIAL} value={d.tempoParcial} error={erros.tempoParcial}
                    valueDescription={false} helperText="Se o contrato tem limite de horas por semana" onChange={(v) => set('tempoParcial', v)}
                  />
                  <Textarea
                    label="Descrição da jornada semanal contratual" rows={3} value={d.descJornada} error={erros.descJornada}
                    helperText="Escreva os dias e horários, como: segunda a sexta, das 8h às 17h" onChange={(e) => set('descJornada', e.target.value)}
                  />
                  <div>
                    <RadioButton name="noturno" label="A jornada semanal tem horário noturno?" orientation="horizontal" options={simNao} value={d.noturno} error={erros.noturno} onChange={(v) => set('noturno', v)} />
                    <p className={styles.ajudaCampo}>Considera o trabalho entre 22h e 5h, com adicional mínimo de 20% e hora noturna reduzida (52min30s)</p>
                  </div>
                </Stack>
              </Stack>
            )}

            {etapa === 3 && (
              <Stack gap="md">
                <h2 className={vendas.secaoEtapa} ref={titulo} tabIndex={-1}>Dependentes</h2>
                <RadioButton
                  name="tem-dep" label="O colaborador tem dependentes?" orientation="horizontal" options={simNao} value={d.temDep} error={erros.temDep}
                  onChange={(v) => { set('temDep', v); setErros((e) => ({ ...e, deps: '' })); }}
                />
                {d.temDep === 'sim' && <ListaDependentes deps={d.deps} erro={erros.deps} onChange={(l) => { set('deps', l); setErros((e) => ({ ...e, deps: '' })); }} />}
              </Stack>
            )}

            <div className={`${styles.acoes} ${vendas.acoesEtapas}`}>
              {etapa === 0
                ? <Button type="button" variant="ghost" onClick={() => ctx.ir('colaboradores')}>Cancelar</Button>
                : <Button type="button" variant="ghost" onClick={voltar}>Voltar</Button>}
              {etapa < 3
                ? <Button type="button" onClick={continuar}>Continuar</Button>
                : <Button type="submit" loading={salvando} loadingLabel="Salvando">Salvar colaborador</Button>}
            </div>
          </Stack>
        </form>
      </div>
    </>
  );
}
