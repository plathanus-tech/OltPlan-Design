import type { AdminRotas } from './tipos';
import { Painel } from './Painel';
import { ClienteDetalhe, Clientes } from './Clientes';
import { AssinaturaDetalhe, Assinaturas } from './Assinaturas';
import { PlanoForm, Planos } from './Planos';
import { CertificadoAdmin, ParceiroForm } from './Certificado';
import { ParceiroDetalhe } from './ParceiroDetalhe';
import { CategoriasFaq, Faq, FaqForm, TermosAdmin } from './Conteudo';
import { Parametros } from './Parametros';
import { ServicoNotaForm, ServicosNota } from './ServicosNota';
import { SenhaAdmin } from './Senha';

export const rotas: AdminRotas = {
  'admin-dashboard': { ativo: 'admin-dashboard', render: (c) => <Painel ctx={c} /> },
  'admin-clientes': { ativo: 'admin-clientes', render: (c) => <Clientes ctx={c} /> },
  'admin-cliente-detalhe': { ativo: 'admin-clientes', render: (c) => <ClienteDetalhe ctx={c} /> },
  'admin-planos': { ativo: 'admin-planos', render: (c) => <Planos ctx={c} /> },
  'admin-plano-editar': { ativo: 'admin-planos', render: (c) => <PlanoForm ctx={c} /> },
  'admin-assinaturas': { ativo: 'admin-assinaturas', render: (c) => <Assinaturas ctx={c} /> },
  'admin-assinatura-detalhe': { ativo: 'admin-assinaturas', render: (c) => <AssinaturaDetalhe ctx={c} /> },
  'admin-certificado': { ativo: 'admin-certificado', render: (c) => <CertificadoAdmin ctx={c} /> },
  'admin-parceiro-detalhe': { ativo: 'admin-certificado', render: (c) => <ParceiroDetalhe ctx={c} /> },
  'admin-parceiro-novo': { ativo: 'admin-certificado', render: (c) => <ParceiroForm ctx={c} /> },
  'admin-parceiro-editar': { ativo: 'admin-certificado', render: (c) => <ParceiroForm ctx={c} editar /> },
  'admin-faq': { ativo: 'admin-faq', render: (c) => <Faq ctx={c} /> },
  'admin-faq-novo': { ativo: 'admin-faq', render: (c) => <FaqForm ctx={c} /> },
  'admin-faq-editar': { ativo: 'admin-faq', render: (c) => <FaqForm ctx={c} editar /> },
  'admin-faq-categorias': { ativo: 'admin-faq-categorias', render: (c) => <CategoriasFaq ctx={c} /> },
  'admin-termos': { ativo: 'admin-termos', render: (c) => <TermosAdmin ctx={c} /> },
  'admin-servicos-nota': { ativo: 'admin-servicos-nota', render: (c) => <ServicosNota ctx={c} /> },
  'admin-servico-nota-novo': { ativo: 'admin-servicos-nota', render: (c) => <ServicoNotaForm ctx={c} /> },
  'admin-servico-nota-editar': { ativo: 'admin-servicos-nota', render: (c) => <ServicoNotaForm ctx={c} editar /> },
  'admin-parametros': { ativo: 'admin-parametros', render: (c) => <Parametros ctx={c} /> },
  'admin-senha': { ativo: 'admin-senha', render: (c) => <SenhaAdmin ctx={c} /> },
};
