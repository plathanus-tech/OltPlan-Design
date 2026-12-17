import type { Rotas } from '../tipos';
import { DctfwebDetalhe } from './Dctfweb';
import { Debitos } from './Debitos';
import { Faturamento } from './Faturamento';
import { NotaDetalhe, Notas } from './NotasTelas';
import { NotaNova } from './NotaNova';

export const rotas: Rotas = {
  notas: { ativo: 'notas', render: (ctx) => <Notas ctx={ctx} /> },
  'nota-nova': { ativo: 'notas', render: (ctx) => <NotaNova ctx={ctx} /> },
  'nota-nova-orcamento': { ativo: 'notas', render: (ctx) => <NotaNova ctx={ctx} estado="orcamento" /> },
  'nota-detalhe': { ativo: 'notas', render: (ctx) => <NotaDetalhe ctx={ctx} /> },
  'dctfweb-detalhe': { ativo: 'guias', render: (ctx) => <DctfwebDetalhe ctx={ctx} /> },
  faturamento: { ativo: 'faturamento', render: (ctx) => <Faturamento ctx={ctx} /> },
  debitos: { ativo: 'debitos', render: (ctx) => <Debitos ctx={ctx} estado="sem-debito" /> },
};

