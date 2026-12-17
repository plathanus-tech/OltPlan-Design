/**
 * Faturamento e limite do MEI: os mesmos cartões do Início (faturamento com limite anual e orçamentos aprovados)
 * e um extrato no desenho da lista de Orçamentos.
 */
import { useState } from 'react';
import { MagnifyingGlass, Prohibit, SealCheck, Wallet } from '@phosphor-icons/react';
import { Card, DatePicker, Dropdown, EmptyState, Feedback, Input, SkeletonGroup, Skeleton, Stack, Table } from '../../../../index';
import { PageHeader, useCompacto } from '../../Shell';
import lista from '../ListaCards.module.css';
import { CartaoRegistro, EsqueletoRegistros, FiltrosLista, LinhaTitulo, LinhaValor, ListaRegistros, Meta, Metas, TituloLista } from '../ListaCards';

import { brl } from '../../mock';
import { ORCAMENTOS, fluxo, valorDe } from '../vendas/mock';
import type { RotaCtx } from '../tipos';
import { ACUMULADO } from './dados';
import { SERIE, avisoDoLimite } from './limiteMei';
import { ProjecaoLimite } from './ProjecaoLimite';
import { CartaoFaturamento, CartaoOrcamentosAprovados } from './CartoesResumo';
import styles from './Financeiro.module.css';

export type EstadoFaturamento = 'padrao' | 'abaixo-70' | 'acima-90' | 'acima-100' | 'acima-120' | 'vazio' | 'carregando' | 'erro';

/** "02/12/2026 às 10:05" → "2026-12-02" (para filtrar por período). */
const isoDe = (quando: string) => `${quando.slice(6, 10)}-${quando.slice(3, 5)}-${quando.slice(0, 2)}`;

/** SIMULAÇÃO: extrato = orçamentos aprovados, com ou sem emissão de nota (mesma fonte da lista de Orçamentos). */
const EXTRATO = ORCAMENTOS
  .filter((o) => o.status === 'aprovado')
  .map((o) => {
    const aprovado = o.historico.find((h) => h.status === 'aprovado');
    return { id: o.id, numero: o.numero, cliente: o.cliente, data: aprovado ? isoDe(aprovado.quando) : '', valor: valorDe(o), nf: o.nf };
  })
  .sort((a, b) => b.data.localeCompare(a.data));

/** Mesmo ícone e texto do cartão "Orçamentos aprovados" do Início. */
const SituacaoNota = ({ nf }: { nf: boolean }) => (
  <span className={styles.nfLinha}>{nf ? <SealCheck size={16} aria-hidden="true" /> : <Prohibit size={16} aria-hidden="true" />}{nf ? 'Com emissão de nota' : 'Sem solicitação de nota'}</span>
);

export function Faturamento({ ctx, estado = 'padrao' }: { ctx: RotaCtx; estado?: EstadoFaturamento }) {
  const celular = useCompacto();
  const [busca, setBusca] = useState('');
  const [cliente, setCliente] = useState('todos');
  const [periodo, setPeriodo] = useState<{ start: string; end: string }>({ start: '', end: '' });

  const acumulado = estado === 'abaixo-70' ? ACUMULADO.baixo : estado === 'acima-90' ? ACUMULADO.critico : estado === 'acima-100' ? ACUMULADO.acima100 : estado === 'acima-120' ? ACUMULADO.acima120 : estado === 'vazio' ? 0 : ACUMULADO.atencao;
  const meses = estado === 'abaixo-70' ? SERIE.baixo : estado === 'acima-90' ? SERIE.critico : estado === 'acima-100' ? SERIE.acima100 : estado === 'acima-120' ? SERIE.acima120 : SERIE.atencao;
  const aviso = avisoDoLimite(acumulado);
  const carregando = estado === 'carregando';

  const clientes = ['todos', ...Array.from(new Set(EXTRATO.map((r) => r.cliente)))];
  const q = busca.trim().toLowerCase();
  const linhas = (estado === 'vazio' ? [] : EXTRATO)
    .filter((r) => !q || r.numero.toLowerCase().includes(q) || r.cliente.toLowerCase().includes(q))
    .filter((r) => cliente === 'todos' || r.cliente === cliente)
    .filter((r) => (!periodo.start || r.data >= periodo.start) && (!periodo.end || r.data <= periodo.end))
    .map((r) => ({ ...r, dataTexto: `${r.data.slice(8, 10)}/${r.data.slice(5, 7)}/${r.data.slice(0, 4)}`, valorTexto: brl(r.valor), nfTexto: r.nf ? 'Com emissão de nota' : 'Sem solicitação de nota' }));
  const resumo = {
    qtd: estado === 'vazio' ? 0 : EXTRATO.length,
    total: estado === 'vazio' ? 0 : EXTRATO.reduce((s, r) => s + r.valor, 0),
    comNota: estado === 'vazio' ? 0 : EXTRATO.filter((r) => r.nf).reduce((s, r) => s + r.valor, 0),
    semNota: estado === 'vazio' ? 0 : EXTRATO.filter((r) => !r.nf).reduce((s, r) => s + r.valor, 0),
  };
  /** Abre o orçamento aprovado (mesma tela da lista de Orçamentos). */
  const abrir = (id: string) => { fluxo.detalheId = id; ctx.ir('orcamento-detalhe'); };
  const filtros = (cliente !== 'todos' ? 1 : 0) + (periodo.start ? 1 : 0);
  const limpar = () => { setBusca(''); setCliente('todos'); setPeriodo({ start: '', end: '' }); };

  return (
    <>
      <PageHeader titulo="Faturamento e limite" apoio="Acompanhe quanto você já faturou no ano em relação ao limite do MEI" />

      {estado === 'erro' ? (
        <Feedback type="error" title="Não conseguimos carregar o faturamento" message="Tente de novo em instantes. Seus registros continuam guardados." link={{ label: 'Tentar de novo', onClick: () => ctx.ir('faturamento') }} />
      ) : (
        <div className={styles.larga}>
          {!carregando && aviso && (
            <Feedback
              type={aviso.tipo} title={aviso.titulo} message={aviso.mensagem}
              link={aviso.assistente ? { label: 'Tirar dúvidas com o Assistente', onClick: () => ctx.ir('assistente') } : undefined}
            />
          )}

          {carregando ? (
            <Card title="Faturamento" padding="lg">
              <SkeletonGroup label="Carregando indicadores"><Stack gap="md"><Skeleton variant="rect" height={16} /><Skeleton variant="text" lines={2} /></Stack></SkeletonGroup>
            </Card>
          ) : (
            <>
              <CartaoFaturamento anual ano={acumulado} />
              <CartaoOrcamentosAprovados anual resumo={resumo} />
              {estado !== 'vazio' && <ProjecaoLimite meses={meses} />}
            </>
          )}

          {celular ? (
            <div>
              <TituloLista titulo="Valores aprovados" apoio="Consulte os valores aprovados ao longo do ano, com ou sem emissão de nota fiscal." />
              {carregando ? <EsqueletoRegistros quantidade={4} label="Carregando valores aprovados" /> : estado === 'vazio' ? (
                <EmptyState variant="no-records" icon={<Wallet size={40} />} title="Nenhum valor aprovado ainda" description="Os orçamentos que você aprovar entram aqui sozinhos." />
              ) : (
                <>
                  <FiltrosLista
                    ativos={filtros} onLimpar={limpar} contagem={`${linhas.length} ${linhas.length === 1 ? 'registro' : 'registros'}`}
                    busca={<Input type="search" aria-label="Buscar por cliente ou número" placeholder="Buscar valor aprovado" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => setBusca(e.target.value)} />}
                  >
                    <Dropdown label="Cliente" value={cliente} onChange={setCliente} options={clientes.map((c) => ({ value: c, label: c === 'todos' ? 'Todos os clientes' : c }))} />
                    <DatePicker label="Período" mode="range" value={periodo} onChange={setPeriodo} />
                  </FiltrosLista>
                  {linhas.length === 0 ? <EmptyState variant="no-results" onClearFilters={limpar} /> : (
                    <ListaRegistros label="Valores aprovados">
                      {linhas.map((l) => (
                        <CartaoRegistro key={l.id} href={`#orcamento-${l.numero}`} onAbrir={() => abrir(l.id)}>
                          <LinhaTitulo titulo={l.cliente} />
                          <LinhaValor valor={l.valorTexto} />
                          <Metas><Meta rotulo="Nº" valor={l.numero} /><Meta rotulo="Aprovação" valor={l.dataTexto} /><span className={`${lista.meta} ${styles.metaCheia}`}><SituacaoNota nf={l.nf} /></span></Metas>
                        </CartaoRegistro>
                      ))}
                    </ListaRegistros>
                  )}
                </>
              )}
            </div>
          ) : (
            <Table
              title="Valores aprovados" subtitle="Consulte os valores aprovados ao longo do ano, com ou sem emissão de nota fiscal."
              loading={carregando}
              columns={[
                { key: 'numero', label: 'Nº', type: 'link', width: '6rem', onLinkClick: (r) => abrir(r.id), getHref: (r) => `#orcamento-${r.numero}` },
                { key: 'cliente', label: 'Cliente', card: 'title' },
                { key: 'dataTexto', label: 'Aprovação' },
                { key: 'valorTexto', label: 'Valor', align: 'right' },
                { key: 'nf', label: 'Nota fiscal', render: (v) => <SituacaoNota nf={Boolean(v)} /> },
              ]}
              rows={linhas}
              emptyVariant={estado === 'vazio' ? 'no-records' : 'no-results'}
              empty={estado === 'vazio' ? {
                icon: <Wallet size={40} />, title: 'Nenhum valor aprovado ainda',
                description: 'Os orçamentos que você aprovar entram aqui sozinhos.',
              } : undefined}
              onClearFilters={limpar}
              activeFilters={filtros}
              search={(
                <Input type="search" aria-label="Buscar por cliente ou número" placeholder="Buscar valor aprovado" iconLeft={<MagnifyingGlass size={20} />} value={busca} onChange={(e) => setBusca(e.target.value)} />
              )}
              filters={[
                {
                  id: 'cliente', label: 'Cliente',
                  control: (p) => <Dropdown {...p} value={cliente} onChange={setCliente} options={clientes.map((c) => ({ value: c, label: c === 'todos' ? 'Todos os clientes' : c }))} />,
                },
                { id: 'periodo', label: 'Período', control: (p) => <DatePicker {...p} mode="range" value={periodo} onChange={setPeriodo} /> },
              ]}
            />
          )}
        </div>
      )}
    </>
  );
}
