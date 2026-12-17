/**
 * Minha conta (RF1301, RF1304, RF1305): ver e editar perfil, ir para senha e assinatura, excluir conta (o Sair fica no menu lateral e no fim de Mais).
 * Foto de perfil fica fora (a definir).
 */
import { FormEvent, useEffect, useRef, useState } from 'react';
import { Address, AddressFields, Button, Checkbox, Dropdown, EMPTY_ADDRESS, Feedback, Input, isValidCpf, Skeleton, SkeletonGroup, Stack, useToast } from '../../../../index';
import { PageHeader } from '../../Shell';
import { APOIO_LOCAL_TRABALHO } from '../../cadastroUtil';
import type { RotaCtx } from '../tipos';
import { ExcluirConta, FaseExcluir } from './ExcluirConta';
import { AlterarPerfis } from './AlterarPerfis';
import { InfoPopover } from '../InfoPopover';
import { DESCRICAO_PERFIL, ROTULO_PERFIL, type EscolhaPerfis } from '../perfisConta';
import { PERFIL } from './mock';
import { ESTADO_CIVIL } from '../gestao/esocial';
import styles from './Conta.module.css';

export type EstadoPerfil = 'padrao' | 'carregando' | 'erros' | 'salvo' | 'erroSalvar' | 'excluir' | 'excluindo' | 'excluirErro' | 'excluida' | 'perfis' | 'perfis-remover';

/** Subtítulo de Dados pessoais: acompanha os perfis ativos da conta. */
const APOIO_DADOS: Record<'mei' | 'empregador' | 'ambos', string> = {
  mei: 'Dados pessoais do titular e responsável legal pela empresa',
  empregador: 'Dados pessoais do empregador responsável pelo cadastro',
  ambos: 'Informações pessoais utilizadas no seu cadastro e nas responsabilidades vinculadas à sua conta',
};

const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function Perfil({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoPerfil }) {
  const { show } = useToast();
  const [nome, setNome] = useState(estado === 'erros' ? '' : PERFIL.nome);
  const [email, setEmail] = useState(estado === 'erros' ? 'marina@exemplo' : PERFIL.email);
  const [cpf, setCpf] = useState(PERFIL.cpf);
  const [profissao, setProfissao] = useState('');
  const [estadoCivil, setEstadoCivil] = useState('');
  const [end, setEnd] = useState<Address>(PERFIL.endereco);
  const comTrabalho = ctx.perfis.includes('empregador');
  const [trabalhoIgual, setTrabalhoIgual] = useState(false);
  const [trabalho, setTrabalho] = useState<Address>(EMPTY_ADDRESS);
  const [erros, setErros] = useState<Record<string, string>>(
    estado === 'erros' ? { nome: 'Informe seu nome completo.', email: 'Informe um e-mail válido, como nome@exemplo.com.' } : {},
  );
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso] = useState<'salvo' | 'erro' | null>(estado === 'salvo' ? 'salvo' : estado === 'erroSalvar' ? 'erro' : null);
  const [excluir, setExcluir] = useState(estado.startsWith('excluir') || estado === 'excluindo' || estado === 'excluida');
  const [alterarPerfis, setAlterarPerfis] = useState(estado.startsWith('perfis'));
  const escolhaDoEstado: EscolhaPerfis | undefined = estado === 'perfis-remover' ? 'mei' : estado === 'perfis' ? 'ambos' : undefined;
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const emailMudou = email.trim().toLowerCase() !== PERFIL.email;
  const faseExcluir: FaseExcluir = estado === 'excluindo' ? 'excluindo' : estado === 'excluirErro' ? 'erro' : estado === 'excluida' ? 'concluida' : 'form';

  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo="Minha conta" />
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando seus dados">
            <div className={styles.carregando}>
              <Skeleton variant="rect" height={256} radius="md" />
              <Skeleton variant="rect" height={192} radius="md" />
              <Skeleton variant="rect" height={96} radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (nome.trim().split(/\s+/).filter(Boolean).length < 2) e.nome = 'Informe seu nome completo.';
    if (!isValidCpf(cpf)) e.cpf = 'Informe um CPF válido.';
    if (!profissao.trim()) e.profissao = 'Informe sua profissão.';
    if (!estadoCivil) e.estadoCivil = 'Escolha o estado civil.';
    if (!emailValido(email)) e.email = 'Informe um e-mail válido, como nome@exemplo.com.';
    if (comTrabalho && !trabalhoIgual && (!trabalho.cep || !trabalho.number)) e.trabalho = 'Informe o CEP e o número do local de trabalho.';
    setErros(e); setAviso(null);
    if (Object.keys(e).length) return;
    setSalvando(true);
    timer.current = window.setTimeout(() => {
      setSalvando(false); setAviso('salvo');
      show({ type: 'success', message: 'Dados salvos.' });
    }, 900);
  };

  return (
    <>
      <PageHeader titulo="Minha conta" apoio="Veja e atualize seus dados" />
      <div className={styles.coluna}>
        {aviso === 'salvo' && <Feedback type="success" message="Dados salvos." dismissible onDismiss={() => setAviso(null)} />}
        {aviso === 'erro' && <Feedback type="error" title="Não foi possível salvar" message="Seus dados não foram alterados. Tente de novo em instantes." />}

        <form onSubmit={enviar} noValidate>
          <div className={styles.telaSecoes}>
            <section className={styles.grupo}>
              <div className={styles.tituloInfo}>
                <h2 className={styles.secao}>Dados pessoais</h2>
                <InfoPopover nome="Por que pedimos estes dados">Usamos seus dados pessoais para vincular você ao eSocial e às demais responsabilidades da sua conta, como as de responsável legal da empresa ou de empregador</InfoPopover>
              </div>
              <p className={styles.apoioSecao}>{APOIO_DADOS[ctx.perfis.length === 2 ? 'ambos' : ctx.perfis[0]]}</p>
              <Stack gap="md">
                <Input label="Nome completo" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} error={erros.nome} required />
                <Input label="CPF" mask="cpf" inputMode="numeric" autoComplete="off" value={cpf} onChange={(e) => setCpf(e.target.value)} error={erros.cpf} required />
                <Input label="Profissão" required autoComplete="organization-title" value={profissao} onChange={(e) => setProfissao(e.target.value)} error={erros.profissao} />
                <Dropdown label="Estado civil" required placeholder="Escolha" options={ESTADO_CIVIL} value={estadoCivil} onChange={setEstadoCivil} error={erros.estadoCivil} />
                <Input
                  label="E-mail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={erros.email} required
                  helperText="Se você mudar o e-mail, podemos pedir que confirme o novo endereço."
                />
                {emailMudou && !erros.email && <Feedback type="info" message="Ao salvar, vamos enviar um link de confirmação para o novo e-mail." />}
              </Stack>
            </section>
            <section className={styles.grupo}>
              <h2 className={styles.secao}>Endereço</h2>
              <p className={styles.apoioSecao}>Preencha só se quiser manter o endereço no seu cadastro</p>
              <AddressFields streetType value={end} onChange={setEnd} />
            </section>
            {comTrabalho && (
              <section className={styles.grupo}>
                <h2 className={styles.secao}>Onde o trabalho é realizado</h2>
                <p className={styles.apoioSecao}>{APOIO_LOCAL_TRABALHO}</p>
                <Stack gap="md">
                  <Checkbox label="É o mesmo endereço onde eu moro" checked={trabalhoIgual} onChange={(e) => setTrabalhoIgual(e.target.checked)} />
                  {!trabalhoIgual && <AddressFields streetType value={trabalho} onChange={setTrabalho} errors={erros.trabalho ? { cep: erros.trabalho } : undefined} />}
                </Stack>
              </section>
            )}
            <div className={`${styles.acoes} ${styles.acoesFim}`}>
              <Button type="submit" loading={salvando}>Salvar alterações</Button>
            </div>
          </div>
        </form>

        <div className={styles.telaSecoes}>
          <section className={`${styles.grupo} ${styles.grupoSeparado}`} aria-labelledby="perfis-cadastro">
            <h2 id="perfis-cadastro" className={styles.secao}>Perfis de cadastro</h2>
            <p className={styles.apoioSecao}>Gerencie os perfis vinculados à sua conta no OltPlan</p>
            <ul className={styles.perfisLista}>
              {ctx.perfis.map((p) => (
                <li key={p} className={styles.perfilItem}>
                  <span className={styles.perfilNome}>{ROTULO_PERFIL[p]}</span>
                  <span className={styles.perfilDescricao}>{DESCRICAO_PERFIL[p]}</span>
                </li>
              ))}
            </ul>
            <div className={styles.acoes}>
              <Button variant="secondary" onClick={() => setAlterarPerfis(true)}>Alterar meus perfis</Button>
            </div>
          </section>
          <section className={`${styles.grupo} ${styles.grupoSeparado}`}>
            <h2 className={styles.secao}>Excluir conta</h2>
            <p className={styles.texto}>Excluir a conta é diferente de cancelar a assinatura: seus dados pessoais são anonimizados e você perde o acesso.</p>
            <div className={styles.acoes}>
              <Button variant="destructive" onClick={() => setExcluir(true)}>Excluir minha conta</Button>
            </div>
          </section>
        </div>
      </div>

      <AlterarPerfis ctx={ctx} open={alterarPerfis} onClose={() => setAlterarPerfis(false)} escolhaInicial={escolhaDoEstado} />
      <ExcluirConta
        open={excluir} onClose={() => setExcluir(false)} faseInicial={faseExcluir} valorInicial={faseExcluir === 'form' ? '' : 'EXCLUIR'}
        onAssinatura={() => ctx.ir('assinatura')} onConcluir={() => show({ type: 'info', message: 'Conta excluída.' })}
      />
    </>
  );
}
