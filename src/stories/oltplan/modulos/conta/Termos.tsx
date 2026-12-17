/** Termos de uso e Política de privacidade (RF1303): página estática, com abas e o texto inteiro direto na tela. */
import { useState } from 'react';
import { Button, Feedback, RichTextView, Skeleton, SkeletonGroup, Stack, Tab } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { TEXTOS_LEGAIS } from '../textosLegais';
import styles from './Conta.module.css';

export type EstadoTermos = 'padrao' | 'carregando' | 'erro';

/** O texto vem formatado do Admin (RichTextEditor) e aparece com a mesma tipografia. */
const doc = (html: string) => (
  <Stack gap="md">
    <p className={styles.atualizado}>Atualizado em {TEXTOS_LEGAIS.atualizado}</p>
    <RichTextView html={html} />
  </Stack>
);

export function Termos({ estado = 'padrao', aba = 0 }: { ctx?: RotaCtx; estado?: EstadoTermos; aba?: 0 | 1 }) {
  const [erro, setErro] = useState(estado === 'erro');
  return (
    <>
      <PageHeader titulo="Termos e privacidade" apoio="Leia como o OltPlan funciona e como cuida dos seus dados" />
      <div className={styles.coluna}>
        {estado === 'carregando' ? (
          <SkeletonGroup label="Carregando o texto">
            <div className={styles.carregando}>
              <Skeleton variant="rect" height={48} radius="md" />
              <Skeleton variant="text" lines={6} />
            </div>
          </SkeletonGroup>
        ) : erro ? (
          <Stack gap="md">
            <Feedback type="error" title="Não foi possível carregar o texto" message="Confira sua conexão e tente de novo." />
            <div><Button variant="secondary" onClick={() => setErro(false)}>Tentar de novo</Button></div>
          </Stack>
        ) : (
          <Tab
            aria-label="Documentos legais" defaultIndex={aba}
            tabs={[
              { label: 'Termos de uso', content: doc(TEXTOS_LEGAIS.termos) },
              { label: 'Política de privacidade', content: doc(TEXTOS_LEGAIS.privacidade) },
            ]}
          />
        )}
      </div>
    </>
  );
}
