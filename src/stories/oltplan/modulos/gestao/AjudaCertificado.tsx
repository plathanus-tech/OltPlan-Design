/**
 * Ajuda sobre o certificado digital (PROPOSTA): um "i" que abre uma explicação curta, em linguagem simples, e termina
 * com um caminho para o Assistente se a dúvida continuar. Só leitura: fecha pelo X.
 */
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Info } from '@phosphor-icons/react';
import { Button, Dialog } from '../../../../index';
import type { RotaCtx } from '../tipos';
import { fluxo } from '../vendas/mock';
import styles from './Gestao.module.css';

const PERGUNTA = 'O que é o certificado digital A1 e como consigo um?';

export function AjudaCertificado({ ctx, rotaAtual, rotuloVoltar, abertoInicial = false, comTexto = false }: {
  ctx: RotaCtx;
  /** Rota da tela onde o "i" está, para o Assistente poder voltar para ela. */
  rotaAtual: string;
  rotuloVoltar: string;
  abertoInicial?: boolean;
  /** Fora do cabeçalho (ex.: no bloqueio de emitir nota), sem a linha própria sob o subtítulo. */
  comTexto?: boolean;
}) {
  const [aberto, setAberto] = useState(abertoInicial);
  const rotulo = 'O que é o certificado digital?';
  const perguntar = () => {
    fluxo.retorno = { rota: rotaAtual, rotulo: rotuloVoltar, pergunta: PERGUNTA };
    setAberto(false);
    ctx.ir('assistente');
  };
  const botao = (
    <Button type="button" variant="ghost" size={comTexto ? 'md' : 'sm'} iconLeft={<Info size={20} />} aria-haspopup="dialog" onClick={() => setAberto(true)}>Entenda melhor o certificado digital</Button>
  );
  return (
    <>
      {comTexto ? botao : <span className={styles.ajudaLinha}>{botao}</span>}
      {createPortal(
      <Dialog open={aberto} onClose={() => setAberto(false)} size="md" title={rotulo} subtitle="Em poucas palavras">
        <div className={styles.ajudaCorpo}>
          <section>
            <h3 className={styles.ajudaTitulo}>O que é</h3>
            <p className={styles.ajudaTexto}>É a identidade digital da sua empresa, guardada em um arquivo. Com ela, o OltPlan assina e envia por você as notas fiscais e os dados ao governo, sem você precisar entrar nos sites.</p>
          </section>
          <section>
            <h3 className={styles.ajudaTitulo}>Qual tipo serve</h3>
            <p className={styles.ajudaTexto}>Só o certificado A1, que é um arquivo (.pfx ou .p12). O A3, que vem em token ou cartão, não funciona no app.</p>
          </section>
          <section>
            <h3 className={styles.ajudaTitulo}>Como é no dia a dia</h3>
            <ul className={styles.ajudaLista}>
              <li>Você envia o arquivo uma vez e as próximas notas saem sem pedir de novo</li>
              <li>Ele tem prazo de validade. Quando vencer, é só enviar um novo</li>
            </ul>
          </section>
          <section>
            <h3 className={styles.ajudaTitulo}>Ainda não tem um?</h3>
            <p className={styles.ajudaTexto}>Você pode contratar com um dos nossos parceiros.</p>
            {rotaAtual !== 'certificado' && (
              <div className={styles.ajudaAcao}><Button type="button" variant="secondary" onClick={() => { setAberto(false); ctx.ir('certificado'); }}>Ver parceiros</Button></div>
            )}
          </section>
          <section className={styles.ajudaFim}>
            <p className={styles.ajudaTexto}>Ficou com alguma dúvida?</p>
            <div className={styles.ajudaAcao}><Button type="button" variant="secondary" onClick={perguntar}>Perguntar ao Assistente</Button></div>
          </section>
        </div>
      </Dialog>,
      document.body,
      )}
    </>
  );
}
