/**
 * Telas de entrada das áreas do app (celular): Fiscal, Equipe e Mais. Cada uma é uma tela própria (não um popover)
 * que reúne os acessos da área. Só existem onde a área tem mais de uma funcionalidade: Início e Orçamentos abrem direto.
 * Composição de tela com a lista de cartões do app (sem componente novo na Base).
 */
import { ReactNode, useState } from 'react';
import {
  AddressBook, Buildings, FileText, Certificate, ChartBar, Coins, CreditCard, LockKey, PaperPlaneTilt, Receipt, ShieldCheck, SignOut, Sparkle, Sun, Moon,
  UserCircle, Users, Wallet, Wrench,
} from '@phosphor-icons/react';
import { Button } from '../../../../index';
import { PageHeader } from '../../Shell';
import type { Perfil } from '../../mock';
import type { RotaCtx } from '../tipos';
import { CartaoRegistro, LinhaApoio, LinhaTitulo, ListaRegistros, TituloLista } from '../ListaCards';
import styles from './Hubs.module.css';

interface Acesso { id: string; rotulo: string; apoio: string; icone: ReactNode }
interface Grupo { titulo?: string; apoio?: string; itens: Acesso[] }

const ic = (el: ReactNode) => el;
const ACESSO = {
  notas: { id: 'notas', rotulo: 'Notas fiscais', apoio: 'Emita e consulte suas notas.', icone: ic(<Receipt size={24} />) },
  dctfweb: { id: 'dctfweb', rotulo: 'DCTFWeb', apoio: 'Declarações geradas a partir da folha e débitos previdenciários.', icone: ic(<FileText size={24} />) },
  faturamento: { id: 'faturamento', rotulo: 'Faturamento e limite', apoio: 'Quanto você já faturou no ano em relação ao limite do MEI.', icone: ic(<ChartBar size={24} />) },
  debitos: { id: 'debitos', rotulo: 'Débitos', apoio: 'Débitos na Receita Federal e na Dívida Ativa da União.', icone: ic(<Coins size={24} />) },
  colaboradores: { id: 'colaboradores', rotulo: 'Colaboradores', apoio: 'Quem trabalha com você.', icone: ic(<Users size={24} />) },
  folha: { id: 'folha', rotulo: 'Folha de pagamento', apoio: 'Remuneração de cada mês e recibos para baixar.', icone: ic(<Wallet size={24} />) },
  guias: { id: 'guias', rotulo: 'Guias', apoio: 'Emita as guias dos encargos e consulte as que já foram pagas.', icone: ic(<PaperPlaneTilt size={24} />) },
  clientes: { id: 'clientes', rotulo: 'Clientes', apoio: 'Os clientes dos seus orçamentos e notas.', icone: ic(<AddressBook size={24} />) },
  servicos: { id: 'servicos', rotulo: 'Serviços', apoio: 'O que você oferece, com o valor de referência.', icone: ic(<Wrench size={24} />) },
  assistente: { id: 'assistente', rotulo: 'Assistente', apoio: 'Converse e tire dúvidas pelo sistema.', icone: ic(<Sparkle size={24} />) },
  certificado: { id: 'certificado', rotulo: 'Certificado digital', apoio: 'O arquivo que autoriza o envio de dados ao governo.', icone: ic(<Certificate size={24} />) },
  perfil: { id: 'perfil', rotulo: 'Meu perfil', apoio: 'Seus dados pessoais e endereço.', icone: ic(<UserCircle size={24} />) },
  senha: { id: 'perfil-senha', rotulo: 'Alterar senha', apoio: 'Troque a senha de acesso quando quiser.', icone: ic(<LockKey size={24} />) },
  empresa: { id: 'empresa', rotulo: 'Minha empresa', apoio: 'Os dados do MEI e o logotipo.', icone: ic(<Buildings size={24} />) },
  assinatura: { id: 'assinatura', rotulo: 'Assinatura', apoio: 'Plano, forma de pagamento e cobranças.', icone: ic(<CreditCard size={24} />) },
  termos: { id: 'termos', rotulo: 'Termos e privacidade', apoio: 'Como o OltPlan funciona e cuida dos seus dados.', icone: ic(<ShieldCheck size={24} />) },
} satisfies Record<string, Acesso>;

/** Onde cada tela "mora" na hierarquia: a seta Voltar das páginas de primeiro nível leva à tela de entrada da área. */
export function areaDe(id: string, perfis: Perfil[]): string | undefined {
  const soEmp = !perfis.includes('mei');
  const mapa: Record<string, string | undefined> = {
    faturamento: 'mais', debitos: soEmp ? undefined : 'mais',
    colaboradores: 'pessoal', folha: 'pessoal', guias: 'pessoal',
    assistente: 'mais', certificado: 'mais',
    perfil: 'mais', 'perfil-senha': 'mais', empresa: 'mais', assinatura: 'mais', termos: 'mais',
  };
  return mapa[id];
}

/** Destino da seta Voltar: subtela volta à tela da seção; tela de seção volta à entrada da área (se houver). */
export function voltarDe(rota: string, ativo: string, perfis: Perfil[]): string | undefined {
  if (rota === 'perfil-senha') return 'mais';
  if (rota === 'colaboradores') return undefined; // a lista é a própria tela da aba Equipe: cabeçalho padrão, título ao lado do botão
  return rota !== ativo ? ativo : areaDe(ativo, perfis);
}

function TelaEntrada({ ctx, titulo, apoio, grupos, fim }: { ctx: RotaCtx; titulo: string; apoio?: string; grupos: Grupo[]; fim?: ReactNode }) {
  return (
    <>
      <PageHeader titulo={titulo} apoio={apoio} />
      <div className={styles.coluna}>
        {grupos.map((g, i) => (
          <section key={g.titulo ?? i} aria-label={g.titulo ?? titulo}>
            {g.titulo && <TituloLista titulo={g.titulo} apoio={g.apoio} />}
            <ListaRegistros label={g.titulo ?? titulo}>
              {g.itens.map((a) => (
                <CartaoRegistro key={a.id} href={`#${a.id}`} onAbrir={() => ctx.ir(a.id)}>
                  <span className={styles.acesso}>
                    <span className={styles.icone} aria-hidden="true">{a.icone}</span>
                    <span className={styles.textos}>
                      <LinhaTitulo titulo={a.rotulo} />
                      <LinhaApoio texto={a.apoio} />
                    </span>
                  </span>
                </CartaoRegistro>
              ))}
            </ListaRegistros>
          </section>
        ))}
        {fim}
      </div>
    </>
  );
}

export function Pessoal({ ctx }: { ctx: RotaCtx }) {
  const soEmp = !ctx.perfis.includes('mei');
  return (
    <TelaEntrada
      ctx={ctx} titulo="Equipe"
      apoio={soEmp ? 'Quem trabalha para você, a folha de cada mês e as guias.' : 'Seu colaborador, a folha de cada mês e as guias.'}
      grupos={[{ itens: [ACESSO.colaboradores, ACESSO.folha, ACESSO.guias] }]}
    />
  );
}

export function Mais({ ctx }: { ctx: RotaCtx }) {
  const soEmp = !ctx.perfis.includes('mei');
  const [escuro, setEscuro] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark');
  const trocarTema = (dark: boolean) => {
    setEscuro(dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
  };
  const grupos: Grupo[] = soEmp
    ? [
      { titulo: 'Ferramentas', apoio: 'Tire dúvidas sobre folha, guias e eSocial.', itens: [ACESSO.assistente] },
      { titulo: 'Minha conta', apoio: 'Seus dados, plano e privacidade.', itens: [ACESSO.perfil, ACESSO.senha, ACESSO.assinatura, ACESSO.termos] },
    ]
    : [
      { titulo: 'Cadastros', apoio: 'Os dados que você usa nos orçamentos e notas.', itens: [ACESSO.clientes, ACESSO.servicos] },
      { titulo: 'Financeiro', apoio: 'Faturamento e débitos do seu MEI.', itens: [ACESSO.faturamento, ACESSO.debitos] },
      { titulo: 'Ferramentas', apoio: 'Ajuda e documentos da empresa.', itens: [ACESSO.assistente, ACESSO.certificado] },
      { titulo: 'Minha conta', apoio: 'Seus dados, plano e privacidade.', itens: [ACESSO.perfil, ACESSO.senha, ACESSO.empresa, ACESSO.assinatura, ACESSO.termos] },
    ];
  return (
    <TelaEntrada
      ctx={ctx} titulo="Mais" grupos={grupos}
      fim={(
        <div className={styles.rodape}>
          <div className={styles.tema} role="group" aria-label="Tema">
            <button type="button" className={`${styles.temaSeg} ${!escuro ? styles.temaAtivo : ''}`} aria-pressed={!escuro} onClick={() => trocarTema(false)}><Sun size={16} aria-hidden="true" />Claro</button>
            <button type="button" className={`${styles.temaSeg} ${escuro ? styles.temaAtivo : ''}`} aria-pressed={escuro} onClick={() => trocarTema(true)}><Moon size={16} aria-hidden="true" />Escuro</button>
          </div>
          <Button variant="ghost" size="sm" className={styles.linkSair} iconLeft={<SignOut size={20} />} onClick={() => ctx.ir('sair')}>Sair</Button>
        </div>
      )}
    />
  );
}
