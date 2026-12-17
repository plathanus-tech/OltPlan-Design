/**
 * KIT DE PROTÓTIPO — NÃO FAZ PARTE DO PRODUTO.
 * Exemplo de configuração: a jornada de Acesso (Patterns/Telas/Acesso). Em cada projeto, crie a sua configuração
 * com as jornadas do produto (uma por perfil/módulo, se ficar grande) e passe para <PrototypeNav config={…} />.
 * Tela sem `storyId` aparece como "Em breve" (a árvore também mapeia o que falta desenhar).
 */
import type { ProtoConfig } from './types';

const s = (exportName: string) => `patterns-telas-acesso--${exportName}`;

export const exampleConfig: ProtoConfig = {
  title: 'Base · Exemplo',
  journeys: [
    {
      id: 'acesso',
      label: 'Jornada · Acesso',
      items: [
        {
          id: 'login', label: 'Login', storyId: s('login'),
          variants: [
            { id: 'login-obrigatorio', label: 'Campos obrigatórios', storyId: s('login-obrigatorio') },
            { id: 'login-invalido', label: 'E-mail ou senha incorretos', storyId: s('login-invalido') },
            { id: 'login-senha-alterada', label: 'Senha alterada com sucesso', storyId: s('login-senha-alterada') },
          ],
        },
        {
          id: 'recuperar-senha', label: 'Recuperação de senha', type: 'flow',
          screens: [
            {
              id: 'recuperar', label: 'Informar e-mail', storyId: s('recuperar-senha'),
              variants: [
                { id: 'recuperar-obrigatorio', label: 'Campo obrigatório', storyId: s('recuperar-obrigatorio') },
                { id: 'recuperar-invalido', label: 'E-mail inválido', storyId: s('recuperar-invalido') },
                { id: 'recuperar-erro-envio', label: 'Erro ao enviar código', storyId: s('recuperar-erro-envio') },
              ],
            },
            {
              id: 'codigo', label: 'Código de verificação', storyId: s('codigo-verificacao'),
              variants: [
                { id: 'codigo-incorreto', label: 'Código incorreto', storyId: s('codigo-incorreto') },
                { id: 'codigo-expirado', label: 'Código expirado', storyId: s('codigo-expirado') },
                { id: 'codigo-tentativas', label: 'Muitas tentativas', storyId: s('codigo-tentativas') },
                { id: 'codigo-erro-validacao', label: 'Erro ao validar código', storyId: s('codigo-erro-validacao') },
              ],
            },
            {
              id: 'nova-senha', label: 'Criar nova senha', storyId: s('nova-senha'),
              variants: [
                { id: 'nova-senha-obrigatorio', label: 'Campos obrigatórios', storyId: s('nova-senha-obrigatorio') },
                { id: 'nova-senha-criterios', label: 'Política de senha não atendida', storyId: s('nova-senha-criterios') },
                { id: 'nova-senha-diferentes', label: 'Senhas diferentes', storyId: s('nova-senha-diferentes') },
                { id: 'nova-senha-erro-salvar', label: 'Erro ao salvar', storyId: s('nova-senha-erro-salvar') },
              ],
            },
          ],
        },
      ],
    },
  ],
  notes: [
    {
      id: 'erro-generico', title: 'Mensagem de erro genérica',
      text: 'Não informar se o e-mail existe ou se a senha está errada: sempre "E-mail ou senha incorretos". Evita descobrir contas cadastradas.',
      screens: ['login', 'login-invalido'], target: { selector: '#login-email' },
    },
    {
      id: 'bloqueio', title: 'Bloqueio e sessão (a definir por projeto)',
      text: 'Definir com o cliente: bloqueio após N tentativas erradas (ex.: 5 tentativas, 15 minutos) e tempo de expiração da sessão.',
      screens: ['login', 'login-invalido'], target: { selector: 'button[type="submit"]' },
    },
    {
      id: 'sem-enumeracao', title: 'Sempre seguir para o código',
      text: 'Mesmo que o e-mail não exista, avançar para a tela do código (sem enviar nada). A mensagem é a mesma exista ou não a conta.',
      screens: ['recuperar', 'recuperar-erro-envio'], target: { selector: 'button[type="submit"]' },
    },
    {
      id: 'email-mascarado', title: 'E-mail mascarado',
      text: 'E-mail exibido anonimizado, mas reconhecível: 3 primeiros e último caractere do usuário e 2 primeiros do domínio, com quantidade fixa de asteriscos (ex.: mar****a@ex****.com).',
      screens: ['codigo', 'codigo-incorreto', 'codigo-expirado', 'codigo-tentativas', 'codigo-erro-validacao'], target: { selector: 'header p strong' },
    },
    {
      id: 'otp-regras', title: 'Regras do código',
      text: 'Código de 6 números, válido por 5 minutos e de uso único; até 5 tentativas. Reenvio liberado após 30 segundos; um código novo invalida o anterior. O botão fica desabilitado até os 6 dígitos serem preenchidos e, com o código correto, a validação e o avanço acontecem sozinhos.',
      screens: ['codigo', 'codigo-incorreto', 'codigo-expirado', 'codigo-tentativas', 'codigo-erro-validacao'], target: { selector: 'input[autocomplete="one-time-code"]' },
    },
    {
      id: 'senha-regras', title: 'Política de senha',
      text: 'Mínimo de 8 caracteres, com letra maiúscula, minúscula e caractere especial (confirmar por projeto se número também é obrigatório). Ao salvar, encerrar as outras sessões abertas da conta e voltar ao login com o aviso de senha alterada.',
      screens: ['nova-senha', 'nova-senha-obrigatorio', 'nova-senha-criterios', 'nova-senha-diferentes', 'nova-senha-erro-salvar'], target: { selector: '#new-password' },
    },
  ],
};
