/** Jornadas do Site para o Navegador de Protótipo (objetos puros, sem imports). */
export const jornadas = [
  {
    id: 'site-paginas',
    audience: 'site',
    label: 'Site · Páginas',
    items: [
      { id: 'site-inicio', label: 'Página inicial', storyId: 'oltplan-site--inicio', variants: [{ id: 'v-site-inicio-v2', label: 'Página inicial · V2 (proposta)', storyId: 'oltplan-site--inicio-proposta' }] },
      { id: 'site-planos', label: 'Planos', storyId: 'oltplan-site--planos', variants: [{ id: 'v-site-planos-anual', label: 'Planos · anual', storyId: 'oltplan-site--planos-anual' }] },
      { id: 'site-faq', label: 'Perguntas frequentes', storyId: 'oltplan-site--perguntas-frequentes' },
      { id: 'site-termos', label: 'Termos de uso', storyId: 'oltplan-site--termos' },
      { id: 'site-privacidade', label: 'Política de privacidade', storyId: 'oltplan-site--privacidade' }
    ]
  }
];
