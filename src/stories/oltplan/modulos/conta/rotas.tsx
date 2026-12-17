import type { Rotas } from '../tipos';
import { Assistente } from './Assistente';
import { Perfil } from './Perfil';
import { Senha } from './Senha';
import { Termos } from './Termos';

export const rotas: Rotas = {
  assistente: { ativo: 'assistente', render: (ctx) => <Assistente ctx={ctx} /> },
  perfil: { ativo: 'perfil', render: (ctx) => <Perfil ctx={ctx} /> },
  'perfil-senha': { ativo: 'perfil-senha', render: (ctx) => <Senha ctx={ctx} /> },
  termos: { ativo: 'termos', render: (ctx) => <Termos ctx={ctx} /> },
  'conta-excluir': { ativo: 'perfil', render: (ctx) => <Perfil ctx={ctx} estado="excluir" /> },
};
