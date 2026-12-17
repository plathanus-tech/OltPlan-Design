/**
 * Cadastro e contratação (OltPlan), em quatro etapas curtas, no mesmo formato do app:
 *   1. Perfil (MEI, empregador doméstico ou os dois) → 2. Seus dados (só o necessário para identificar)
 *   → 3. Plano (mensal/anual) → 4. Contratar (resumo, senha e cartão) → código do e-mail → pronto.
 * Os dados complementares (nascimento, endereços, empresa) ficam para DEPOIS da compra: ver `Complementar`.
 * Planos, valores, cobrança e código do e-mail são fictícios (ver notas para o time de desenvolvimento no navegador de protótipo).
 * O acesso ao sistema é pelo e-mail; o CPF é só cadastral.
 */
import { FormEvent, useEffect, useState } from 'react';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import {
  Accordion, Badge, Button, Card, Checkbox, ChoiceCardGroup, Feedback, Input, PasswordStrength, Stack, Stepper, Toggle,
  isValidCnpj, isValidCpf, onlyDigits,
} from '../../index';
import { Perfil, brl } from './mock';
import { CodeScreen, CodeState, criteriosFaltando } from '../telas/acesso/AcessoTelas';
import { PLANOS, forcaSenha, regrasSenha } from './cadastroUtil';
import { Logo } from './Logo';
import acesso from './Acesso.module.css';
import styles from './Cadastro.module.css';

type Escolha = Perfil | 'ambos';
type Erros = Record<string, string>;

export interface CadastroProps {
  /** Abre numa etapa específica (para revisar a tela). */
  etapaInicial?: number;
  escolhaInicial?: Escolha;
  onConcluir?: (perfis: Perfil[]) => void;
  /** “Já tenho conta”: volta ao login. */
  onVoltarLogin?: () => void;
  /** Abre direto na tela do código de verificação do e-mail (e-mail já informado). */
  verificandoInicial?: boolean;
  /** Estado da tela do código (incorreto, expirado…), para revisão. */
  estadoCodigo?: CodeState;
  /** Mostra a etapa já com os erros de validação (para revisar a tela de erro). */
  mostrarErros?: boolean;
  /** Abre a etapa do plano já com a cobrança anual. */
  anualInicial?: boolean;
  /** Abre os dados com CPF e CNPJ de dígitos inválidos (para revisar o erro de validação). */
  documentosInvalidos?: boolean;
}

/** Dias de teste antes da primeira cobrança (regra do negócio: nada é cobrado antes e dá para cancelar nesse prazo). */
const DIAS_DE_TESTE = 3;

const emailOk = (v: string) => /^\S+@\S+\.\S+$/.test(v);

export function Cadastro({
  etapaInicial = 0, escolhaInicial, onConcluir, onVoltarLogin, mostrarErros = false, verificandoInicial = false, estadoCodigo, anualInicial = false, documentosInvalidos = false,
}: CadastroProps) {
  const [etapa, setEtapa] = useState(etapaInicial);
  const [erros, setErros] = useState<Erros>({});
  const [verSenha, setVerSenha] = useState(false);
  const [escolha, setEscolha] = useState<Escolha | ''>(escolhaInicial ?? '');
  const [f, setF] = useState({
    nome: etapaInicial >= 2 || documentosInvalidos ? 'Marina Duarte' : '', cpf: documentosInvalidos ? '111.111.111-11' : '',
    celular: documentosInvalidos ? '(11) 91234-5678' : '', cnpj: documentosInvalidos ? '11.111.111/1111-11' : '',
    email: verificandoInicial || etapaInicial >= 2 || documentosInvalidos ? 'marina.duarte@exemplo.com' : '',
    plano: etapaInicial >= 3 || verificandoInicial ? 'plano-2' : '', anual: anualInicial,
    senha: '', confirma: '', aceite: false, cartao: '', validade: '', cvv: '', titular: '',
  });
  const [verificando, setVerificando] = useState(verificandoInicial);
  const [concluido, setConcluido] = useState(false);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((s) => ({ ...s, [k]: v }));

  // Ao trocar de etapa, o foco vai para o título da nova etapa.
  useEffect(() => {
    if (etapa === etapaInicial) return;
    const h = document.querySelector('h1');
    h?.setAttribute('tabindex', '-1');
    h?.focus();
  }, [etapa]); // eslint-disable-line react-hooks/exhaustive-deps

  const temEmp = escolha === 'empregador' || escolha === 'ambos';
  const temMei = escolha === 'mei' || escolha === 'ambos';
  const passos = [{ id: 'perfil', label: 'Perfil' }, { id: 'dados', label: 'Seus dados' }, { id: 'plano', label: 'Plano' }, { id: 'conta', label: 'Contratar' }];
  const chave = passos[etapa]?.id;
  const perfis = (): Perfil[] => [...(temEmp ? ['empregador' as const] : []), ...(temMei ? ['mei' as const] : [])];
  const regras = regrasSenha(f.senha);
  const forca = forcaSenha(f.senha);
  const plano = PLANOS.find((p) => p.id === f.plano);
  /** Período de teste: nada é cobrado agora; a 1ª cobrança é no 3º dia (a pessoa pode cancelar antes, sem pagar). */
  const primeiraCobranca = (() => { const d = new Date(); d.setDate(d.getDate() + DIAS_DE_TESTE); return d.toLocaleDateString('pt-BR'); })();
  const rotuloPerfil = escolha === 'ambos' ? 'MEI e empregador doméstico' : escolha === 'mei' ? 'MEI' : escolha === 'empregador' ? 'Empregador doméstico' : '';

  const validar = (): Erros => {
    const e: Erros = {};
    if (chave === 'perfil' && !escolha) e.escolha = 'Selecione ao menos um perfil para continuar';
    if (chave === 'dados') {
      if (f.nome.trim().split(/\s+/).length < 2) e.nome = 'Informe o nome completo.';
      if (!isValidCpf(f.cpf)) e.cpf = 'Informe um CPF válido.';
      if (!emailOk(f.email)) e.email = 'Informe um e-mail válido.';
      if (onlyDigits(f.celular).length < 10) e.celular = 'Informe o celular com DDD.';
      if (temMei && !isValidCnpj(f.cnpj)) e.cnpj = 'Informe um CNPJ válido.';
    }
    if (chave === 'plano' && !f.plano) e.plano = 'Escolha um plano para continuar.';
    if (chave === 'conta') {
      if (!(regras.tamanho && regras.maiuscula && regras.minuscula && regras.numero)) e.senha = criteriosFaltando(f.senha) || 'Informe uma senha.';
      if (!f.confirma) e.confirma = 'Repita a senha.';
      else if (f.confirma !== f.senha) e.confirma = 'As senhas não são iguais.';
      if (!f.titular.trim()) e.titular = 'Informe o nome como está no cartão.';
      if (onlyDigits(f.cartao).length < 13) e.cartao = 'Informe o número do cartão.';
      if (f.validade.length < 5) e.validade = 'Informe a validade (MM/AA).';
      if (f.cvv.length < 3) e.cvv = 'Informe o código de segurança.';
      if (!f.aceite) e.aceite = 'Para continuar, aceite os termos e a política de privacidade.';
    }
    return e;
  };

  // Variante de revisão: abre a etapa já validada (campos vazios, erros à mostra).
  useEffect(() => { if (mostrarErros) setErros(validar()); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const avancar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length) return;
    if (chave === 'dados') setVerificando(true); // confirma o e-mail logo depois de informá-lo: errou, volta para a tela anterior
    else if (etapa === passos.length - 1) setConcluido(true);
    else setEtapa(etapa + 1);
  };

  if (verificando) {
    return (
      <CodeScreen
        contexto="cadastro" email={f.email} state={estadoCodigo}
        onVerificado={() => { setVerificando(false); setEtapa(2); }}
        onVoltar={() => setVerificando(false)}
      />
    );
  }

  if (concluido) {
    return (
      <main className={`${acesso.fundo} ${styles.pagina}`}>
        <div className={styles.coluna}>
          <Logo fundo="escuro" />
          <Card title="Tudo certo!" padding="lg">
            <Stack gap="md">
              <Feedback type="success" message={`Seu período de teste começou. Você já pode usar o OltPlan e não pagou nada. A primeira cobrança é em ${primeiraCobranca}; até lá, você pode cancelar sem pagar. Falta só completar seu cadastro, sem pressa.`} />
              <Button onClick={() => onConcluir?.(perfis())}>Entrar no OltPlan</Button>
            </Stack>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className={`${acesso.fundo} ${styles.pagina}`}>
      <form className={styles.coluna} onSubmit={avancar} noValidate>
        <Logo fundo="escuro" />
        <Card padding="lg">
          <Stack gap="lg">
            <Stepper steps={passos} current={etapa} onStepClick={(i) => { setErros({}); setEtapa(i); }} />

            {chave === 'perfil' && (
              <Stack gap="lg">
                <div>
                  <h1 className={styles.titulo}>Selecione seu perfil de cadastro</h1>
                  <p className={styles.apoio}>Escolha os perfis que deseja utilizar no sistema</p>
                </div>
                <ChoiceCardGroup
                  name="perfil" label="Perfis de cadastro" multiple error={erros.escolha}
                  values={escolha === 'ambos' ? ['mei', 'empregador'] : escolha ? [escolha] : []}
                  onChangeValues={(v) => {
                    setEscolha(v.length === 2 ? 'ambos' : v.length === 1 ? (v[0] as Perfil) : '');
                    setErros((x) => ({ ...x, escolha: '' }));
                  }}
                  options={[
                    { value: 'mei', title: 'MEI', description: 'Microempreendedor individual' },
                    { value: 'empregador', title: 'Empregador', description: 'Tenho funcionário em casa' },
                  ]}
                />
              </Stack>
            )}

            {chave === 'dados' && (
              <Stack gap="md">
                <div>
                  <h1 className={styles.titulo}>Seus dados</h1>
                  <p className={styles.apoio}>
                    Só o necessário para identificar você. O resto você completa depois de contratar.
                  </p>
                </div>
                <Input label="Nome completo" autoComplete="name" value={f.nome} error={erros.nome} onChange={(e) => set('nome', e.target.value)} />
                <Input label="CPF" mask="cpf" inputMode="numeric" autoComplete="off" value={f.cpf} error={erros.cpf} onChange={(e) => set('cpf', e.target.value)} />
                <Input
                  label="E-mail" type="email" autoComplete="email" value={f.email} error={erros.email}
                  helperText="É com ele que você entra no OltPlan."
                  onChange={(e) => set('email', e.target.value)}
                />
                <Input
                  label="Celular" mask="phone" type="tel" autoComplete="tel" value={f.celular} error={erros.celular}
                  onChange={(e) => set('celular', e.target.value)}
                />
                {temMei && (
                  <Input
                    label="CNPJ do MEI" mask="cnpj" inputMode="numeric" autoComplete="off" value={f.cnpj} error={erros.cnpj}
                    onChange={(e) => set('cnpj', e.target.value)}
                  />
                )}
              </Stack>
            )}

            {chave === 'plano' && (
              <Stack gap="lg">
                <div>
                  <h1 className={styles.titulo}>Escolha seu plano</h1>
                  <p className={styles.apoio}>Você pode trocar de plano depois</p>
                </div>
                <Toggle label="Pagar por ano e economizar" checked={f.anual} onChange={(e) => set('anual', e.target.checked)} />
                <ChoiceCardGroup
                  name="plano" selectedLabel={false} label="Planos" value={f.plano} error={erros.plano}
                  onChange={(v) => { set('plano', v); setErros((x) => ({ ...x, plano: '' })); }}
                  options={PLANOS.map((p) => ({
                    value: p.id, title: p.nome, description: p.resumo,
                    children: (
                      <>
                        <span className={styles.preco}>{brl(f.anual ? p.anual : p.mensal)} <span className={styles.precoPeriodo}>{f.anual ? '/ano' : '/mês'}</span></span>{f.anual && <span className={styles.economia}><Badge status="success">Economia de {brl(p.mensal * 12 - p.anual)} no ano</Badge></span>}
                      </>
                    ),
                    details: <Accordion items={[{ title: 'O que inclui', content: <ul className={styles.inclui}>{p.beneficios.map((b) => <li key={b}>{b}</li>)}</ul> }]} headingLevel={3} />,
                  }))}
                />
              </Stack>
            )}

            {chave === 'conta' && (
              <Stack gap="xl">
                <div>
                  <h1 className={styles.titulo}>Finalize sua assinatura</h1>
                  <p className={styles.apoio}>Confira o resumo, crie sua senha e informe o cartão</p>
                </div>
                <Card title="Resumo da contratação" headingLevel={2} className={styles.cardResumo}>
                  <dl className={`${styles.resumo} ${styles.resumoColado}`}>
                    <div><dt>Perfil</dt><dd>{rotuloPerfil}</dd></div>
                    <div><dt>Plano</dt><dd>{plano?.nome ?? '—'}</dd></div>
                    <div><dt>Cobrança</dt><dd>{f.anual ? 'Anual' : 'Mensal'}</dd></div>
                    <div><dt>Valor</dt><dd>{plano ? brl(f.anual ? plano.anual : plano.mensal) : '—'}{plano && <> <span className={styles.resumoPeriodo}>{f.anual ? '/ano' : '/mês'}</span></>}</dd></div>
                    <div><dt>Cobrado hoje</dt><dd>{brl(0)}</dd></div>
                    <div><dt>Primeira cobrança</dt><dd className={styles.semQuebra}>{primeiraCobranca}</dd></div>
                  </dl>
                </Card>

                <Stack gap="md">
                  <h2 className={styles.secao}>Crie sua senha</h2>
                  <Input
                    label="Senha" type={verSenha ? 'text' : 'password'} autoComplete="new-password"
                    helperText="Use 8 ou mais caracteres, com letra maiúscula, minúscula e número."
                    value={f.senha} error={erros.senha}
                    onChange={(e) => set('senha', e.target.value)}
                    iconRight={verSenha ? <EyeSlash size={20} /> : <Eye size={20} />}
                    onIconRightClick={() => setVerSenha((v) => !v)} iconRightLabel={verSenha ? 'Ocultar senha' : 'Mostrar senha'} iconRightPressed={verSenha}
                  />
                  <PasswordStrength level={forca} />
                  <Input
                    label="Confirmar senha" type={verSenha ? 'text' : 'password'} autoComplete="new-password"
                    value={f.confirma} error={erros.confirma} onChange={(e) => set('confirma', e.target.value)}
                  />
                </Stack>

                <Stack gap="md">
                  <div>
                    <h2 className={styles.secao}>Pagamento no cartão de crédito</h2>
                    <p className={styles.apoio}>Sua primeira cobrança será em {primeiraCobranca}. Até lá, você pode cancelar sem pagar nada</p>
                  </div>
                  <Input label="Nome no cartão" autoComplete="cc-name" value={f.titular} error={erros.titular} onChange={(e) => set('titular', e.target.value)} />
                  <Input label="Número do cartão" inputMode="numeric" autoComplete="cc-number" value={f.cartao} error={erros.cartao} onChange={(e) => set('cartao', e.target.value)} />
                  <div className={styles.linha}>
                    <Input label="Validade" placeholder="MM/AA" autoComplete="cc-exp" value={f.validade} error={erros.validade} onChange={(e) => set('validade', e.target.value)} />
                    <Input label="Código de segurança" inputMode="numeric" autoComplete="cc-csc" value={f.cvv} error={erros.cvv} onChange={(e) => set('cvv', e.target.value)} />
                  </div>
                </Stack>

                <Checkbox
                  checked={f.aceite} error={erros.aceite} onChange={(e) => set('aceite', e.target.checked)}
                  label={<>Li e aceito os <a href="#termos">termos de uso</a> e a <a href="#privacidade">política de privacidade</a>.</>}
                />
              </Stack>
            )}

            <div className={`${styles.acoes} ${etapa === 0 ? styles.acoesCheia : ""}`}>
              {etapa > 0 ? <Button type="button" variant="ghost" onClick={() => { setErros({}); setEtapa(etapa - 1); }}>Voltar</Button> : <span />}
              <Button type="submit">{etapa === passos.length - 1 ? 'Começar período de teste' : 'Continuar'}</Button>
            </div>
            {etapa === 0 && (
              <p className={acesso.criar}>
                <span>Já tem conta?</span>
                <Button type="button" variant="ghost" size="sm" className={acesso.criarLink} onClick={onVoltarLogin}>Entrar</Button>
              </p>
            )}
          </Stack>
        </Card>
      </form>
    </main>
  );
}
