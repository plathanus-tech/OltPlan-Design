/**
 * KIT DE PROTÓTIPO — NÃO FAZ PARTE DO PRODUTO.
 * Ferramenta para o cliente validar o sistema (Navegador de Protótipo). Ponto de importação separado de propósito:
 * nada daqui é exportado por `src/index.ts`, e o produto nunca importa desta pasta (`npm run check:tokens` acusa).
 */
export { PrototypeNav } from './PrototypeNav';
export type { PrototypeNavProps } from './PrototypeNav';
export { goToStory } from './navigate';
export type { ProtoConfig, ProtoJourney, ProtoFlow, ProtoScreen, ProtoVariant, ProtoNote } from './types';
