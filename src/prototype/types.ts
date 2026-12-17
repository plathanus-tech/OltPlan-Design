/**
 * KIT DE PROTÓTIPO — NÃO FAZ PARTE DO PRODUTO.
 * Configuração do Navegador de Protótipo: a árvore Jornada → Fluxo → Tela → Variante que o cliente percorre
 * para validar o sistema. Cada tela aponta para uma story (`storyId`) ou para um arquivo (`href`).
 * Sem `storyId` nem `href`, o item aparece como "Em breve" (a árvore também serve de mapa da arquitetura).
 */

/** Estado ou versão de uma tela (ex.: com erro, vazia, carregando). */
export interface ProtoVariant {
  id: string;
  label: string;
  storyId?: string;
  href?: string;
}

export interface ProtoScreen {
  id: string;
  label: string;
  storyId?: string;
  href?: string;
  variants?: ProtoVariant[];
}

/** Sequência de telas dentro de uma jornada (ex.: "Recuperar senha"). */
export interface ProtoFlow {
  id: string;
  label: string;
  type: 'flow';
  screens: ProtoScreen[];
}

export interface ProtoJourney {
  /** Área do produto a que a jornada pertence (id de `ProtoConfig.audiences`). Sem `audiences`, é ignorado. */
  audience?: string;
  id: string;
  label: string;
  items: Array<ProtoScreen | ProtoFlow>;
}

/**
 * Nota para o time de desenvolvimento (regra de negócio, comportamento, segurança). Fica fora do código das telas e
 * aparece como marcador numerado sobre o elemento indicado, só com "Notas" ligado. Nunca é vista por quem usa o produto.
 */
export interface ProtoNote {
  id: string;
  title: string;
  text: string;
  /** Ids das telas/variantes em que a nota aparece. */
  screens: string[];
  /** Onde o marcador fica: seletor CSS e, opcionalmente, o texto que o elemento contém. Sem alvo, vai para o topo. */
  target?: { selector: string; text?: string };
}

export interface ProtoConfig {
  /** Nome do produto/projeto exibido no topo do navegador. */
  title: string;
  journeys: ProtoJourney[];
  /** Áreas do produto (ex.: Admin, Cliente, Site). Com mais de uma, o navegador mostra uma lista no topo para escolher. */
  /** Aparelho inicial do quadro (app-first: celular). */
  defaultDevice?: 'desktop' | 'tablet' | 'mobile';
  audiences?: Array<{ id: string; label: string }>;
  /** Seletor de perfil (ex.: MEI, Empregador): aparece quando a área `for` está selecionada. A tela recebe `?perfil=<id>`. */
  profiles?: { for: string; label: string; /** Perfil que abre selecionado (sem ele, a primeira opção). */ default?: string; options: Array<{ id: string; label: string }> };
  notes?: ProtoNote[];
}

export const isFlow = (item: ProtoScreen | ProtoFlow): item is ProtoFlow => (item as ProtoFlow).type === 'flow';
