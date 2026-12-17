# Instruções para agentes de IA

Este projeto é um Design System (Storybook + React + CSS Modules). Regra central: **reutilizar antes de criar**.

## Antes de escrever qualquer interface

1. Leia `COMPONENTS.md` e identifique o componente que atende à necessidade.
2. Reutilize-o. Ajuste por **props/variantes**, não por CSS extra.
3. Se um único componente não basta, **componha** os existentes (`Card` + `Stack` + `Input` + `Button`…). Veja `Patterns/Composições`.
4. Só proponha um componente novo se as três perguntas de "Quando um componente novo é justificado" (em `COMPONENTS.md`) forem "não". Proponha primeiro (nome, problema, props, tokens, estados, acessibilidade) e espere aprovação.

## Proibido

- Criar `CustomButton`, `ProjectInput`, `NewTable`, `MyCard` ou variações que dupliquem o que já existe.
- Escrever CSS de página para reproduzir algo que um componente/`Stack`/`Card` já faz (`display:flex; gap`, caixas com borda/sombra, etc.).
- Usar cores, fontes, radius ou tamanhos de fonte fixos (`#hex`, `rgb()`, `font-family: Roboto`, `border-radius: 8px`, `font-size: 14px`). Use tokens (`TOKENS.md`).
- Editar `src/tokens/tokens.css` ou componentes para mudar a identidade. Identidade = `src/tokens/brand.css`.
- Importar de caminhos internos quando o barrel serve: importe de `src/index.ts`.
- Desativar o foco visível, remover `label`/`aria-label` ou substituir controles nativos por `div` clicável.

## Convenções

- Um componente = pasta `src/components/<Nome>/` com `<Nome>.tsx`, `<Nome>.module.css`, `<Nome>.stories.tsx`.
- Props tipadas com JSDoc (é a documentação que aparece no Storybook). Usar `cx()` de `src/utils/cx.ts` para juntar classes.
- Campos de formulário compõem `FormField` (label, ajuda, erro, ids e ARIA já resolvidos). Obrigatórios não levam asterisco: marque só os opcionais com `optional` ("(opcional)") e continue passando `required` para validação/ARIA. Espaçamento: 16px entre campos, 24px até o botão principal.
- Tipografia: componentes usam os pesos semânticos (`--font-weight-heading/button/label/body/caption`) e os estilos `--text-*`, nunca `--font-weight-bold` etc. direto.
- Carregamento: conteúdo carregando usa `Skeleton` (dentro de `SkeletonGroup`); ações em andamento (salvando, enviando) usam `loading` no próprio `Button`; `Spinner` solto só fora de botões. Em tabela, `loading` já desenha as linhas.
- Máscaras: CPF, CNPJ, telefone, CEP e R$ usam `Input` com `mask`; não escreva máscara própria. Valide CPF/CNPJ com `isValidCpf`/`isValidCnpj`.
- Endereço: sempre `AddressFields` (CEP primeiro, preenchimento automático pelo ViaCEP). Não monte os campos soltos.
- Fluxo em etapas: `Stepper` mostra o progresso; Voltar/Continuar ficam no formulário e “Continuar” valida a etapa. Ao trocar de etapa, leve o foco ao título da nova etapa.
- Período “de / até”: `DatePicker` com `mode="range"`, nunca dois DatePickers.
- Motion: toda animação usa os tokens `--duration-*`, `--ease-*` e `--delay-content` (nunca `ms`/`cubic-bezier` soltos) e, quando existir, uma animação compartilhada `ds-*` de `tokens.css` via `animation: global(ds-…)`. Entradas com `--ease-enter`; saídas com `--duration-exit` + `--ease-exit`; estados com `--transition-fast`. Saída animada de elemento novo: `usePresence`; tempos em JS: `motion` de `src/tokens/motion.ts`. Não crie animação só decorativa. Respeite `prefers-reduced-motion` (`prefersReducedMotion()` no JS). Detalhes em `Foundations/Motion`.
- Espaço entre cards: sempre `--spacing-lg` (24px), no celular e no desktop. Listas de cartões (colaboradores, folha, guias, notas…) usam `ListaRegistros`/`CartaoRegistro` (`stories/oltplan/modulos/ListaCards`), que já aplicam esse espaço; não defina gap próprio por lista.
- Espaço entre título e conteúdo de um Card: sempre 16px (`--spacing-md`), no desktop e no celular. É o padrão do `Card` (`compactHeader`); não ajuste com margens negativas nem CSS próprio.
- Info ("i"): sempre abre por clique/toque, nunca só por hover. Termo ou valor com explicação curta (um parágrafo, sem título) → `InfoPopover` (painel junto ao "i"). Assunto com título, várias partes ou lista → `Dialog` aberto por um `BotaoInfo`. `Tooltip` só dá nome a botão só de ícone (ex.: "Excluir"), nunca carrega informação. Ambos em `stories/oltplan/modulos/InfoPopover`; o botão "i" é sempre o mesmo (ícone 20px, área de toque 32px).
- Dialog × Drawer: `Dialog` para confirmação e tarefa curta; `Drawer` para ver/editar um registro sem sair da lista (mesmas regras de rodapé; use `onBeforeClose` para não perder alterações).
- Dialog: nunca crie botão "Fechar" no rodapé. Diálogo só de leitura não leva `actions` e fecha pelo X do cabeçalho; com ações, use rótulos específicos (Cancelar, Confirmar, Salvar…). O Dialog avisa no console em desenvolvimento.
- Tabelas: ações da linha vão numa única coluna `type: 'actions'` do `Table`, que fica fixa à direita enquanto as demais colunas rolam. Não crie colunas de ação com `render` nem CSS próprio de sticky. Seleção de linhas é a prop `selection` do `Table` (não monte com `render` + `headerContent`). Tabela vazia: `emptyVariant="no-records"` (módulo sem cadastros: ícone do módulo + botão de criação; busca/filtros desabilitados) ou `"no-results"` (busca/filtros sem retorno: ícone fixo + `onClearFilters`). Nunca troque a tabela inteira por um `EmptyState` solto. Busca, filtros e ações ficam na mesma linha (`search`, `filters`, `actions`): 1 filtro direto na linha, 2+ agrupados pelo próprio `Table` no botão “Filtros”; ação de exportar é só ícone, com `Tooltip` e `aria-label`. No celular a tabela vira cards sozinha (`mobileLayout="cards"`, padrão): marque colunas secundárias com `card: 'hidden'` em vez de criar uma lista separada para mobile.
- Textos visíveis por padrão em pt-BR; textos internos de acessibilidade são props (`labels`, `closeLabel`…) para i18n.
- Acessibilidade (WCAG 2.2 AA): teclado completo, foco visível, `aria-*` corretos, erro associado ao campo, cor nunca é a única pista.

## Protótipo para validação (não faz parte do produto)

- O **Navegador de Protótipo** (`src/prototype/`, seção **Protótipo · Validação** no Storybook) é só para o cliente validar o sistema. **Nunca** importe de `src/prototype/` em componentes ou telas do produto: `npm run check:tokens` reprova. Só stories podem usar.
- Telas recebem callbacks de navegação (`onNavigate`); nas stories, ligue-os a `goToStory(storyId)`; no produto, ao roteador.
- Configure as jornadas como em `src/prototype/example.config.ts` (Jornada → Fluxo → Tela → Variante; sem `storyId` = "Em breve"). Notas são só para o time de desenvolvimento e ficam na configuração, nunca no código das telas.
- Telas-modelo prontas: `Patterns/Telas/Acesso` (login, recuperar senha, código de verificação de 6 dígitos, criar nova senha com critérios; o sucesso volta ao login com aviso). Copie e ajuste o visual por projeto.

## Privacidade nas interfaces (decisões de UX/UI)

Estas regras vêm do checklist de privacidade (P01–P45) e valem para qualquer produto criado com a Base. Elas não determinam conformidade legal: bases legais, finalidades e retenção devem ser validadas com o responsável pelo projeto e o jurídico/DPO.

- **Coleta (P01–P03):** peça só o dado necessário, no momento em que é necessário. Se o motivo não é óbvio, explique junto ao campo com `helperText`.
- **Dados pessoais:** passe `autoComplete` correto (`name`, `email`, `tel`, `bday`…). Senhas usam `type="password"`; nunca exiba senha por padrão (P28).
- **Consentimento (P12–P16):** um `Checkbox` por finalidade, **sempre desmarcado por padrão** (P13, P14); explique a consequência de recusar; permita revogar depois em área acessível.
- **Aceitar e recusar com o mesmo peso (P29, P33, P34):** mesma variante e mesmo tamanho de `Button` para as duas opções, inclusive no mobile. Nunca `primary` para aceitar e `ghost` escondido para recusar. Não use textos com culpa ou medo (P30) nem dupla negativa (P32).
- **Exposição (P05–P07):** em `Table`, `Card` e listagens mostre só o necessário para a tarefa; mascare identificadores (ex.: CPF) via `render` da coluna quando o valor completo não for necessário e leve o detalhe para uma tela restrita.
- **`Toast`/`Feedback`:** não coloque dados pessoais na mensagem (podem ser vistos por outras pessoas ou aparecer em leitores de tela compartilhados).
- **`Avatar` e imagens:** hospede as imagens no seu domínio; `src` de terceiros expõe o IP do usuário.
- **Busca de CEP:** o `AddressFields` consulta o ViaCEP (viacep.com.br) direto do navegador; o CEP e o IP da pessoa vão para esse serviço. Registre-o na lista de terceiros do produto; com backend próprio, passe a busca dele em `lookup`.
- **Fontes e scripts:** use `@fontsource/*` (local). Não adicione `<link>`/scripts de terceiros (Google Fonts, analytics, chat) sem validar antes.
- **Padrões seguros:** perfis/compartilhamento começam privados (P25); permissões do navegador só quando a funcionalidade precisa (P26).

Exemplo: story **Patterns/Composições › Consentimento e privacidade**.

## Acessibilidade (WCAG 2.2 AA)

- Toda ação por teclado; foco sempre visível (não remova `:focus-visible`); alvos ≥ 24×24 px (2.5.8).
- Texto ≥ 4.5:1 e bordas de controles ≥ 3:1: use os tokens semânticos, que já respeitam isso. Cor da marca nova → confira `--brand-primary` (TOKENS.md).
- Erros associados ao campo (`FormField` faz isso); mensagens de status com `role="status"`/`"alert"` (`Feedback`, `Toast`).
- Não use `<input type="date">` para datas visíveis ao usuário: use `DatePicker`. Para horários, não use `<input type="time">`: use `TimePicker`.
- Mensagens que somem sozinhas (`Toast`) não devem conter informação indispensável; erros persistem por padrão.

## Verificação antes de concluir

```bash
npm run typecheck
npm run check:tokens
npm run storybook
```

No Storybook: confira claro/escuro e a aba Accessibility da story alterada.
