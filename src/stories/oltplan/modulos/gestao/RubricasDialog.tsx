/** Modal para escolher rubricas (vencimentos ou descontos) e acrescentar na remuneração do mês. */
import { useEffect, useMemo, useState } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { Button, Checkbox, Dialog, EmptyState, Input, Pagination } from '../../../../index';
import { InfoPopover } from '../InfoPopover';
import { RUBRICAS, type Rubrica } from './rubricas';
import styles from './Gestao.module.css';

const POR_PAGINA = 7;
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const TEXTO_DIALOG = {
  vencimento: { titulo: 'Adicionar outros vencimentos/pagamentos', busca: 'Buscar vencimento ou pagamento' },
  desconto: { titulo: 'Adicionar outros descontos', busca: 'Buscar desconto' },
} as const;

export function RubricasDialog({ aberto, tipo, jaIncluidas, buscaInicial = '', onClose, onAdicionar }: {
  aberto: boolean; tipo: 'vencimento' | 'desconto'; /** Códigos já na remuneração (não aparecem de novo). */ jaIncluidas: string[]; buscaInicial?: string;
  onClose: () => void; onAdicionar: (rubricas: Rubrica[]) => void;
}) {
  const [busca, setBusca] = useState(buscaInicial);
  const [pagina, setPagina] = useState(1);
  const [marcadas, setMarcadas] = useState<string[]>([]);
  // Cada abertura começa limpa
  useEffect(() => { if (aberto) { setBusca(buscaInicial); setPagina(1); setMarcadas([]); } }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps

  const disponiveis = useMemo(() => RUBRICAS.filter((r) => r.tipo === tipo && !jaIncluidas.includes(r.codigo)).sort((x, y) => x.nome.localeCompare(y.nome, 'pt-BR', { sensitivity: 'base' })), [tipo, jaIncluidas]);
  const filtradas = useMemo(() => {
    const q = norm(busca.trim());
    return q ? disponiveis.filter((r) => norm(`${r.nome} ${r.codigo}`).includes(q)) : disponiveis;
  }, [disponiveis, busca]);
  const paginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const alternar = (cod: string) => setMarcadas((m) => (m.includes(cod) ? m.filter((c) => c !== cod) : [...m, cod]));
  const texto = TEXTO_DIALOG[tipo];

  return (
    <Dialog
      open={aberto} onClose={onClose} title={texto.titulo} size="lg" sheet
      subtitle="Selecione as rubricas que deseja incluir na remuneração e clique em Adicionar. Use a busca para filtrar"
      actions={(
        <>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button disabled={marcadas.length === 0} onClick={() => onAdicionar(RUBRICAS.filter((r) => marcadas.includes(r.codigo)))}>
            {marcadas.length > 0 ? `Adicionar (${marcadas.length})` : 'Adicionar'}
          </Button>
        </>
      )}
    >
      <div className={styles.rubricasCorpo}>
        <Input
          label={texto.busca} type="search" placeholder="Busque a rubrica" iconLeft={<MagnifyingGlass size={20} />}
          value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
        />
        {filtradas.length === 0 ? (
          <EmptyState variant="no-results" title="Nenhuma rubrica encontrada" description="Tente buscar por outro nome ou código" headingLevel={3} />
        ) : (
          <>
            <ul className={styles.rubricasLista} aria-label={texto.titulo}>
              {visiveis.map((r) => (
                <li key={r.codigo} className={styles.rubricaOpcao}>
                  <Checkbox
                    label={<span className={styles.rubricaNome}>{r.nome} <span className={styles.rubricaCodigo}>[{r.codigo}]</span></span>}
                    checked={marcadas.includes(r.codigo)} onChange={() => alternar(r.codigo)}
                  />
                  <InfoPopover nome={r.nome}>{r.info}</InfoPopover>
                </li>
              ))}
            </ul>
            {paginas > 1 && <div className={styles.rubricasPaginas}><Pagination page={pagina} pageCount={paginas} onPageChange={setPagina} /></div>}
          </>
        )}
      </div>
    </Dialog>
  );
}
