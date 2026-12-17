/**
 * Débitos tributários (MEI e empregador CPF): o app só consulta; a regularização é feita no site de cada órgão.
 */
import { useEffect, useState } from 'react';
import { ArrowSquareOut, Warning } from '@phosphor-icons/react';
import { Badge, Button, Card, Feedback, Skeleton, SkeletonGroup, Stack } from '../../../../index';
import { PageHeader } from '../../Shell';
import { brl } from '../../mock';
import type { RotaCtx } from '../tipos';
import styles from './Financeiro.module.css';

export type EstadoDebitos = 'consultando' | 'sem-debito' | 'receita' | 'pgfn' | 'ambos' | 'erro';

const URL_ECAC = 'https://cav.receita.fazenda.gov.br';
const URL_PGFN = 'https://www.regularize.pgfn.gov.br';


/** Dados da inscrição em Dívida Ativa (PGFN). FICTÍCIOS: a spec ainda não define quais campos a API devolve (ver nota deb-inscricao). */
const inscricao = (mei: boolean, documento: string) => ({
  numero: '91.4.26.300328-83',
  situacao: 'ATIVA EM COBRANÇA',
  campos: [
    { rotulo: 'Processo', valor: '11777.867.523/2026-11' },
    { rotulo: 'Data de inscrição', valor: '19/10/2026' },
    { rotulo: 'Tipo de devedor', valor: 'Principal' },
    { rotulo: 'Devedor principal', valor: documento.replace(/^(CNPJ|CPF) /, '') },
    { rotulo: 'Tributo', valor: mei ? 'SIMPLES NACIONAL - MEI' : 'CONTRIBUIÇÃO DO EMPREGADOR DOMÉSTICO' },
    { rotulo: 'PFN responsável', valor: 'QUARTA REGIÃO' },
  ],
});

const abrir = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

/**
 * Débitos em aberto na Receita Federal. FICTÍCIOS: a spec ainda não define quais campos a consulta devolve (ver nota deb-receita-dados).
 * Campo ausente (multa e juros, por exemplo) simplesmente não aparece. Situação: só "Em aberto" e "Suspenso" por enquanto (sem parcelamento).
 */
interface DebitoRF { id: string; tipo: string; situacao: 'aberto' | 'suspenso'; codigo?: string; periodo?: string; vencimento?: string; original?: number; multaJuros?: number; saldo: number }
const debitosReceita = (mei: boolean): DebitoRF[] => (mei
  ? [
    { id: 'd1', tipo: 'DAS-SIMEI', situacao: 'aberto', codigo: '1646', periodo: '10/2026', vencimento: '20/11/2026', original: 75.9, multaJuros: 8.45, saldo: 84.35 },
    { id: 'd2', tipo: 'DAS-SIMEI', situacao: 'suspenso', codigo: '1646', periodo: '09/2026', vencimento: '20/10/2026', original: 75.9, saldo: 75.9 },
  ]
  : [{ id: 'd1', tipo: 'DAE do empregador doméstico', situacao: 'aberto', periodo: '10/2026', vencimento: '07/11/2026', original: 412.3, multaJuros: 21.6, saldo: 433.9 }]);

const SITUACAO_RF = { aberto: { rotulo: 'Em aberto', status: 'warning' as const }, suspenso: { rotulo: 'Suspenso', status: 'neutral' as const } };

/** Um débito da Receita em bloco próprio: saldo devedor em destaque e os demais dados em grade (mesma linguagem do detalhe da PGFN). */
function DebitoReceita({ debito: d, resumido = false }: { debito: DebitoRF; resumido?: boolean }) {
  const s = SITUACAO_RF[d.situacao];
  const campos = [
    { rotulo: 'Código de receita', valor: d.codigo },
    { rotulo: 'Período de apuração', valor: d.periodo },
    { rotulo: 'Data de vencimento', valor: d.vencimento },
    { rotulo: 'Valor original', valor: d.original != null ? brl(d.original) : undefined },
    { rotulo: 'Multa e juros', valor: d.multaJuros != null ? brl(d.multaJuros) : undefined },
  ].filter((x): x is { rotulo: string; valor: string } => !!x.valor).slice(resumido ? 1 : 0, resumido ? 2 : undefined);
  return (
    <section className={styles.detalheDebito} aria-label={`${d.tipo}${d.periodo ? ` ${d.periodo}` : ''}`}>
      <div className={styles.debitoTopo}>
        <h3 className={styles.inscricaoTitulo}>{d.tipo}</h3>
        <Badge status={s.status}>{s.rotulo}</Badge>
      </div>
      <div className={styles.saldo}>
        <span className={styles.saldoRotulo}>Saldo devedor atualizado</span>
        <span className={styles.saldoValor}>{brl(d.saldo)}</span>
      </div>
      <dl className={styles.inscricaoDados}>
        {campos.map((x) => <div key={x.rotulo}><dt>{x.rotulo}</dt><dd>{x.valor}</dd></div>)}
      </dl>
    </section>
  );
}

/** Detalhes da inscrição: situação sozinha e os demais dados em grade (3 colunas no desktop, 1 no celular). */
function DadosInscricao({ dados, resumido = false }: { dados: ReturnType<typeof inscricao>; resumido?: boolean }) {
  return (
    <section className={`${styles.inscricao} ${styles.detalheDebito}`} aria-label={`Inscrição ${dados.numero}`}>
      <h3 className={styles.inscricaoTitulo}>Inscrição {dados.numero}</h3>
      <dl className={styles.inscricaoDados}>
        <div className={styles.inscricaoInteira}><dt>Situação</dt><dd>{dados.situacao}</dd></div>
        {(resumido ? dados.campos.slice(0, 1) : dados.campos).map((c) => <div key={c.rotulo}><dt>{c.rotulo}</dt><dd>{c.valor}</dd></div>)}
      </dl>
    </section>
  );
}

/** Cartão da Receita Federal com os débitos encontrados. Usado na tela de Débitos e no site. */
export function CartaoReceita({ mei, onRegularizar, celular = false, resumido = false }: { mei: boolean; onRegularizar: () => void; celular?: boolean; resumido?: boolean }) {
  const lista = resumido ? debitosReceita(mei).slice(0, 1) : debitosReceita(mei);
  return (
    <Card
      title="Receita Federal" padding={resumido ? 'md' : 'lg'} compactHeader className={celular ? styles.versaoCelular : undefined}
      actions={<Badge status="warning" icon={<Warning size={14} weight="fill" />}>Com débito</Badge>}
    >
      <div className={styles.orgao}>
        {!resumido && <p>Há débito em aberto na Receita Federal. As opções de pagamento aparecem no e-CAC.</p>}
        <div className={styles.debitos}>
          {lista.map((d) => <DebitoReceita key={d.id} debito={d} resumido={resumido} />)}
        </div>
        <Button variant="secondary" iconRight={<ArrowSquareOut size={20} />} onClick={onRegularizar}>Regularizar no e-CAC</Button>
        {!resumido && <p>Abre o site da Receita Federal em uma nova aba.</p>}
      </div>
    </Card>
  );
}

/** Cartão da Dívida Ativa da União (PGFN) com o débito encontrado. Usado na tela de Débitos e no site. */
export function CartaoPgfn({ mei, documento, onRegularizar, celular = false, resumido = false }: { mei: boolean; documento: string; onRegularizar: () => void; /** Mostra a versão do celular mesmo em tela larga (usado no site). */ celular?: boolean; /** Só os dados principais, para caber em ilustrações (usado no site). */ resumido?: boolean }) {
  return (
    <Card
      title="Dívida Ativa da União (PGFN)" padding={resumido ? 'md' : 'lg'} compactHeader className={celular ? styles.versaoCelular : undefined}
      actions={<Badge status="warning" icon={<Warning size={14} weight="fill" />}>Com débito</Badge>}
    >
      <div className={styles.orgao}>
        {!resumido && <p>Há débito inscrito na Dívida Ativa da União. A negociação é feita no portal Regularize.</p>}
        <DadosInscricao dados={inscricao(mei, documento)} resumido={resumido} />
        <Button variant="secondary" iconRight={<ArrowSquareOut size={20} />} onClick={onRegularizar}>Regularizar no Regularize</Button>
        {!resumido && <p>Abre o site da PGFN em uma nova aba.</p>}
      </div>
    </Card>
  );
}

export function Debitos({ ctx, estado = 'sem-debito' }: { ctx: RotaCtx; estado?: EstadoDebitos }) {
  const [atual, setAtual] = useState<EstadoDebitos>(estado);
  const [recarregando, setRecarregando] = useState(false);
  useEffect(() => { setAtual(estado); }, [estado]);

  const mei = ctx.perfis.includes('mei');
  const documento = mei ? 'CNPJ 11.222.333/0001-81' : 'CPF •••.456.789-••';

  const consultar = () => {
    setRecarregando(true);
    setAtual('consultando');
    window.setTimeout(() => { setAtual(estado === 'consultando' ? 'sem-debito' : estado); setRecarregando(false); }, 1600);
  };

  const receita = atual === 'receita' || atual === 'ambos';
  const pgfn = atual === 'pgfn' || atual === 'ambos';
  const comDebito = receita || pgfn;

  return (
    <>
      <PageHeader titulo="Débitos" apoio="Veja se existem débitos na Receita Federal e na Dívida Ativa da União" />
      <div className={styles.larga}>
        {atual === 'consultando' && (
          <Card padding="lg" compactHeader title="Consultando seus débitos">
            <Stack gap="md">
              <p className={styles.motivo} role="status">Estamos consultando a Receita Federal e a Dívida Ativa da União. Isso leva só alguns instantes.</p>
              <SkeletonGroup label="Consultando débitos"><Stack gap="sm"><Skeleton variant="text" lines={2} /><Skeleton variant="rect" height={88} /></Stack></SkeletonGroup>
            </Stack>
          </Card>
        )}

        {atual === 'erro' && (
          <Feedback
            type="error" title="Não conseguimos consultar agora"
            message="O serviço do governo está indisponível ou não respondeu. Isso não quer dizer que você tem ou não tem débitos. Tente de novo em alguns minutos."
            link={{ label: 'Tentar de novo', onClick: consultar }}
          />
        )}

        {atual === 'sem-debito' && (
          <Feedback type="success" title="Nenhum débito encontrado" message={`Não há débitos na Receita Federal nem na Dívida Ativa da União para o ${documento}.`} />
        )}

        {comDebito && (
          <>
            <Feedback
              type="warning"
              title={receita && pgfn ? 'Encontramos débitos em dois órgãos' : 'Encontramos um débito'}
              message="O OltPlan só consulta. Para pagar ou parcelar, você precisa entrar no site do órgão, com certificado digital ou conta gov.br. Nada é feito dentro do app."
              link={{ label: 'Tirar dúvidas sobre pagamento e parcelamento com o Assistente', onClick: () => ctx.ir('assistente') }}
            />
            <div className={styles.orgaos}>
              {receita && (
                <CartaoReceita mei={mei} onRegularizar={() => abrir(URL_ECAC)} />
              )}
              {pgfn && (
                <div>
                <CartaoPgfn mei={mei} documento={documento} onRegularizar={() => abrir(URL_PGFN)} />
                </div>
              )}
            </div>
          </>
        )}

        {atual !== 'consultando' && atual !== 'erro' && (
          <Card padding="lg">
            <div className={styles.consultaMeta}>
              <p>
                Última consulta em 08/12/2026, às 10:32, para o {documento}.
              </p>
              <Button variant="secondary" loading={recarregando} onClick={consultar}>Consultar de novo</Button>
            </div>
          </Card>
        )}
      </div>
    </>
  );
}
