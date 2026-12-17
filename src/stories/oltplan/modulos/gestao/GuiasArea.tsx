/**
 * Equipe → Guias, organizada por tipo de guia: DAE (a consulta de guias que já existia, incorporada sem mudanças) e FGTS Digital (débitos rescisórios).
 * Quais abas aparecem depende do perfil e de a pessoa já ter cadastrado colaborador (ativo ou não: quem já teve mantém o histórico de guias):
 * MEI com funcionário vê as abas DAE e FGTS Digital; empregador doméstico com empregado vê só o DAE, sem abas (o FGTS dele vai no DAE); sem colaborador, a área explica e leva ao cadastro.
 * A tela acompanha o cadastro e o desligamento de colaboradores sem nenhuma configuração.
 */
import { useState } from 'react';
import { Users } from '@phosphor-icons/react';
import { Button, Card, EmptyState, Tab } from '../../../../index';
import styles from './Gestao.module.css';
import { PageHeader } from '../../Shell';
import type { RotaCtx } from '../tipos';
import { Dctfweb, type EstadoDctfweb } from '../financeiro/Dctfweb';
import { memoriaGuias, type Variante } from '../financeiro/dctfwebDados';
import { FgtsDigital, type EstadoFgts } from './FgtsDigital';
import { Guias, type EstadoGuias } from './Guias';
import { colaboradoresDoPerfil, useSituacoes } from './mock';

export function GuiasArea({ ctx, abaInicial = 'dae', estadoDae = 'padrao', fgts = 'auto', dctf }: {
  ctx: RotaCtx; abaInicial?: 'dae' | 'dctfweb' | 'fgts'; estadoDae?: EstadoGuias; fgts?: EstadoFgts; dctf?: { estado?: EstadoDctfweb; variante?: Variante };
}) {
  useSituacoes(); // refaz a tela quando um colaborador é cadastrado ou desligado
  const mei = ctx.perfis.includes('mei') && colaboradoresDoPerfil(['mei']).length > 0;
  const domestico = ctx.perfis.includes('empregador') && colaboradoresDoPerfil(['empregador']).length > 0;
  // Ao voltar do detalhe de uma declaração, reabre a aba DCTFWeb
  const [inicialId] = useState(() => { const m = memoriaGuias.aba; memoriaGuias.aba = null; return m ?? abaInicial; });

  if (!mei && !domestico) {
    const ehMei = ctx.perfis.includes('mei');
    return (
      <>
        <PageHeader titulo="Guias" />
        <Card padding="lg" className={styles.vazioAcaoCheia}>
          <EmptyState
            icon={<Users size={32} />}
            title={ehMei ? 'As guias ficam disponíveis quando você tiver um funcionário cadastrado' : 'Cadastre seu primeiro empregado para acessar as guias'}
            description={ehMei
              ? 'Cadastre seu primeiro funcionário para acompanhar as guias do eSocial e os recolhimentos trabalhistas diretamente pelo OltPlan.'
              : 'Depois de cadastrar seu empregado, você poderá acompanhar e emitir as guias de recolhimento do eSocial diretamente pelo OltPlan.'}
            action={<Button onClick={() => ctx.ir('colaborador-novo')}>{ehMei ? 'Cadastrar funcionário' : 'Cadastrar empregado'}</Button>}
          />
        </Card>
      </>
    );
  }

  // O DAE usa só os empregadores que já têm colaborador: o vínculo sem cadastro não gera guia
  const ctxDae: RotaCtx = { ...ctx, perfis: [...(mei ? ['mei' as const] : []), ...(domestico ? ['empregador' as const] : [])] };
  const abas = [
    { id: 'dae', label: 'DAE', content: <Guias ctx={ctxDae} estado={estadoDae} embutido /> },
    ...(mei ? [{ id: 'dctfweb', label: 'DCTFWeb', content: <Dctfweb ctx={ctx} embutido estado={dctf?.estado} variante={dctf?.variante} /> }] : []),
    ...(mei ? [{ id: 'fgts', label: 'FGTS Digital', content: <FgtsDigital ctx={ctx} estado={fgts} /> }] : []),
  ];
  // Só DAE (empregador doméstico): sem abas, porque não há outro tipo de guia para escolher
  if (abas.length === 1) {
    return (
      <>
        <PageHeader titulo="Guias" apoio="O DAE mensal do eSocial Doméstico" />
        {abas[0].content}
      </>
    );
  }
  return (
    <>
      <PageHeader titulo="Guias" apoio={mei ? 'O DAE mensal do eSocial, a DCTFWeb gerada a partir da folha e os débitos rescisórios do FGTS Digital' : 'O DAE mensal do eSocial Doméstico'} />
      <Tab
        key={abas.map((a) => a.id).join()} aria-label="Tipo de guia" defaultIndex={Math.max(0, abas.findIndex((a) => a.id === inicialId))}
        tabs={abas.map(({ label, content }) => ({ label, content }))}
      />
    </>
  );
}
