/**
 * Página pública do orçamento (RGN001): o cliente final abre o link, vê o orçamento e aprova ou recusa.
 * Rota própria, sem o menu do app: só a logo e o conteúdo. Aprovar e recusar têm o mesmo peso visual.
 */
import { useState, type ReactNode } from 'react';
import { CheckCircle, LinkBreak, Prohibit, WhatsappLogo } from '@phosphor-icons/react';
import { Accordion, Button, Dialog, EmptyState, Feedback, Skeleton, SkeletonGroup, Stack } from '../../../../index';
import logoExemplo from '../../../../assets/exemplo/logo-marina-duarte.svg';
import { EMITENTE, brl, data, orcamentoPorStatus, totalLinha, valorDe } from './mock';
import styles from './OrcamentoPublico.module.css';

/** Link sem conteúdo (expirado ou desativado): mesma tela padrão em qualquer página pública. */
export const LINK_INDISPONIVEL = { titulo: 'Link não disponível', descricao: 'Este link expirou ou foi desativado, por isso não há nada para mostrar aqui.' };
const soDigitos = (s: string) => s.replace(/\D/g, '');

export type OrcamentoPublicoEstado = 'aguardando' | 'aprovado' | 'recusado' | 'expirado' | 'carregando' | 'link-invalido' | 'erro-ao-responder';
type Resposta = 'aguardando' | 'aprovado' | 'recusado' | 'expirado';

export function OrcamentoPublico({ estado = 'aguardando', comLogo = true }: { estado?: OrcamentoPublicoEstado; /** A empresa enviou o logotipo em Minha empresa. */ comLogo?: boolean }) {
  const inicial: Resposta = estado === 'aprovado' || estado === 'recusado' || estado === 'expirado' ? estado : 'aguardando';
  const [resposta, setResposta] = useState<Resposta>(inicial);
  const [confirmar, setConfirmar] = useState<'aprovar' | 'recusar' | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [falha, setFalha] = useState(false);
  const [quando, setQuando] = useState('');

  const o = orcamentoPorStatus(inicial);
  const ultimo = o.historico[o.historico.length - 1];

  const responder = () => {
    setEnviando(true);
    window.setTimeout(() => {
      setEnviando(false);
      if (estado === 'erro-ao-responder') { setConfirmar(null); setFalha(true); return; }
      setQuando('08/12/2026 às 10:24');
      setResposta(confirmar === 'aprovar' ? 'aprovado' : 'recusado');
      setConfirmar(null);
      setFalha(false);
    }, 900);
  };

  const moldura = (conteudo: ReactNode) => (
    <div className={styles.pagina}>
      <header className={styles.topo}>
        <div className={styles.topoConteudo}>
          {comLogo
            ? <img className={styles.logo} src={logoExemplo} alt={EMITENTE.nome} />
            : <p className={styles.nomeEmitente}>{EMITENTE.nome}</p>}
        </div>
      </header>
      <main className={styles.principal}>{conteudo}</main>
      <footer className={styles.rodape}>Orçamento enviado pelo OltPlan em nome de {EMITENTE.nome}.</footer>
    </div>
  );

  if (estado === 'carregando') {
    return moldura(
      <SkeletonGroup label="Carregando o orçamento">
        <Stack gap="md"><Skeleton variant="text" width="60%" height={32} /><Skeleton variant="rect" height={240} radius="md" /><Skeleton variant="rect" height={44} /><Skeleton variant="rect" height={44} /></Stack>
      </SkeletonGroup>,
    );
  }
  if (estado === 'link-invalido') {
    return moldura(
      <EmptyState
        headingLevel={1} icon={<LinkBreak size={32} />} title={LINK_INDISPONIVEL.titulo}
        description={`${LINK_INDISPONIVEL.descricao} Para receber um novo link, fale com ${EMITENTE.nome}.`}
        action={(
          <div className={styles.contato}>
            <Button variant="secondary" iconLeft={<WhatsappLogo size={20} />} onClick={() => window.open(`https://wa.me/55${soDigitos(EMITENTE.telefone)}`, '_blank', 'noopener,noreferrer')}>Conversar no WhatsApp</Button>
            <p className={styles.contatoDados}>
              <a href={`mailto:${EMITENTE.email}`}>{EMITENTE.email}</a>
              <a href={`tel:+55${soDigitos(EMITENTE.telefone)}`}>{EMITENTE.telefone}</a>
            </p>
          </div>
        )}
      />,
    );
  }

  return moldura(
    <>
      <div>
        <h1 className={styles.titulo}>Orçamento de {EMITENTE.nome}</h1>
        <p className={styles.apoio}>Nº {o.numero} · feito em {data(o.emissao)} · válido até {data(o.validade)}</p>
      </div>

      {resposta === 'aprovado' && (
        <Feedback type="success" title="Você aprovou este orçamento" message={`Registramos a sua resposta em ${quando || ultimo.quando}. ${EMITENTE.nome} já foi avisado.`} />
      )}
      {resposta === 'recusado' && (
        <Feedback type="info" title="Você recusou este orçamento" message={`Registramos a sua resposta em ${quando || ultimo.quando}. ${EMITENTE.nome} já foi avisado.`} />
      )}
      {resposta === 'expirado' && (
        <Feedback type="warning" title="Este orçamento expirou" message={`A validade terminou em ${data(o.validade)}. Fale com ${EMITENTE.nome} para pedir um novo orçamento.`} />
      )}
      {falha && <Feedback type="error" title="Não foi possível registrar sua resposta" message="Nada foi enviado. Tente de novo em instantes." />}

      <section className={styles.cartao} aria-labelledby="serv-titulo">
        <h2 id="serv-titulo" className={styles.secao}>Serviços</h2>
        <ul className={styles.itens}>
          {o.linhas.map((l, i) => (
            <li key={i} className={styles.item}>
              <div>
                <p className={styles.itemNome}>{l.nome}</p>
                <p className={styles.itemMeta}>{l.qtd} × {brl(l.valor)}</p>
                {l.detalhes && <Accordion plain headingLevel={3} items={[{ title: 'Ver detalhes', content: <p className={styles.itemDetalhes}>{l.detalhes}</p> }]} />}
              </div>
              <p className={styles.itemValor}>{brl(totalLinha(l))}</p>
            </li>
          ))}
        </ul>
        <div className={styles.total}>
          <span>Total</span>
          <strong className={styles.totalValor}>{brl(valorDe(o))}</strong>
        </div>
      </section>

      <section className={styles.cartao} aria-labelledby="para-titulo">
        <h2 id="para-titulo" className={styles.secao}>Para</h2>
        <p className={styles.itemNome}>{o.cliente}</p>
        <h2 className={`${styles.secao} ${styles.secaoSeguinte}`}>De</h2>
        <p className={styles.itemNome}>{EMITENTE.nome}</p>
        <p className={styles.itemMeta}>CNPJ {EMITENTE.cnpj}</p>
        <p className={styles.itemMeta}>{EMITENTE.email} · {EMITENTE.telefone}</p>
      </section>

      {resposta === 'aguardando' && (
        <div className={styles.acoes}>
          <Button variant="secondary" iconLeft={<CheckCircle size={20} />} onClick={() => setConfirmar('aprovar')}>Aprovar orçamento</Button>
          <Button variant="secondary" iconLeft={<Prohibit size={20} />} onClick={() => setConfirmar('recusar')}>Recusar orçamento</Button>
        </div>
      )}

      <Dialog
        open={confirmar !== null} onClose={() => !enviando && setConfirmar(null)} size="sm" sheet
        title={confirmar === 'recusar' ? 'Recusar este orçamento?' : 'Aprovar este orçamento?'}
        subtitle={confirmar === 'recusar'
          ? `${EMITENTE.nome} será avisado de que você não vai seguir com o orçamento de ${brl(valorDe(o))}.`
          : `Você confirma o orçamento de ${brl(valorDe(o))}. Registramos a data, a hora e o endereço de IP da sua resposta.`}
        actions={(
          <>
            <Button variant="ghost" onClick={() => setConfirmar(null)}>Voltar para o orçamento</Button>
            {confirmar === 'recusar'
              ? <Button variant="destructive" loading={enviando} onClick={responder}>Sim, recusar</Button>
              : <Button loading={enviando} onClick={responder}>Sim, aprovar</Button>}
          </>
        )}
      />
    </>,
  );
}
