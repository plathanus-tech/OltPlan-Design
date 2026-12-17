/** Certificado digital: parceiros (RF1101) e envio do certificado A1 (RF1102) em modal; o mesmo envio também fica em Minha empresa. */
import { ArrowSquareOut, EnvelopeSimple, Phone } from '@phosphor-icons/react';
import { Avatar, Button, Card, Feedback, Skeleton, SkeletonGroup } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { AjudaCertificado } from './AjudaCertificado';
import { CertificadoA1 } from './Empresa';
import { PARCEIROS, Parceiro } from './mock';
import styles from './Gestao.module.css';

export type EstadoCertificado = 'padrao' | 'ajuda' | 'com-certificado' | 'vazio' | 'carregando' | 'erro' | 'enviando' | 'erro-senha' | 'erro-arquivo' | 'substituindo' | 'substituindo-arquivo';

const TITULO = 'Certificado digital';
const APOIO = 'O certificado A1 é o arquivo que autoriza o OltPlan a enviar dados ao governo por você.';

export function Certificado({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoCertificado }) {
  if (estado === 'carregando') {
    return (
      <>
        <PageHeader titulo={TITULO} apoio={APOIO} />
        <div className={styles.certPagina}>
          <SkeletonGroup label="Carregando os parceiros">
            <div className={styles.esqueleto}>
              <Skeleton variant="rect" height="12rem" radius="md" />
              <div className={styles.parceiros}>
                <Skeleton variant="rect" height="9rem" radius="md" />
                <Skeleton variant="rect" height="9rem" radius="md" />
              </div>
            </div>
          </SkeletonGroup>
        </div>
      </>
    );
  }

  const parceiros: Parceiro[] = estado === 'vazio' ? [] : PARCEIROS;
  const abrir = (p: Parceiro) => window.open(p.site, '_blank', 'noopener,noreferrer');

  return (
    <>
      <PageHeader titulo={TITULO} apoio={<>{APOIO}<AjudaCertificado ctx={ctx} rotaAtual="certificado" rotuloVoltar="Voltar para Certificado digital" abertoInicial={estado === 'ajuda'} /></>} />
      <div className={styles.certPagina}>
        <CertificadoA1 grande inicial={estado === 'com-certificado' ? 'valido' : estado === 'enviando' || estado === 'erro-senha' || estado === 'erro-arquivo' || estado === 'substituindo' || estado === 'substituindo-arquivo' ? estado : 'sem'} />

        {/* Sem parceiros, a seção some: dizer que não há parceiros não ajuda a pessoa */}
        {(estado === 'erro' || parceiros.length > 0) && (
        <section className={styles.certSecao} aria-labelledby="sec-contratar">
        <div className={styles.cabecaSecao}>
          <h2 id="sec-contratar" className={styles.certTitulo}>Ainda não tem um certificado A1?</h2>
          <p className={styles.certApoio}>Contrate com um dos parceiros abaixo. Aceitamos só o certificado A1, que é um arquivo. O A3, em token ou cartão, não funciona no app</p>
        </div>

        {estado === 'erro' ? (
          <Feedback
            type="error" title="Não conseguimos carregar os parceiros" message="Confira sua conexão e tente de novo."
            link={{ label: 'Tentar de novo', onClick: () => ctx.ir('certificado') }}
          />
        ) : (
          <ul className={styles.parceiros}>
            {parceiros.map((p) => (
              <li key={p.id} className={styles.parceiroItem}>
                <Card padding="md" className={styles.parceiroCard}>
                  <div className={styles.parceiroTopo}>
                    <Avatar name={p.nome} src={p.logo} size="md" />
                    <h3 className={styles.parceiroNome}>{p.nome}</h3>
                  </div>
                  <ul className={styles.parceiroContatos}>
                    <li>
                      <Phone size={16} aria-hidden="true" />
                      <span className={styles.srOnly}>Telefone: </span>
                      <a className={styles.parceiroLink} href={`tel:${p.telefone.replace(/\D/g, '')}`}>{p.telefone}</a>
                    </li>
                    <li>
                      <EnvelopeSimple size={16} aria-hidden="true" />
                      <span className={styles.srOnly}>E-mail: </span>
                      <a className={styles.parceiroLink} href={`mailto:${p.email}`}>{p.email}</a>
                    </li>
                  </ul>
                  <Button
                    variant="secondary" className={styles.parceiroAcao} iconRight={<ArrowSquareOut size={18} />} onClick={() => abrir(p)}
                    aria-label={`Contratar com ${p.nome} (abre o site do parceiro em outra aba)`}
                  >
                    Contratar
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        )}
        </section>
        )}
      </div>
    </>
  );
}
