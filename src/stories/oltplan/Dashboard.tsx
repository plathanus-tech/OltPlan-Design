/**
 * Início do cliente: faturamento, limite do MEI, resumo das notas e atalhos.
 * Os números são fictícios (ver notas para o time de desenvolvimento no protótipo).
 */
import { Bell, CaretRight, CurrencyCircleDollar, FileText, Receipt, Sparkle, UserPlus } from '@phosphor-icons/react';
import { ReactNode, useRef, useState } from 'react';
import { Badge, Button, Card, Feedback, Popover, Progress, Table } from '../../index';
import { EstadoGrupo, Grupo, GrupoId } from './Complementar';
import { useCompacto } from './Shell';
import { CartaoInfo, LinhaTitulo, LinhaValor, ListaRegistros, Meta, Metas, TituloLista } from './modulos/ListaCards';
import lista from './modulos/ListaCards.module.css';
import { LIMITE_ANUAL_MEI, USUARIO, brl } from './mock';
import { CartaoFaturamento, CartaoOrcamentosAprovados, RESUMO } from './modulos/financeiro/CartoesResumo';
import { avisoDoLimite } from './modulos/financeiro/limiteMei';
import { PainelNotificacoes } from './modulos/notificacoes/Notificacoes';
import styles from './Dashboard.module.css';

function Tile({ icon, label, onClick, badge }: { icon: ReactNode; label: string; onClick: () => void; badge?: string }) {
  return (
    <li>
      <button type="button" className={styles.tile} onClick={onClick}>
        <span className={styles.tileIcone}>{icon}</span>
        <span className={styles.tileTexto}>{label}</span>
        {badge && <span className={styles.tileBadge}><Badge status="warning">{badge}</Badge></span>}
      </button>
    </li>
  );
}

/** SIMULAÇÃO: vencimentos fictícios do empregador. */
const VENCIMENTOS = [
  { guia: 'DAE (eSocial Doméstico) · competência 11/2026', vencimento: '20/12/2026', valorTexto: brl(480.4), situacao: 'aberta' },
];

export interface DashboardProps {
  /** Só MEI vê faturamento, limite e notas. Empregador vê folha e guias. */
  mei?: boolean;
  onNavigate?: (id: string) => void;
  /** Grupos do cadastro complementar e quais já foram concluídos. Sem `grupos`, o cartão não aparece. */
  grupos?: Grupo[];
  feitos?: GrupoId[];
}

export function Dashboard({ mei = true, onNavigate, grupos, feitos = [] }: DashboardProps) {
  const celular = useCompacto();
  const faltam = grupos?.filter((g) => !feitos.includes(g.id)) ?? [];
  const pct = Math.round((RESUMO.ano / LIMITE_ANUAL_MEI) * 100);
  const avisoLimite = avisoDoLimite(RESUMO.ano);
  const ir = (id: string) => () => onNavigate?.(id);
  // Desktop: o sino abre um painel de notificações; no celular ele leva à página (o sino do cabeçalho do app).
  const [sinoAberto, setSinoAberto] = useState(false);
  const sinoRef = useRef<HTMLSpanElement>(null);

  const avisos = (
    <>
      {grupos && faltam.length > 0 && (
        <div className={styles.aviso}>
          <Card
            title="Complete seu cadastro"
            subtitle="Sem pressa: você já pode usar o app. Pedimos estas informações quando uma função precisar"
            footer={<div className={styles.rodapeEsq}><Button className={styles.larguraCelular} onClick={ir('cadastro')}>Continuar cadastro</Button></div>}
          >
            <div className={styles.cadastro}>
              <Progress label="Cadastro" status="neutral" value={grupos.length - faltam.length} max={grupos.length} valueText={`${grupos.length - faltam.length} de ${grupos.length} grupos concluídos`} />
              <ul className={styles.gruposLista}>
                {grupos.map((g) => (
                  <li key={g.id}><span>{g.titulo}</span><EstadoGrupo grupo={g} feito={feitos.includes(g.id)} /></li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      )}

      {mei && pct >= 90 && avisoLimite && (
        <div className={styles.aviso}>
          <Feedback
            type={avisoLimite.tipo} title={avisoLimite.titulo} message={avisoLimite.mensagem}
            link={{ label: 'Ver faturamento e limite', onClick: ir('faturamento') }}
          />
        </div>
      )}

    </>
  );

  const assistente = (
    <section className={styles.assistente} aria-label="Assistente">
      <button type="button" className={styles.pergunta} onClick={() => onNavigate?.('assistente')}>
        <span className={styles.perguntaIcone}><Sparkle size={24} weight="fill" aria-hidden="true" /></span>
        <span className={styles.perguntaTextos}>
          <span className={styles.perguntaTitulo}>Assistente OltPlan</span>
          <span className={styles.perguntaApoio}>Como posso te ajudar hoje?</span>
        </span>
      </button>
    </section>
  );

  const cabecalho = (
    <header className={styles.topo}>
      <div>
        <h1 className={styles.saudacao}>Olá, {USUARIO.name.split(' ')[0]}</h1>
        <p className={styles.dataTexto}>Confira um resumo desse mês</p>
      </div>
      <span ref={sinoRef} className={styles.sino}>
        <Button variant="ghost" iconOnly aria-label="Notificações (5 novas)" aria-haspopup="true" aria-expanded={sinoAberto} iconLeft={<Bell size={24} />} onClick={() => setSinoAberto((v) => !v)} />
        <Popover open={sinoAberto} onClose={() => setSinoAberto(false)} anchorRef={sinoRef} label="Notificações">
          <PainelNotificacoes mei={mei} ir={(id) => { setSinoAberto(false); onNavigate?.(id); }} />
        </Popover>
      </span>
    </header>
  );

  return (
    <>
      {!mei && cabecalho}

      {!mei && assistente}

      {!mei && avisos}

      {mei ? (
        <>
          {cabecalho}

{assistente}
          <ul className={styles.tiles} aria-label="Atalhos">
            <Tile icon={<FileText size={24} />} label="Novo orçamento" onClick={ir('orcamento-novo')} />
            <Tile icon={<UserPlus size={24} />} label="Novo cliente" onClick={ir('cliente-novo')} />
            <Tile icon={<CurrencyCircleDollar size={24} />} label="Débitos" onClick={ir('debitos')} />
          </ul>

          {avisos}

          <div className={styles.cartoes}>
            <CartaoFaturamento onPeriodo={ir('faturamento')} />

            <Card title={<span className={styles.tituloIcone}><FileText size={24} aria-hidden="true" />Notas fiscais</span>} headingLevel={2} actions={<button type="button" className={styles.periodo} onClick={ir('notas')}>Este mês<CaretRight size={16} aria-hidden="true" /></button>}>
              <dl className={`${styles.duas} ${styles.colado}`}>
                <div><dd className={styles.numeroMedio}>{RESUMO.notasEmitidas}</dd><dt>Notas emitidas</dt></div>
                <div><dd className={styles.numeroMedio}>{brl(RESUMO.notasTotal)}</dd><dt>Valor total</dt></div>
              </dl>
            </Card>

            <CartaoOrcamentosAprovados onPeriodo={ir('orcamentos')} />
          </div>

        </>
      ) : (
        <>
          <div className={styles.atalhos}>
            <Button variant="secondary" iconLeft={<UserPlus size={20} />} onClick={ir('colaboradores')}>Cadastrar colaborador</Button>
            <Button variant="secondary" iconLeft={<Receipt size={20} />} onClick={ir('folha')}>Gerar folha do mês</Button>
          </div>
          {celular ? (
            <div>
              <TituloLista titulo="Próximos vencimentos" />
              <ListaRegistros label="Próximos vencimentos">
                {VENCIMENTOS.map((v) => (
                  <CartaoInfo key={v.guia}>
                    <LinhaTitulo titulo={v.guia} />
                    <span className={lista.grupo}>
                      <LinhaValor valor={v.valorTexto} />
                      <span><Badge status="warning">Em aberto</Badge></span>
                    </span>
                    <Metas><Meta rotulo="Vencimento" valor={v.vencimento} /></Metas>
                  </CartaoInfo>
                ))}
              </ListaRegistros>
              <Button variant="ghost" size="sm" onClick={ir('guias')}>Ver guias</Button>
            </div>
          ) : (
          <Table
            title="Próximos vencimentos"
                        columns={[
              { key: 'guia', label: 'Guia', card: 'title' },
              { key: 'vencimento', label: 'Vencimento' },
              { key: 'valorTexto', label: 'Valor', align: 'right' },
              { key: 'situacao', label: 'Situação', type: 'badge', statusMap: { aberta: { label: 'Em aberto', status: 'warning' } } },
            ]}
            rows={VENCIMENTOS}
            actions={<Button variant="ghost" size="sm" onClick={ir('guias')}>Ver guias</Button>}
          />
          )}
        </>
      )}
    </>
  );
}
