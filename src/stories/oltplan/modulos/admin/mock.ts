/**
 * Dados fictícios do Painel Admin (SIMULAÇÃO). Nada aqui é regra de negócio: serve só para as telas terem o que mostrar.
 */
import iconeOltplan from '../../../../assets/brand/op-icone-azul-fundo-branco.svg';

/** O avatar da equipe é o ícone da marca OltPlan. */
export const ADMIN = { name: 'Equipe OltPlan', email: 'admin@oltplan.example', avatar: iconeOltplan };
export const SENHA_ADMIN = 'Senha@123';

export const data = (iso: string) => (iso ? iso.split('-').reverse().join('/') : '');
export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Estado de uma assinatura (RF do backlog: ativa, pagamento pendente, chargeback, cancelada). */
export type StatusAssinatura = 'ativa' | 'pagamento-pendente' | 'chargeback' | 'cancelada';
export const STATUS_ASSINATURA: Record<StatusAssinatura, { label: string; status: 'success' | 'warning' | 'error' | 'neutral' }> = {
  ativa: { label: 'Ativa', status: 'success' },
  'pagamento-pendente': { label: 'Pagamento pendente', status: 'warning' },
  chargeback: { label: 'Chargeback', status: 'error' },
  cancelada: { label: 'Cancelada', status: 'neutral' },
};

export interface Plano {
  id: string; nome: string; descricao: string; mensal: number; anual: number; ativo: boolean; modulos: string[];
}
/** [PREMISSA] Os módulos visíveis seguem o plano. Lista de módulos do app. */
export const MODULOS = ['Orçamentos', 'Notas fiscais', 'Clientes e serviços', 'Faturamento e limite', 'Débitos', 'Folha de pagamento', 'Assistente', 'Certificado digital', 'Guias', 'DCTFWeb'];
export const PLANOS: Plano[] = [
  { id: 'p1', nome: 'Essencial', descricao: 'Folha de pagamento e guias do empregado doméstico.', mensal: 49.9, anual: 499, ativo: true, modulos: ['Folha de pagamento', 'Guias', 'Débitos', 'Assistente'] },
  { id: 'p2', nome: 'MEI', descricao: 'Orçamentos, notas fiscais e controle do limite do MEI.', mensal: 89.9, anual: 899, ativo: true, modulos: MODULOS.slice(0, 5).concat('Assistente', 'Certificado digital') },
  { id: 'p3', nome: 'MEI Completo', descricao: 'Tudo do plano MEI, mais folha, guias e DCTFWeb para quem tem funcionário.', mensal: 129.9, anual: 1299, ativo: true, modulos: MODULOS },
  { id: 'p4', nome: 'Plano Inicial (antigo)', descricao: 'Plano descontinuado, mantido para quem já assina.', mensal: 29.9, anual: 299, ativo: false, modulos: MODULOS.slice(0, 2) },
];

export interface ClienteAdmin {
  id: string; /** Código do cliente: número em sequência, gerado no cadastro e fixo (só aparece no Admin). */ codigo: number; nome: string; email: string; celular: string; perfis: Array<'MEI' | 'Empregador'>; cadastro: string;
  assinaturaId?: string; /** `cnae` é o CNAE da atividade primária. `divisao` é a divisão desse CNAE (2 dígitos, só o Admin vê): vem junto com o CNAE e só muda se o Admin ajustar. `divisaoAjustada` marca o ajuste individual. */ empresas: Array<{ razao: string; cnpj: string; cnae: string; divisao: string; divisaoAjustada?: boolean }>;
}
export const CLIENTES: ClienteAdmin[] = [
  { id: 'c1', codigo: 1001, nome: 'Marina Duarte', email: 'marina@exemplo.com', celular: '(48) 99111-2233', perfis: ['MEI'], cadastro: '2026-10-03', assinaturaId: 'a1', empresas: [{ razao: 'Marina Duarte Design de Interiores', cnpj: '12.345.678/0001-90', cnae: '7410-2/02', divisao: '74' }] },
  { id: 'c2', codigo: 1002, nome: 'Rafael Nogueira', email: 'rafael@exemplo.com', celular: '(48) 99222-3344', perfis: ['MEI', 'Empregador'], cadastro: '2026-10-21', assinaturaId: 'a2', empresas: [{ razao: 'Rafael Nogueira Fotografia', cnpj: '23.456.789/0001-01', cnae: '7420-0/01', divisao: '74' }] },
  { id: 'c3', codigo: 1003, nome: 'Helena Prado', email: 'helena@exemplo.com', celular: '(11) 98333-4455', perfis: ['Empregador'], cadastro: '2026-11-05', assinaturaId: 'a3', empresas: [] },
  { id: 'c4', codigo: 1004, nome: 'Bruno Tavares', email: 'bruno@exemplo.com', celular: '(21) 97444-5566', perfis: ['MEI'], cadastro: '2026-11-12', assinaturaId: 'a4', empresas: [{ razao: 'Bruno Tavares Serviços Elétricos', cnpj: '34.567.890/0001-12', cnae: '4321-5/00', divisao: '43' }] },
  { id: 'c5', codigo: 1005, nome: 'Camila Ferraz', email: 'camila@exemplo.com', celular: '(31) 96555-6677', perfis: ['MEI'], cadastro: '2026-09-18', assinaturaId: 'a5', empresas: [{ razao: 'Camila Ferraz Confeitaria', cnpj: '45.678.901/0001-23', cnae: '5611-2/03', divisao: '47', divisaoAjustada: true }] },
  { id: 'c6', codigo: 1006, nome: 'Diego Sampaio', email: 'diego@exemplo.com', celular: '(47) 95666-7788', perfis: ['Empregador'], cadastro: '2026-11-28', assinaturaId: 'a6', empresas: [] },
];

/** Uma cobrança. `status` é a situação do PAGAMENTO (Paga, Pendente, Processando, Recusada = "Falhou", Estornada), separada da situação da assinatura. `pagaEm` e `estornadaEm` são SIMULAÇÃO: o backlog ainda não define esses campos. */
export interface Cobranca { id: string; data: string; valor: number; status: 'Paga' | 'Pendente' | 'Processando' | 'Estornada' | 'Recusada'; gateway: string; pagaEm?: string; estornadaEm?: string }
export interface AssinaturaAdmin {
  id: string; clienteId: string; planoId: string; ciclo: 'Mensal' | 'Anual'; status: StatusAssinatura; inicio: string; proxima?: string; cancelamentoEm?: string; /** Motivo escolhido pelo cliente ao cancelar e, se ele escreveu, o texto livre. */ motivoCancelamento?: { motivo: string; detalhe?: string }; cobrancas: Cobranca[];
}
export const ASSINATURAS: AssinaturaAdmin[] = [
  { id: 'a1', clienteId: 'c1', planoId: 'p2', ciclo: 'Mensal', status: 'ativa', inicio: '2026-10-03', proxima: '2027-01-03', cobrancas: [
    { id: 'k1', data: '2026-12-03', valor: 89.9, status: 'Paga', pagaEm: '2026-12-03', gateway: 'pay_8f21a' }, { id: 'k2', data: '2026-11-03', valor: 89.9, status: 'Paga', pagaEm: '2026-11-03', gateway: 'pay_71c9d' }, { id: 'k3', data: '2026-10-03', valor: 89.9, status: 'Paga', pagaEm: '2026-10-03', gateway: 'pay_52b0e' }] },
  { id: 'a2', clienteId: 'c2', planoId: 'p3', ciclo: 'Anual', status: 'ativa', inicio: '2026-10-21', proxima: '2027-10-21', cobrancas: [{ id: 'k4', data: '2026-10-21', valor: 1299, status: 'Paga', pagaEm: '2026-10-21', gateway: 'pay_90d3f' }] },
  { id: 'a3', clienteId: 'c3', planoId: 'p1', ciclo: 'Mensal', status: 'pagamento-pendente', inicio: '2026-11-05', proxima: '2026-12-05', cobrancas: [
    { id: 'k5', data: '2026-12-05', valor: 49.9, status: 'Recusada', gateway: 'pay_3a7b1' }, { id: 'k6', data: '2026-11-05', valor: 49.9, status: 'Paga', pagaEm: '2026-11-05', gateway: 'pay_2c4e8' }] },
  { id: 'a4', clienteId: 'c4', planoId: 'p2', ciclo: 'Mensal', status: 'chargeback', inicio: '2026-11-12', cobrancas: [{ id: 'k7', data: '2026-11-12', valor: 89.9, status: 'Estornada', pagaEm: '2026-11-12', estornadaEm: '2026-12-02', gateway: 'pay_6e5a0' }] },
  { id: 'a5', clienteId: 'c5', planoId: 'p4', ciclo: 'Mensal', status: 'cancelada', inicio: '2026-09-18', cancelamentoEm: '2026-11-18', motivoCancelamento: { motivo: 'Faltam funções de que preciso', detalhe: 'Preciso emitir nota de produto, não só de serviço' }, cobrancas: [
    { id: 'k8', data: '2026-10-18', valor: 29.9, status: 'Paga', pagaEm: '2026-10-18', gateway: 'pay_1b8c2' }, { id: 'k9', data: '2026-09-18', valor: 29.9, status: 'Paga', pagaEm: '2026-09-18', gateway: 'pay_0a9d3' }] },
  { id: 'a6', clienteId: 'c6', planoId: 'p2', ciclo: 'Anual', status: 'ativa', inicio: '2026-11-28', proxima: '2027-11-28', cobrancas: [{ id: 'k10', data: '2026-11-28', valor: 899, status: 'Paga', pagaEm: '2026-11-28', gateway: 'pay_4d6f9' }] },
];
export const planoDe = (id: string) => PLANOS.find((p) => p.id === id);
export const clienteDe = (id: string) => CLIENTES.find((c) => c.id === id);
export const assinaturaDe = (id?: string) => ASSINATURAS.find((a) => a.id === id);
/** Valor mensal equivalente de uma assinatura (para a receita recorrente). */
export const valorMensal = (a: AssinaturaAdmin) => { const p = planoDe(a.planoId); return p ? (a.ciclo === 'Mensal' ? p.mensal : p.anual / 12) : 0; };

/** `logo`: URL da imagem enviada no cadastro (opcional). Sem logo, a tabela mostra as iniciais. */
export interface Parceiro { id: string; nome: string; telefone: string; email: string; link: string; ativo: boolean; logo?: string }
export const PARCEIROS: Parceiro[] = [
  { id: 'r1', nome: 'CertiAzul Certificação Digital', telefone: '(11) 4000-1200', email: 'atendimento@certiazul.example.com', link: 'https://certiazul.example.com/oltplan', ativo: true },
  { id: 'r2', nome: 'Assina Fácil Certificados', telefone: '(21) 3500-4400', email: 'contato@assinafacil.example.com', link: 'https://assinafacil.example.com/oltplan', ativo: true },
];
/** Acessos aos links dos parceiros (uma linha por dia e parceiro). */
const ACESSOS_POR_DIA: Array<{ data: string; parceiroId: string; quantidade: number }> = [
  { data: '2026-12-08', parceiroId: 'r1', quantidade: 6 }, { data: '2026-12-08', parceiroId: 'r2', quantidade: 2 },
  { data: '2026-12-05', parceiroId: 'r1', quantidade: 4 }, { data: '2026-12-02', parceiroId: 'r2', quantidade: 3 },
  { data: '2026-11-27', parceiroId: 'r1', quantidade: 5 }, { data: '2026-11-20', parceiroId: 'r2', quantidade: 1 },
  { data: '2026-11-12', parceiroId: 'r1', quantidade: 7 },
];

/** Categorias das perguntas frequentes (cadastradas em Parâmetros). Inativa = não aparece para escolher em perguntas novas. */
export interface CategoriaFaq { id: string; nome: string; ativa: boolean }
export const CATEGORIAS_FAQ: CategoriaFaq[] = [
  { id: 'g0', nome: 'Sobre o OltPlan', ativa: true },
  { id: 'g1', nome: 'Folha de pagamento', ativa: true }, { id: 'g2', nome: 'Dívidas', ativa: true },
  { id: 'g3', nome: 'Orçamentos', ativa: true }, { id: 'g4', nome: 'Notas fiscais', ativa: true },
  { id: 'g5', nome: 'Assinatura e conta', ativa: true },
  { id: 'g6', nome: 'Guias e declarações', ativa: true }, { id: 'g7', nome: 'Assistente', ativa: true },
];
/** Onde a pergunta é usada: no site e no Assistente, ou só no Assistente (detalhes do uso do app que ajudam a responder, mas não precisam estar no site). */
export type UsoFaq = 'assistente' | 'ambos';
export const USO_FAQ: Record<UsoFaq, string> = { ambos: 'Site e Assistente', assistente: 'Só no Assistente' };
/** A pergunta aparece no site? */
export const doSite = (f: { usoEm: UsoFaq }) => f.usoEm !== 'assistente';
export interface PerguntaFaq { id: string; pergunta: string; resposta: string; categoria: string; usoEm: UsoFaq }
export const FAQ: PerguntaFaq[] = [
  { id: 's1', pergunta: 'O que é o OltPlan?', resposta: 'É um app, para iOS e Android e também no navegador, que reúne a rotina fiscal e trabalhista de quem é MEI e de quem tem empregado doméstico: orçamentos, notas fiscais, limite do MEI, débitos, folha de pagamento, guias e um assistente para tirar dúvidas.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 's2', pergunta: 'Como o OltPlan me ajuda no dia a dia?', resposta: 'Você acompanha tudo em um só lugar: emite a nota a partir do orçamento aprovado, vê quanto já usou do limite do MEI, consulta os débitos, fecha a folha do mês e acompanha as guias, sem abrir um sistema diferente para cada tarefa. Se surgir uma dúvida, pergunte ao Assistente.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 's3', pergunta: 'O que eu consigo fazer no app?', resposta: 'Se você é MEI: cadastrar clientes e serviços, criar orçamentos e enviar por link, emitir notas fiscais de serviço e acompanhar o faturamento e o limite do ano. Para MEI e empregador doméstico: consultar débitos, cadastrar o empregado, gerar a folha do mês e acompanhar as guias. O MEI que tem empregado também acompanha as declarações da DCTFWeb. O Assistente ajuda nos dois casos.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 's4', pergunta: 'O OltPlan substitui os portais do governo?', resposta: 'Não. O OltPlan organiza e acompanha as tarefas em um só lugar. Quando é preciso pagar ou parcelar um débito, por exemplo, ele indica o portal do órgão para você seguir.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 'f12', pergunta: 'Sou MEI e também tenho empregado doméstico. Posso usar os dois?', resposta: 'Sim. Ao criar a conta, você escolhe se é MEI, empregador doméstico ou os dois.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 'f34', pergunta: 'Posso usar o OltPlan pelo computador?', resposta: 'Sim. Além do app para iOS e Android, o OltPlan funciona pelo navegador.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 'f35', pergunta: 'Quais avisos o OltPlan me envia?', resposta: 'Pelo sino do app você acompanha, por exemplo, orçamento aprovado ou recusado, nota emitida ou rejeitada, uso do limite do MEI, certificado perto de vencer e guias com vencimento próximo.', categoria: 'Sobre o OltPlan', usoEm: 'ambos' as UsoFaq },
  { id: 'f20', pergunta: 'Como cadastro meus clientes e serviços?', resposta: 'Em Clientes você cadastra pessoas físicas e jurídicas; com o CNPJ, o app preenche a razão social e o endereço. Em Minha conta, em Serviços, você cadastra o que vende, com o valor e o tipo de serviço, que define o código de tributação da nota.', categoria: 'Orçamentos', usoEm: 'ambos' as UsoFaq },
  { id: 'f15', pergunta: 'Como envio o orçamento ao cliente?', resposta: 'Ao criar o orçamento, escolha enviar para aprovação: o cliente recebe um link único por e-mail e responde pelo celular, sem baixar nada. Você também pode copiar o link e compartilhar, inclusive abrindo o WhatsApp com a mensagem pronta.', categoria: 'Orçamentos', usoEm: 'ambos' as UsoFaq },
  { id: 'f16', pergunta: 'Posso editar um orçamento depois de enviar?', resposta: 'Sim, enquanto ele estiver aguardando a aprovação do cliente, e o link continua o mesmo. Depois que o cliente responde, não dá mais para editar. Se precisar de um orçamento parecido, duplique o anterior.', categoria: 'Orçamentos', usoEm: 'assistente' as UsoFaq },
  { id: 'f3', pergunta: 'O que acontece se meu orçamento passar da validade?', resposta: 'Ele é cancelado automaticamente e o link deixa de funcionar.', categoria: 'Orçamentos', usoEm: 'ambos' as UsoFaq },
  { id: 'f1', pergunta: 'Como emito uma nota fiscal a partir de um orçamento?', resposta: 'Ao criar o orçamento, ligue "Integrar com nota fiscal". Depois que o cliente aprovar, abra o orçamento e escolha Emitir nota fiscal. O cliente, os serviços e a descrição já vêm do orçamento, e o código de tributação vem do cadastro do serviço. Você informa só a data do serviço e se o seu cliente retém o ISS na fonte.', categoria: 'Notas fiscais', usoEm: 'ambos' as UsoFaq },
  { id: 'f5', pergunta: 'Preciso de certificado digital para emitir notas?', resposta: 'Sim. Para emitir notas, envie o certificado digital A1 da empresa em Certificado digital: é um arquivo (.pfx ou .p12) e a senha dele. O certificado A3, em token ou cartão, não funciona no app. Se você ainda não tem um, o app lista parceiros onde contratar.', categoria: 'Notas fiscais', usoEm: 'ambos' as UsoFaq },
  { id: 'f17', pergunta: 'O que faço se uma nota for rejeitada?', resposta: 'As notas rejeitadas aparecem no topo da lista, com o motivo informado pela prefeitura. Escolha Corrigir nota, ajuste os dados indicados e envie a correção.', categoria: 'Notas fiscais', usoEm: 'assistente' as UsoFaq },
  { id: 'f18', pergunta: 'Posso cancelar uma nota?', resposta: 'Sim. É possível cancelar notas autorizadas, em processamento ou rejeitadas, sempre com uma confirmação antes. Se a prefeitura do seu município não permitir o cancelamento pelo app, o OltPlan avisa e orienta a procurar a prefeitura.', categoria: 'Notas fiscais', usoEm: 'assistente' as UsoFaq },
  { id: 'f19', pergunta: 'Onde baixo o PDF e o XML da nota?', resposta: 'Na lista de notas, nas notas autorizadas ou canceladas que já têm número. Também dá para compartilhar pelo compartilhamento do celular.', categoria: 'Notas fiscais', usoEm: 'assistente' as UsoFaq },
  { id: 'f6', pergunta: 'Qual é o limite de faturamento do MEI?', resposta: 'O limite anual é de R$ 81.000,00. O OltPlan mostra quanto você já usou, traz uma previsão até dezembro e avisa quando você chega perto do limite.', categoria: 'Notas fiscais', usoEm: 'ambos' as UsoFaq },
  { id: 'f21', pergunta: 'O que acontece se eu passar do limite do MEI?', resposta: 'O OltPlan avisa quando você se aproxima e quando ultrapassa o limite, mas os avisos só informam: nada é bloqueado e você continua emitindo as notas. Se passar muito do limite, o enquadramento como MEI pode mudar, então vale conversar com um contador.', categoria: 'Notas fiscais', usoEm: 'ambos' as UsoFaq },
  { id: 'f10', pergunta: 'Como funciona a consulta de débitos?', resposta: 'O OltPlan mostra o que está em aberto na Receita Federal e na Dívida Ativa da União (PGFN), com valor, vencimento e situação. Para pagar ou parcelar, você segue para o portal do órgão.', categoria: 'Dívidas', usoEm: 'ambos' as UsoFaq },
  { id: 'f4', pergunta: 'Posso parcelar minhas dívidas pelo OltPlan?', resposta: 'Não. O OltPlan mostra as dívidas e leva você ao portal da Receita.', categoria: 'Dívidas', usoEm: 'ambos' as UsoFaq },
  { id: 'f7', pergunta: 'O OltPlan serve para quem tem empregado doméstico?', resposta: 'Sim. Você cadastra o empregado, gera a folha do mês, acompanha a guia DAE e consulta os débitos pelo app.', categoria: 'Folha de pagamento', usoEm: 'ambos' as UsoFaq },
  { id: 'f2', pergunta: 'Como cadastro meu primeiro colaborador?', resposta: 'Em Equipe, escolha Colaboradores e toque em Novo colaborador. O cadastro tem quatro passos: dados pessoais, endereço, contrato e dependentes.', categoria: 'Folha de pagamento', usoEm: 'assistente' as UsoFaq },
  { id: 'f22', pergunta: 'Como fecho a folha do mês?', resposta: 'Em Equipe, abra Folha de pagamento e escolha o mês. No detalhe você confere os valores, encerra a folha, baixa o recibo e emite a guia. Se precisar corrigir algo, é possível reabrir a folha.', categoria: 'Folha de pagamento', usoEm: 'assistente' as UsoFaq },
  { id: 'f23', pergunta: 'Como registro um afastamento ou um desligamento?', resposta: 'Na área de colaboradores. O afastamento pede o motivo e as datas de início e de término. O desligamento pede a data, o motivo e se há aviso prévio indenizado. Ao escolher o motivo, o app mostra se o FGTS do desligamento sai pela guia do FGTS Digital ou no DAE.', categoria: 'Folha de pagamento', usoEm: 'assistente' as UsoFaq },
  { id: 'f25', pergunta: 'O que é a guia DAE e como acompanho?', resposta: 'É a guia mensal do eSocial. Para o MEI com empregado, ela é a guia única da folha: reúne o INSS descontado do empregado, o INSS patronal de 3%, o FGTS mensal de 8% e o IRRF do empregado, quando houver, e vence no dia 20 do mês seguinte, antecipada se cair em dia não útil. O DAS-MEI do seu próprio CNPJ é outra guia e não entra aqui. Em Equipe, em Guias, o OltPlan mostra cada mês com o valor declarado, o que já foi pago, o vencimento e a situação, e emite a guia depois que a folha é encerrada. Emitir a guia não é o mesmo que pagar: a situação mostra o que já foi processado.', categoria: 'Guias e declarações', usoEm: 'ambos' as UsoFaq },
  { id: 'f26', pergunta: 'O que é a DCTFWeb e quem vê no app?', resposta: 'É a declaração da Receita Federal dos débitos de cada período. Para o MEI com empregado, ela é gerada e transmitida automaticamente a partir do eSocial, quando a folha é encerrada, e o pagamento continua sendo pelo DAE, sem DARF. No OltPlan você acompanha as declarações em Fiscal. Quem usa só o perfil de empregador doméstico não tem DCTFWeb.', categoria: 'Guias e declarações', usoEm: 'ambos' as UsoFaq },
  { id: 'f36', pergunta: 'Quando o FGTS Digital é usado?', resposta: 'No dia a dia, o FGTS do MEI com empregado vai no mesmo DAE da folha. O FGTS Digital só entra no desligamento com direito a saque, como a dispensa sem justa causa ou a rescisão por acordo: o FGTS da rescisão e a multa saem em uma guia do FGTS Digital, que aparece em Guias. No pedido de demissão, o FGTS continua no DAE. No empregador doméstico, o FGTS vai sempre no DAE do eSocial.', categoria: 'Guias e declarações', usoEm: 'ambos' as UsoFaq },
  { id: 'f28', pergunta: 'Sobre o que o Assistente pode me orientar?', resposta: 'Sobre a sua rotina, as suas obrigações e o funcionamento do OltPlan, como o limite do MEI, os débitos e as obrigações do empregador doméstico. Pergunte do seu jeito, em linguagem simples.', categoria: 'Assistente', usoEm: 'ambos' as UsoFaq },
  { id: 'f29', pergunta: 'As respostas do Assistente são confiáveis?', resposta: 'As orientações são baseadas em fontes oficiais e referências contábeis confiáveis. Mesmo assim, em decisões importantes, confirme com um profissional.', categoria: 'Assistente', usoEm: 'ambos' as UsoFaq },
  { id: 'f14', pergunta: 'O Assistente substitui o meu contador?', resposta: 'Não. O Assistente explica e orienta em linguagem simples, mas não substitui um contador. Em caso de dúvida importante, confirme a orientação com um profissional.', categoria: 'Assistente', usoEm: 'ambos' as UsoFaq },
  { id: 'f13', pergunta: 'Como contrato o OltPlan?', resposta: 'Crie sua conta, escolha o plano mensal ou anual e informe o cartão de crédito. Você começa com 3 dias de teste: nada é cobrado nesse prazo e dá para cancelar sem pagar. Como o cartão já fica cadastrado, se você não cancelar até o fim dos 3 dias, a primeira cobrança acontece automaticamente. Depois, complete o cadastro com os dados da empresa e comece a usar.', categoria: 'Assinatura e conta', usoEm: 'ambos' as UsoFaq },
  { id: 'f30', pergunta: 'Como pago a assinatura?', resposta: 'No cartão de crédito. Em Minha conta, em Assinatura, você vê o plano, a próxima cobrança e o histórico de cobranças, e atualiza o cartão quando precisar.', categoria: 'Assinatura e conta', usoEm: 'ambos' as UsoFaq },
  { id: 'f31', pergunta: 'Posso trocar de plano?', resposta: 'Sim, em Assinatura, em Mudar de plano. Se for para um plano maior, você paga a diferença proporcional e começa um novo ciclo na hora. Se for para um plano menor, a troca vale a partir da próxima renovação.', categoria: 'Assinatura e conta', usoEm: 'ambos' as UsoFaq },
  { id: 'f32', pergunta: 'O que acontece se o pagamento da assinatura falhar?', resposta: 'O OltPlan avisa que não conseguiu cobrar e dá um prazo curto para você tentar de novo ou atualizar o cartão, com o acesso normal. Depois do prazo, o acesso fica bloqueado até a regularização, sem perda de dados.', categoria: 'Assinatura e conta', usoEm: 'assistente' as UsoFaq },
  { id: 'f8', pergunta: 'Posso cancelar a assinatura quando quiser?', resposta: 'Sim. Você cancela a assinatura sem excluir a conta e sem perder seus dados. Depois do cancelamento, você deixa de usar os módulos do app e pode reativar a assinatura quando quiser.', categoria: 'Assinatura e conta', usoEm: 'ambos' as UsoFaq },
  { id: 'f33', pergunta: 'Como excluo minha conta?', resposta: 'Em Minha conta, escolha Excluir conta e confirme digitando EXCLUIR. Seus dados pessoais são anonimizados e você perde o acesso. Registros que a lei exige guardar, como notas fiscais, são mantidos sem identificação. Cancelar a assinatura é outra ação e não exclui a conta.', categoria: 'Assinatura e conta', usoEm: 'ambos' as UsoFaq },
];

export const PARAMETROS_INICIAIS = { limiteMei: '81.000,00', prazoInadimplencia: '3', colaboradores: '1', razao: 'Escritório OltPlan', contato: 'suporte@oltplan.example', telefone: '(48) 3000-0000' };

/** Mês de referência dos valores financeiros (SIMULAÇÃO). */
export const MES_REF = '2026-12';
export const MES_REF_NOME = 'dezembro';
export const MES_SEGUINTE = '2027-01';
export const MES_SEGUINTE_NOME = 'janeiro';
export const ANO_REF = '2026';
/** Assinaturas vigentes agora. [PREMISSA] só `ativa`: pagamento pendente, chargeback e cancelada não entram. */
export const assinaturasAtivas = () => ASSINATURAS.filter((a) => a.status === 'ativa').length;

/** Resumo financeiro das assinaturas (SIMULAÇÃO: calculado em cima dos dados fictícios acima). */
export function resumoFinanceiro() {
  const todas = ASSINATURAS.flatMap((a) => a.cobrancas);
  const doMes = todas.filter((k) => k.data.startsWith(MES_REF));
  const soma = (l: Cobranca[]) => l.reduce((n, k) => n + k.valor, 0);
  const recebidas = doMes.filter((k) => k.status === 'Paga');
  const abertas = doMes.filter((k) => k.status === 'Pendente' || k.status === 'Processando' || k.status === 'Recusada');
  const previstas = ASSINATURAS.filter((a) => a.proxima?.startsWith(MES_SEGUINTE) && (a.status === 'ativa' || a.status === 'pagamento-pendente'));
  const estornadas = todas.filter((k) => k.status === 'Estornada' && k.estornadaEm?.startsWith(MES_REF));
  return {
    recebido: soma(recebidas), qtdRecebidas: recebidas.length,
    aReceber: soma(abertas), qtdAbertas: abertas.length,
    previsto: previstas.reduce((n, a) => n + (planoDe(a.planoId) ? (a.ciclo === 'Mensal' ? planoDe(a.planoId)!.mensal : planoDe(a.planoId)!.anual) : 0), 0), qtdPrevistas: previstas.length,
    estornado: soma(estornadas), qtdEstornadas: estornadas.length,
  };
}

/** CPF fictício de cada cliente (só para identificar quem acessou o link de um parceiro). Nunca aparece inteiro na tela. */
export const CPF_CLIENTE: Record<string, string> = { c1: '39053344705', c2: '52998224725', c3: '11144477735', c4: '86288366757', c5: '27923781030', c6: '71428793860' };
/** Anonimiza o CPF mostrando só os 6 dígitos do meio (***.456.789-**): quem tem o CPF completo ainda consegue conferir. */
export const mascararCpf = (d: string) => `***.${d.slice(3, 6)}.${d.slice(6, 9)}-**`;

export interface AcessoParceiro { id: string; data: string; hora: string; parceiroId: string; clienteId: string }
const HORAS = ['09:12', '10:40', '14:05', '16:32', '18:20', '11:15', '15:48'];
/** Um registro por acesso, a partir da contagem diária (SIMULAÇÃO: quem acessou é sorteado entre os clientes fictícios). */
export const ACESSOS_DETALHE: AcessoParceiro[] = ACESSOS_POR_DIA.flatMap((b, bi) => Array.from({ length: b.quantidade }, (_, i) => ({
  id: `ac-${bi}-${i}`, data: b.data, hora: HORAS[(bi + i) % HORAS.length], parceiroId: b.parceiroId, clienteId: CLIENTES[(bi * 3 + i) % CLIENTES.length].id,
})));
export const ACESSOS = ACESSOS_POR_DIA;
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
