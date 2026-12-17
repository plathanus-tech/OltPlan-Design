/** Mudar de plano (RF1003 upgrade, RF1004 downgrade): mostra o cálculo em linguagem simples e pede confirmação antes de mudar. */
import { useState, type ReactNode } from 'react';
import { Badge, Button, Card, ChoiceCardGroup, Dialog, Feedback, RadioButton, Skeleton, SkeletonGroup } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import { TituloLista } from '../ListaCards';
import { PLANOS } from '../../cadastroUtil';
import { brl, type Perfil } from '../../mock';
import { planoCobre, planoMinimoPara, rotuloPerfis } from '../perfisConta';
import type { RotaCtx } from '../tipos';
import { ASSINATURA, PLANO_ATUAL, planoPorId, valorDoPlano } from './mock';
import { dataBr, somarMeses, useFocoTitulo } from './util';
import { definirRetorno, rotuloPlano } from './Assinatura';
import styles from './Gestao.module.css';

type Ciclo = 'mensal' | 'anual';
export type EstadoPlano = 'padrao' | 'upgrade' | 'downgrade' | 'erro-pagamento' | 'carregando' | 'sucesso' | 'agendado';
type Fase = 'escolha' | 'sucesso' | 'agendado';

const arred = (n: number) => Math.round(n * 100) / 100;

/** "Como fica": no desktop direto na tela (como um formulário); no celular, em cartão. */
function Resumo({ titulo, children }: { titulo: string; children: ReactNode }) {
  const celular = useCompacto();
  if (celular) return <Card title={titulo} padding="lg" compactHeader>{children}</Card>;
  return <section aria-label={titulo}><TituloLista titulo={titulo} />{children}</section>;
}

export function AssinaturaPlano({ ctx, estado = 'padrao', modo = 'mudar', alvo }: { ctx: RotaCtx; estado?: EstadoPlano; /** `reativar`: assinatura cancelada; a pessoa escolhe o plano e o ciclo para voltar (sem crédito, novo ciclo hoje). `perfil`: veio de Meu perfil (Alterar meus perfis); só os planos que atendem os perfis de `alvo` aparecem e o perfil só muda depois do pagamento. */ modo?: 'mudar' | 'reativar' | 'perfil'; alvo?: Perfil[] }) {
  const reativar = modo === 'reativar';
  const porPerfil = modo === 'perfil' && !!alvo;
  // Situação de partida guardada: depois do pagamento os perfis e o plano da conta mudam, mas o resumo desta tela não pode recalcular
  const [partida] = useState(() => ({ plano: ctx.plano ?? PLANO_ATUAL.id, perfis: ctx.perfis }));
  const atualPlano = { id: partida.plano, ciclo: PLANO_ATUAL.ciclo };
  const novosPerfis = porPerfil ? alvo.filter((p) => !partida.perfis.includes(p)) : [];
  const rotuloNovos = novosPerfis.length ? rotuloPerfis(novosPerfis) : alvo ? rotuloPerfis(alvo) : '';
  useFocoTitulo(estado);
  const inicial = reativar ? atualPlano.id : porPerfil ? planoMinimoPara(alvo).id : estado === 'downgrade' || estado === 'agendado' ? 'plano-1' : estado === 'padrao' || estado === 'carregando' ? '' : 'plano-3';
  const [planoId, setPlanoId] = useState(inicial);
  const [ciclo, setCiclo] = useState<Ciclo>(reativar ? atualPlano.ciclo : 'mensal');
  const [fase, setFase] = useState<Fase>(estado === 'sucesso' ? 'sucesso' : estado === 'agendado' ? 'agendado' : 'escolha');
  const [falhaPagamento, setFalhaPagamento] = useState(estado === 'erro-pagamento');
  const [confirmando, setConfirmando] = useState(false);
  const [pagando, setPagando] = useState(false);
  const [salvandoDowngrade, setSalvandoDowngrade] = useState(false);

  // Sem seta Voltar na tela: no celular vale a seta do cabeçalho; no desktop, a trilha
  const cabecalho = porPerfil
    ? <PageHeader titulo="Atualizar plano" apoio={`Seu plano precisa mudar para você usar o perfil ${rotuloNovos}`} />
    : reativar
    ? <PageHeader titulo="Reativar assinatura" apoio="Escolha o plano para voltar. Um novo ciclo começa hoje" />
    : <PageHeader titulo="Mudar de plano" apoio="Escolha o plano e veja, antes de confirmar, quanto vai pagar" />;

  if (estado === 'carregando') {
    return (
      <>
        {cabecalho}
        <div className={styles.coluna}>
          <SkeletonGroup label="Carregando os planos">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="3rem" radius="md" />
              <Skeleton variant="rect" height="6rem" radius="md" />
              <Skeleton variant="rect" height="6rem" radius="md" />
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const atual = valorDoPlano(atualPlano.id, atualPlano.ciclo);
  const novoPlano = planoId ? planoPorId(planoId) : null;
  const novoValor = planoId ? valorDoPlano(planoId, ciclo) : 0;
  const mesmo = !reativar && planoId === atualPlano.id && ciclo === atualPlano.ciclo;
  const tipo: 'upgrade' | 'downgrade' | 'reativar' | null = !novoPlano || mesmo ? null : reativar ? 'reativar' : novoValor > atual ? 'upgrade' : 'downgrade';

  const credito = arred((atual * ASSINATURA.diasRestantes) / ASSINATURA.diasDoCiclo);
  const hoje = reativar ? novoValor : arred(novoValor - credito);
  const proxima = somarMeses(ASSINATURA.hoje, ciclo === 'mensal' ? 1 : 12);
  const nome = novoPlano ? rotuloPlano(novoPlano.id, ciclo) : '';

  if (fase === 'sucesso' || fase === 'agendado') {
    const p = novoPlano ?? planoPorId('plano-3');
    return (
      <>
        {cabecalho}
        <div className={styles.coluna}>
          {fase === 'sucesso' ? (
            <Feedback
              type="success" title={reativar ? 'Assinatura reativada' : porPerfil ? 'Perfil adicionado' : 'Plano atualizado'}
              message={`Você agora está no ${rotuloPlano(p.id, ciclo)}. Cobramos ${brl(hoje)} no cartão com final ${ASSINATURA.cartao.final}. A próxima cobrança é em ${dataBr(proxima)}.${porPerfil ? ` O perfil ${rotuloNovos} foi adicionado à sua conta e já está disponível no menu.` : ''}`}
            />
          ) : (
            <Feedback
              type="success" title="Mudança agendada"
              message={`Você continua no ${rotuloPlano(atualPlano.id, atualPlano.ciclo)} até ${dataBr(ASSINATURA.proximaCobranca)}. Nessa data passamos para o ${rotuloPlano((novoPlano ?? planoPorId('plano-1')).id, ciclo)}.${porPerfil ? ' Seus perfis só mudam nessa data.' : ''}`}
            />
          )}
          <div className={styles.acoesLargas}><Button onClick={() => { if (reativar) definirRetorno('padrao'); ctx.ir(porPerfil ? 'perfil' : 'assinatura'); }}>{porPerfil ? 'Voltar para Meu perfil' : 'Voltar para Assinatura'}</Button></div>
        </div>
      </>
    );
  }

  const pagar = () => {
    setPagando(true); setFalhaPagamento(false);
    window.setTimeout(() => {
      setPagando(false); setConfirmando(false); setFase('sucesso');
      if (porPerfil) ctx.alterarPerfis?.(alvo, planoId); // só agora o perfil passa a valer
    }, 1000);
  };
  const agendar = () => {
    setSalvandoDowngrade(true);
    window.setTimeout(() => { setSalvandoDowngrade(false); setConfirmando(false); setFase('agendado'); }, 900);
  };

  return (
    <>
      {cabecalho}
      <div className={styles.coluna}>
        {falhaPagamento && (
          <Feedback
            type="error" title="Não conseguimos cobrar o seu cartão"
            message={porPerfil ? 'Seu plano e seus perfis continuam os mesmos. Atualize o cartão e tente de novo.' : 'Seu plano continua o mesmo. Atualize o cartão e tente de novo.'}
            link={{ label: 'Atualizar cartão', onClick: () => ctx.ir('assinatura') }}
          />
        )}
        {porPerfil && (
          <Feedback
            type="info" title={`Adicionando o perfil ${rotuloNovos}`}
            message={`Esse perfil exige ${planoPorId(planoMinimoPara(alvo).id).nome}. Ele só é adicionado à sua conta depois que o pagamento for confirmado. Seus dados atuais não mudam.`}
          />
        )}
        <RadioButton
          name="ciclo" label="Como você quer pagar" orientation="horizontal" value={ciclo} onChange={(v) => setCiclo(v as Ciclo)}
          options={[{ label: 'Todo mês', value: 'mensal' }, { label: 'Uma vez por ano', value: 'anual' }]}
        />
        <ChoiceCardGroup
          name="plano" label="Plano" value={planoId} onChange={setPlanoId} selectedLabel={false}
          options={PLANOS.filter((p) => !porPerfil || planoCobre(p.id, alvo)).map((p) => ({
            value: p.id, title: p.nome,
            description: `${p.resumo} ${brl(p[ciclo])} ${ciclo === 'mensal' ? 'por mês' : 'por ano'}.`,
            badge: p.id === atualPlano.id && ciclo === atualPlano.ciclo ? <Badge status="brand">{reativar ? 'Plano anterior' : 'Seu plano'}</Badge> : undefined,
          }))}
        />

        {tipo === 'upgrade' && (
          <Resumo titulo="Quanto você paga hoje">
            <div className={styles.bloqueio}>
              <p>Você paga só a diferença: descontamos os dias do plano atual que você ainda não usou.</p>
              <dl className={styles.calculo}>
                <div><dt>Seu plano atual ({rotuloPlano(atualPlano.id, atualPlano.ciclo)})</dt><dd>{brl(atual)}</dd></div>
                <div><dt>Crédito pelos {ASSINATURA.diasRestantes} dias que sobraram (de {ASSINATURA.diasDoCiclo})</dt><dd>− {brl(credito)}</dd></div>
                <div><dt>Novo plano ({nome})</dt><dd>{brl(novoValor)}</dd></div>
                <div className={styles.calculoTotal}><dt>Você paga hoje</dt><dd>{brl(hoje)}</dd></div>
              </dl>
              <p>Um novo ciclo começa hoje. A próxima cobrança será em {dataBr(proxima)}, de {brl(novoValor)}. O valor de hoje é cobrado no cartão {ASSINATURA.cartao.bandeira} com final {ASSINATURA.cartao.final}.</p>
              <div className={styles.acoesLargas}>
                <Button onClick={() => setConfirmando(true)}>Mudar agora</Button>
              </div>
            </div>
          </Resumo>
        )}

        {tipo === 'reativar' && novoPlano && (
          <Resumo titulo="Quanto você paga hoje">
            <div className={styles.bloqueio}>
              <p>Você paga o valor do plano escolhido e um novo ciclo começa hoje.</p>
              <dl className={styles.calculo}>
                <div><dt>Plano escolhido ({nome})</dt><dd>{brl(novoValor)}</dd></div>
                <div className={styles.calculoTotal}><dt>Você paga hoje</dt><dd>{brl(hoje)}</dd></div>
              </dl>
              <p>A próxima cobrança será em {dataBr(proxima)}, de {brl(novoValor)}.</p>
              <div className={styles.acoesLargas}>
                <Button onClick={() => setConfirmando(true)}>Reativar agora</Button>
              </div>
            </div>
          </Resumo>
        )}

        {tipo === 'downgrade' && novoPlano && (
          <Resumo titulo="Como fica a mudança">
            <div className={styles.bloqueio}>
              <p>Você continua com o {rotuloPlano(atualPlano.id, atualPlano.ciclo)} até {dataBr(ASSINATURA.proximaCobranca)}, sem perder nada até lá.</p>
              <p>Nessa data passamos para o {nome} e cobramos {brl(novoValor)}. Não fazemos estorno do que você já pagou.</p>
              <p>No {novoPlano.nome} você terá:</p>
              <ul className={styles.beneficios}>{novoPlano.beneficios.map((b) => <li key={b}>{b}</li>)}</ul>
              <div className={styles.acoesLargas}>
                <Button onClick={() => setConfirmando(true)}>Mudar na virada do ciclo</Button>
              </div>
            </div>
          </Resumo>
        )}

        {!tipo && (
          <p className={styles.explicacao}>
            {mesmo ? 'Este já é o seu plano. Escolha outro para ver o que muda.' : 'Escolha um plano para ver quanto você vai pagar.'}
          </p>
        )}
      </div>

      <Dialog
        open={confirmando} onClose={() => setConfirmando(false)} size="sm"
        title={tipo === 'reativar' ? `Reativar com o ${novoPlano?.nome ?? 'plano'}?` : tipo === 'upgrade' ? `Mudar para o ${novoPlano?.nome ?? 'novo plano'} agora?` : `Mudar para o ${novoPlano?.nome ?? 'novo plano'} em ${dataBr(ASSINATURA.proximaCobranca)}?`}
        actions={tipo === 'upgrade' || tipo === 'reativar' ? (
          <>
            <Button variant="ghost" onClick={() => setConfirmando(false)}>{tipo === 'reativar' ? 'Agora não' : `Manter o ${planoPorId(atualPlano.id).nome}`}</Button>
            <Button loading={pagando} loadingLabel="Cobrando" onClick={pagar}>{tipo === 'reativar' ? `Reativar e pagar ${brl(hoje)}` : `Pagar ${brl(hoje)} e mudar`}</Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={() => setConfirmando(false)}>Manter o {planoPorId(atualPlano.id).nome}</Button>
            <Button loading={salvandoDowngrade} loadingLabel="Salvando" onClick={agendar}>Confirmar mudança</Button>
          </>
        )}
      >
        <div className={styles.bloqueio}>
          {tipo === 'upgrade' || tipo === 'reativar' ? (
            <>
              <p>Cobramos {brl(hoje)} agora no cartão {ASSINATURA.cartao.bandeira} com final {ASSINATURA.cartao.final} e o {nome} começa hoje.</p>
              <p>Um novo ciclo começa hoje. A próxima cobrança será em {dataBr(proxima)}, de {brl(novoValor)}.</p>
            </>
          ) : (
            <p>Até lá você continua com tudo do plano atual. Depois, algumas funções deixam de estar disponíveis.</p>
          )}
        </div>
      </Dialog>
    </>
  );
}
