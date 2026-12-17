/**
 * Vincular ao eSocial (PROPOSTA, sem integração real): abre ao salvar o primeiro colaborador, ou pela faixa de aviso.
 * Assistente em 3 passos (Stepper fixo no cabeçalho): 1 certificado digital A1 (um para cada tipo de empregador: MEI e doméstico),
 * 2 "já usava o eSocial?", 3 revisão e envio. O que o sistema já sabe (cadastro, perfil) não é perguntado: aparece na revisão,
 * em "O que enviamos automaticamente". "Fazer depois" deixa o vínculo pendente (tag na lista). O modal diz sempre para
 * qual empregador está enviando, porque a pessoa pode ter os dois perfis.
 */
import { useEffect, useRef, useState } from 'react';
import { XCircle } from '@phosphor-icons/react';
import { Accordion, Button, DatePicker, Dialog, Feedback, RadioButton, Stepper, useToast } from '../../../../index';
import type { RotaCtx } from '../tipos';
import { ROTULO_VINCULO, type Vinculo } from './mock';
import { definirCertificado, definirVinculoEsocial, useEsocial, type EstadoVinculo } from './esocialVinculo';
import { CertificadoA1 } from './Empresa';
import { dataBr } from './util';
import styles from './Gestao.module.css';

type Fase = 'form' | 'rejeitado';
export interface InicialVinculo { passo?: 0 | 1 | 2; fase?: Fase; usou?: 'sim' | 'nao' }

const PASSOS = [{ label: 'Certificado' }, { label: 'Uso anterior' }, { label: 'Revisão' }];

/** Prazo do evento de admissão (S-2200, ou S-2190 no registro preliminar): vale como aviso para quem ainda não vinculou. */
export const PRAZO_ADMISSAO = 'O evento de admissão (S-2200 ou S-2190) deve ser informado ao eSocial até o dia anterior ao início da prestação dos serviços';

/** Faixa de aviso do vínculo (lista e detalhe de colaboradores); só aparece enquanto não estiver confirmado. */
export function AvisoEsocial({ estado, onAbrir, empregador }: { estado: EstadoVinculo; onAbrir: () => void; /** Só para quem tem MEI e doméstico: de qual empregador é o aviso. */ empregador?: string }) {
  if (estado === 'confirmado') return null;
  const de = empregador ? ` · ${empregador}` : '';
  if (estado === 'enviado') return <Feedback type="info" title={`Aguardando a confirmação do eSocial${de}`} message="Já enviamos o seu cadastro. Avisamos quando o eSocial confirmar" />;
  if (estado === 'rejeitado') {
    return <Feedback type="error" title={`O eSocial não aceitou o envio${de}`} message="Veja o motivo, corrija e envie de novo. Enquanto isso, o registro dos seus empregados não vai ao eSocial" link={{ label: 'Ver o que corrigir', onClick: onAbrir }} />;
  }
  return (
    <Feedback
      type="info" title={`Falta vincular ao eSocial${de}`}
      message={`O registro dos seus empregados só é enviado ao eSocial depois do vínculo. Ele é obrigatório para quem tem empregado. ${PRAZO_ADMISSAO}`}
      link={{ label: 'Vincular ao eSocial', onClick: onAbrir }}
    />
  );
}

/** Quem tem MEI e doméstico com os dois vínculos pendentes: um aviso só, com um link para cada empregador. */
export function AvisoEsocialDois({ onAbrir }: { onAbrir: (v: Vinculo) => void }) {
  return (
    <Feedback
      type="info" title="Falta vincular ao eSocial"
      message={`Para gerenciar seus empregados pelo OltPlan e enviar informações ao eSocial, é necessário vincular cada cadastro (MEI e empregador doméstico) separadamente. ${PRAZO_ADMISSAO}`}
      link={{ label: `Vincular ${ROTULO_VINCULO.mei}`, onClick: () => onAbrir('mei') }}
      secondaryLink={{ label: `Vincular ${ROTULO_VINCULO.domestico}`, onClick: () => onAbrir('domestico') }}
    />
  );
}

export function VincularEsocial({ ctx, vinculo, open, onClose, inicial }: {
  ctx: RotaCtx; vinculo: Vinculo; open: boolean;
  /** Fechar sem concluir é "fazer depois": o vínculo continua como estava. */
  onClose: () => void;
  /** Só para stories: abre já neste passo ou estado. */
  inicial?: InicialVinculo;
}) {
  const { show } = useToast();
  const esocial = useEsocial();
  const mei = vinculo === 'mei';
  const empregador = mei ? `${ROTULO_VINCULO.mei} (CNPJ)` : 'Marina Duarte (CPF)';
  const faseDoVinculo: Fase = esocial.estado(vinculo) === 'rejeitado' ? 'rejeitado' : 'form';
  const [passo, setPasso] = useState<0 | 1 | 2>(inicial?.passo ?? 0);
  const [fase, setFase] = useState<Fase>(inicial?.fase ?? faseDoVinculo);
  const [usou, setUsou] = useState<'sim' | 'nao' | ''>(inicial?.usou ?? '');
  const [desde, setDesde] = useState(inicial?.usou === 'sim' ? '2026-06-01' : '');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    setPasso(inicial?.passo ?? 0); setFase(inicial?.fase ?? faseDoVinculo); setUsou(inicial?.usou ?? ''); setDesde(inicial?.usou === 'sim' ? '2026-06-01' : '');
    setErro('');
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const temCertificado = esocial.certificado(vinculo);

  const continuarUso = () => {
    if (!usou) { setErro('Escolha uma opção.'); return; }
    if (usou === 'sim' && !desde) { setErro('Informe a partir de quando o OltPlan deve enviar.'); return; }
    setErro(''); setPasso(2);
  };
  const enviar = () => {
    setEnviando(true);
    timer.current = window.setTimeout(() => {
      setEnviando(false);
      definirVinculoEsocial(vinculo, 'enviado');
      show({ type: 'success', title: 'Cadastro enviado ao eSocial', message: 'O eSocial costuma confirmar em alguns minutos. Avisamos quando for confirmado.' });
      onClose();
    }, 1400);
  };

  const acoes = fase === 'rejeitado' ? (
    <>
      <Button variant="ghost" onClick={onClose}>Fazer depois</Button>
      <Button onClick={() => { setFase('form'); setPasso(2); }}>Corrigir e enviar de novo</Button>
    </>
  ) : passo === 0 ? (
    <>
      <Button variant="ghost" onClick={onClose}>Fazer depois</Button>
      <Button disabled={!temCertificado} onClick={() => setPasso(1)}>Continuar</Button>
    </>
  ) : passo === 1 ? (
    <>
      <Button variant="ghost" onClick={() => setPasso(0)}>Voltar</Button>
      <Button onClick={continuarUso}>Continuar</Button>
    </>
  ) : (
    <>
      <Button variant="ghost" onClick={() => setPasso(1)}>Voltar</Button>
      <Button loading={enviando} loadingLabel="Enviando" onClick={enviar}>Enviar ao eSocial</Button>
    </>
  );

  const automaticos = [
    { title: 'Inscrição do empregador', content: `${mei ? 'CNPJ' : 'CPF'} do seu cadastro` },
    { title: 'Dados do empregador', content: `Nome, ${mei ? 'natureza jurídica, ' : ''}endereço e contato do seu cadastro` },
    ...(mei ? [{ title: 'Regime (MEI, Simples Nacional)', content: 'Vem da Receita Federal, pela consulta de CNPJ' }] : []),
    { title: 'Classificação tributária e faseamento', content: 'Definidos pelo seu perfil' },
    { title: 'Indicadores do empregador', content: 'Cooperativa, construtora, entidade educativa e outros: todos “Não”' },
    { title: 'Cota de pessoa com deficiência e de aprendiz', content: 'Não se aplica' },
  ];

  return (
    <Dialog
      open={open} onClose={onClose} size="md" sheet
      title="Vincular ao eSocial"
      subtitle={`Enviando para ${empregador}`}
      headerExtra={<Stepper steps={PASSOS} current={passo} errors={fase === 'rejeitado' ? [2] : undefined} />}
      actions={acoes}
    >
      <div className={styles.ajudaCorpo}>
        {fase === 'rejeitado' && (
          <div className={styles.esocialRejeitado}>
            <XCircle size={32} weight="fill" aria-hidden="true" />
            <h3 className={styles.ajudaTitulo}>O eSocial não aceitou o envio</h3>
            <p className={styles.ajudaTexto}>Motivo (exemplo): o CPF do empregador não confere com o da procuração.</p>
            <h4 className={styles.passoTitulo}>O que fazer</h4>
            <ul className={styles.ajudaLista}>
              <li>Confira os seus dados em Minha conta</li>
              <li>Volte, revise e envie de novo</li>
            </ul>
          </div>
        )}

        {fase === 'form' && passo === 0 && (
          <>
            <section>
              <h3 className={styles.ajudaTitulo}>Envie o certificado digital</h3>
              <p className={styles.ajudaTexto}>
                {mei
                  ? 'Para gerenciar seu empregado pelo OltPlan e enviar as informações ao eSocial, precisamos do certificado digital A1 do seu MEI (e-CNPJ). Você envia o arquivo uma vez só.'
                  : 'Para gerenciar seu empregado pelo OltPlan e enviar as informações ao eSocial, precisamos do seu certificado digital A1 de pessoa física (e-CPF). Você envia o arquivo uma vez só.'}
              </p>
            </section>
            <Feedback
              type="info" title="Um certificado para cada cadastro"
              message="O certificado do MEI (CNPJ) não vale para o empregador doméstico (CPF). Quem tem os dois envia um certificado para cada"
            />
            <div className={styles.certModal}>
              <CertificadoA1 inicial={temCertificado ? 'valido' : 'sem'} semTitulo onValido={() => definirCertificado(vinculo, true)} onContratar={() => { onClose(); ctx.ir('certificado'); }} />
            </div>
          </>
        )}

        {fase === 'form' && passo === 1 && (
          <section>
            <RadioButton
              name="esocial-uso" label="Você já usava o eSocial para este empregador?" value={usou} error={erro && !usou ? erro : undefined}
              onChange={(v) => { setUsou(v as 'sim' | 'nao'); setErro(''); }}
              options={[{ label: 'Não, é a primeira vez', value: 'nao' }, { label: 'Sim, já enviava por outro lugar', value: 'sim' }]}
            />
            {usou === 'sim' && (
              <div className={styles.ajudaAcao}>
                <DatePicker
                  label="Enviar a partir de" value={desde} error={erro && usou === 'sim' && !desde ? erro : undefined}
                  helperText="O que veio antes dessa data não é enviado de novo"
                  onChange={(v) => { setDesde(v); setErro(''); }}
                />
              </div>
            )}
          </section>
        )}

        {fase === 'form' && passo === 2 && (
          <>
            <section>
              <h3 className={styles.ajudaTitulo}>Confira antes de enviar</h3>
              <dl className={styles.calculo}>
                <div><dt>Empregador</dt><dd>{empregador}</dd></div>
                <div><dt>Envio por</dt><dd>{mei ? 'Certificado digital A1 (e-CNPJ)' : 'Certificado digital A1 (e-CPF)'}</dd></div>
                <div><dt>Ambiente</dt><dd>Oficial</dd></div>
                <div><dt>Já usava o eSocial</dt><dd>{usou === 'sim' ? `Sim, desde ${dataBr(desde)}` : 'Não'}</dd></div>
              </dl>
            </section>
            <section>
              <h3 className={styles.ajudaTitulo}>O que enviamos automaticamente</h3>
              <p className={styles.ajudaTexto}>Você não precisa preencher mais nada: estes dados vêm do seu cadastro e do seu perfil.</p>
              <Accordion plain items={[{ title: 'Ver o que será enviado', content: (
                <ul className={styles.ajudaLista}>{automaticos.map((a) => <li key={a.title}><strong>{a.title}:</strong> {a.content}</li>)}</ul>
              ) }]} />
            </section>
          </>
        )}
      </div>
    </Dialog>
  );
}
