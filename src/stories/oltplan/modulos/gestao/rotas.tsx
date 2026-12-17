/** Rotas do módulo Gestão: Equipe/Folha de pagamento, Assinatura, Minha empresa e Certificado digital. */
import type { Rotas } from '../tipos';
import { ColaboradorDetalhe, Colaboradores, NovoColaborador } from './Colaboradores';
import { Folha } from './Folha';
import { Afastamento } from './Afastamento';
import { Desligamento } from './Desligamento';
import { FolhaGerar } from './FolhaGerar';
import { FolhaDetalhe } from './FolhaDetalhe';
import { FolhaEncerrar } from './FolhaEncerrar';
import { GuiasArea } from './GuiasArea';
import { GuiasEditar } from './GuiasEditar';
import { Assinatura, CartaoRota } from './Assinatura';
import { AssinaturaPlano } from './AssinaturaPlano';
import { Empresa } from './Empresa';
import { Certificado } from './Certificado';
import { passagemPerfis } from '../perfisConta';

export const rotas: Rotas = {
  colaboradores: { ativo: 'colaboradores', render: (ctx) => <Colaboradores ctx={ctx} /> },
  'colaborador-novo': { ativo: 'colaboradores', render: (ctx) => <NovoColaborador ctx={ctx} /> },
  'colaborador-detalhe': { ativo: 'colaboradores', render: (ctx) => <ColaboradorDetalhe ctx={ctx} /> },
  'colaborador-afastamento': { ativo: 'colaboradores', render: (ctx) => <Afastamento ctx={ctx} /> },
  'colaborador-desligamento': { ativo: 'colaboradores', render: (ctx) => <Desligamento ctx={ctx} /> },
  folha: { ativo: 'folha', render: (ctx) => <Folha ctx={ctx} /> },
  'folha-detalhe': { ativo: 'folha', render: (ctx) => <FolhaDetalhe ctx={ctx} /> },
  'folha-encerrar': { ativo: 'folha', render: (ctx) => <FolhaEncerrar ctx={ctx} /> },
  'folha-gerar': { ativo: 'folha', render: (ctx) => <FolhaGerar ctx={ctx} /> },
  guias: { ativo: 'guias', render: (ctx) => <GuiasArea ctx={ctx} /> },
  'guias-editar': { ativo: 'guias', render: (ctx) => <GuiasEditar ctx={ctx} /> },
  assinatura: { ativo: 'assinatura', render: (ctx) => <Assinatura ctx={ctx} /> },
  'assinatura-cartao': { ativo: 'assinatura', render: (ctx) => <CartaoRota ctx={ctx} /> },
  'assinatura-reativar': { ativo: 'assinatura', render: (ctx) => <AssinaturaPlano ctx={ctx} modo="reativar" /> },
  'assinatura-plano': { ativo: 'assinatura', render: (ctx) => <AssinaturaPlano ctx={ctx} /> },
  /** Vem de Meu perfil › Alterar meus perfis: mesmo fluxo de mudança de plano, só com os planos que atendem os perfis escolhidos. */
  'assinatura-plano-perfil': { ativo: 'perfil', render: (ctx) => <AssinaturaPlano ctx={ctx} modo="perfil" alvo={passagemPerfis.alvo} /> },
  'assinatura-bloqueada': { ativo: 'assinatura', render: (ctx) => <Assinatura ctx={ctx} estado="bloqueada" modalBloqueio /> },
  empresa: { ativo: 'empresa', render: (ctx) => <Empresa ctx={ctx} /> },
  certificado: { ativo: 'certificado', render: (ctx) => <Certificado ctx={ctx} /> },
};
