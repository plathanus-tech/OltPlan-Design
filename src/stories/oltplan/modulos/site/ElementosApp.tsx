/**
 * Peças reais do app (Card, Badge, ProjecaoLimite, cartões de lista) usadas como ilustração nas funcionalidades do site.
 * Dados fictícios. São só para olhar: ficam escondidas de leitores de tela e sem clique nem foco.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FileText, Info } from '@phosphor-icons/react';
import { Badge, Card } from '../../../../index';
import { CartaoPgfn, CartaoReceita } from '../financeiro/Debitos';
import { SERIE } from '../financeiro/limiteMei';
import { ProjecaoLimite } from '../financeiro/ProjecaoLimite';
import { CartaoInfo, LinhaApoio, LinhaTitulo, LinhaValor, ListaRegistros, Meta, Metas } from '../ListaCards';
import dash from '../../Dashboard.module.css';
import { ConversaAnimada } from './Movimento';
import styles from './Site.module.css';

/** Celular com a tela real do app (story do Storybook): só para a página pública do orçamento, que é uma página inteira. */
export function TelaApp({ storyId, titulo, cortado = false, larguraTela }: { storyId: string; titulo: string; cortado?: boolean; larguraTela?: number }) {
  // `larguraTela`: a tela é desenhada nessa largura (ex.: 375, a do app) e reduzida para caber no celular, como um zoom menor
  const area = useRef<HTMLDivElement>(null);
  const [medida, setMedida] = useState<{ escala: number; altura: number } | null>(null);
  useEffect(() => {
    const el = area.current;
    if (!larguraTela || !el || typeof ResizeObserver === 'undefined') return undefined;
    const medir = () => { const e = el.clientWidth / larguraTela; if (e > 0) setMedida({ escala: e, altura: el.clientHeight / e }); };
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [larguraTela]);
  if (larguraTela) {
    return (
      <div className={styles.telefone} aria-hidden="true">
        <div ref={area} className={styles.telefoneZoom}>
          {medida && (
            <iframe
              className={styles.telefoneTelaZoom} title={titulo} tabIndex={-1} scrolling="no" loading="lazy"
              style={{ width: larguraTela, height: medida.altura, transform: `scale(${medida.escala})` }}
              src={`iframe.html?id=${storyId}&viewMode=story`} {...({ inert: '' } as object)}
            />
          )}
        </div>
      </div>
    );
  }
  return (
    <div className={`${styles.telefone} ${cortado ? styles.telefoneCortado : ''}`} aria-hidden="true">
      <iframe
        className={styles.telefoneTela} title={titulo} tabIndex={-1} scrolling="no" loading={cortado ? 'eager' : 'lazy'}
        src={`iframe.html?id=${storyId}&viewMode=story`} {...({ inert: '' } as object)}
      />
    </div>
  );
}

function Nota() {
  return (
    <Card
      compactHeader headingLevel={2}
      title={<span className={dash.tituloIcone}><FileText size={24} aria-hidden="true" />Nota fiscal nº 128</span>}
      actions={<Badge status="success" dot>Autorizada</Badge>}
    >
      <dl className={styles.notaDados}>
        <div><dt>Cliente</dt><dd>Studio Lume</dd></div>
        <div><dt>Serviço</dt><dd>Consultoria de marketing</dd></div>
        <div><dt>Valor</dt><dd>R$ 2.400,00</dd></div>
        <div><dt>Emitida em</dt><dd>02/12/2026</dd></div>
      </dl>
    </Card>
  );
}

function Folha() {
  return (
    <div className={styles.pilha}>
      <div className={styles.pilhaEsq}>
      <ListaRegistros label="Exemplo de recibo de empregada doméstica">
      <CartaoInfo>
        <LinhaTitulo titulo="Recibo de novembro" />
        <LinhaApoio texto="Helena Souza · Empregada doméstica" />
        <span className={styles.recibo}>
          <LinhaValor valor="R$ 1.526,25" apoio="líquido" />
          <Badge status="success">Disponível</Badge>
        </span>
        <Metas><Meta rotulo="Bruto" valor="R$ 1.650,00" /><Meta rotulo="Descontos" valor="R$ 123,75" /></Metas>
      </CartaoInfo>
      </ListaRegistros>
      </div>
      <div className={styles.pilhaDir}>
      <ListaRegistros label="Exemplo de cadastro de colaborador de um MEI">
      <CartaoInfo>
        <LinhaTitulo titulo="Rafael Nogueira Lima" direita={<Badge status="success" dot>Ativo</Badge>} />
        <LinhaApoio texto="Auxiliar administrativo" />
        <Metas><Meta rotulo="Admissão" valor="02/03/2026" /><Meta rotulo="Salário" valor="R$ 1.650,00" /></Metas>
      </CartaoInfo>
      </ListaRegistros>
      </div>
    </div>
  );
}

/** Dois cartões sobrepostos, como em Folha: cada um é uma lista própria (com o padding do cartão do app). */
function Duplo({ rotulo, cima, baixo }: { rotulo: string; cima: ReactNode; baixo: ReactNode }) {
  return (
    <div className={styles.pilha}>
      <div className={styles.pilhaEsq}><ListaRegistros label={`${rotulo}, primeiro exemplo`}>{cima}</ListaRegistros></div>
      <div className={styles.pilhaDir}><ListaRegistros label={`${rotulo}, segundo exemplo`}>{baixo}</ListaRegistros></div>
    </div>
  );
}

function Guias() {
  return (
    <Duplo
      rotulo="Exemplo de guias da folha"
      cima={(
        <CartaoInfo>
          <LinhaTitulo titulo="Outubro de 2026" />
          <LinhaApoio texto="Guia DAE" />
          <div><Badge status="success" dot>Pago</Badge></div>
          <Metas><Meta rotulo="Declarado" valor="R$ 198,00" /><Meta rotulo="Pago" valor="R$ 198,00" /><Meta rotulo="Vencimento" valor="20/11/2026" /></Metas>
        </CartaoInfo>
      )}
      baixo={(
        <CartaoInfo>
          <LinhaTitulo titulo="Novembro de 2026" />
          <LinhaApoio texto="Guia DAE" />
          <div><Badge status="neutral" dot>Pendente</Badge></div>
          <Metas><Meta rotulo="Declarado" valor="R$ 198,00" /><Meta rotulo="Pago" valor="R$ 0,00" /><Meta rotulo="Vencimento" valor="20/12/2026" /></Metas>
        </CartaoInfo>
      )}
    />
  );
}

function Dctfweb() {
  return (
    <Duplo
      rotulo="Exemplo de declarações DCTFWeb"
      cima={(
        <CartaoInfo>
          <LinhaTitulo titulo="Novembro de 2026" />
          <LinhaApoio texto="Original" />
          <div><Badge status="success" dot>Ativa</Badge></div>
          <Metas><Meta rotulo="Débitos" valor="R$ 173,25" /><Meta rotulo="Transmitida em" valor="03/12/2026" /><Meta rotulo="Pagamento" valor="Pelo DAE" /></Metas>
        </CartaoInfo>
      )}
      baixo={(
        <CartaoInfo>
          <LinhaTitulo titulo="Outubro de 2026" />
          <LinhaApoio texto="Original" />
          <div><Badge status="success" dot>Ativa</Badge></div>
          <Metas><Meta rotulo="Débitos" valor="R$ 173,25" /><Meta rotulo="Transmitida em" valor="10/11/2026" /><Meta rotulo="Pagamento" valor="Pelo DAE" /></Metas>
        </CartaoInfo>
      )}
    />
  );
}

const PGFN = { mei: true, documento: 'CNPJ 11.222.333/0001-81' };

/** O elemento do app que ilustra cada funcionalidade do site, dentro de um palco colorido. */
export function ElementoDe({ id }: { id: string }) {
  switch (id) {
    case 'orcamentos': return <TelaApp storyId="oltplan-cliente-vendas--publico-aguardando" titulo="Página pública do orçamento, como o cliente vê" larguraTela={375} cortado />;
    case 'notas': return <Nota />;
    case 'faturamento': return <ProjecaoLimite meses={SERIE.atencao} celular />;
    case 'debitos': return (
      <div className={styles.debitosPar}>
        <CartaoReceita mei={PGFN.mei} onRegularizar={() => {}} celular resumido />
        <CartaoPgfn mei={PGFN.mei} documento={PGFN.documento} onRegularizar={() => {}} celular resumido />
        <p className={styles.debitosNota}><Info size={20} aria-hidden="true" />No app você vê o conteúdo completo de cada débito, com valor original, multa e juros, vencimento e os dados da inscrição</p>
      </div>
    );
    case 'dctfweb': return <Dctfweb />;
    case 'folha': return <Folha />;
    case 'guias': return <Guias />;
    case 'assistente': return <ConversaAnimada />;
    default: return null;
  }
}

export const PALCO_CORTADO = new Set(['orcamentos']);
