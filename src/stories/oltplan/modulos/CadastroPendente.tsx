/**
 * Aviso de cadastro incompleto no ponto em que a função precisa dele ("pedimos quando uma função precisar").
 * Substitui a tela da função enquanto o grupo do cadastro complementar não estiver concluído.
 * Mesmo desenho do bloqueio "Falta o certificado digital": cartão com ícone, título, explicação e ações centralizadas.
 */
import type { ReactNode } from 'react';
import { Button, Card, EmptyState } from '../../../index';
import { PageHeader } from '../Shell';
import type { RotaCtx } from './tipos';
import styles from './CadastroPendente.module.css';

export function CadastroPendente({ ctx, titulo, icone, tituloAviso, descricao }: {
  ctx: RotaCtx; titulo: string; icone: ReactNode; tituloAviso: string; descricao: string;
}) {
  return (
    <>
      <PageHeader titulo={titulo} />
      <div className={styles.coluna}>
        <Card padding="lg">
          <EmptyState
            icon={icone} title={tituloAviso} description={descricao} headingLevel={2}
            action={(
              <div className={styles.acoesCentro}>
                <Button onClick={() => ctx.ir('cadastro')}>Completar cadastro</Button>
                <Button variant="ghost" onClick={() => ctx.ir('inicio')}>Agora não</Button>
              </div>
            )}
          />
        </Card>
      </div>
    </>
  );
}
