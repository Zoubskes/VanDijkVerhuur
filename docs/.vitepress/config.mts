import { withMermaid } from 'vitepress-plugin-mermaid';

export default withMermaid({
  lang: 'nl-NL',
  title: 'Van Dijk Verhuur',
  description: 'Technische documentatie van de verhuurplanning van Van Dijk Verhuur.',
  srcExclude: ['architecture/decisions/adr-template.md'],
  vite: {
    // Mermaid imports CommonJS packages that only load in the dev server once Vite has pre-bundled them.
    optimizeDeps: { include: ['mermaid'] },
  },
  themeConfig: {
    siteTitle: 'Van Dijk Verhuur',
    nav: [
      { text: 'Product', link: '/product/vision-and-scope' },
      { text: 'Use cases', link: '/use-cases/' },
      { text: 'Architectuur', link: '/architecture/' },
      { text: 'Design', link: '/design/' },
      { text: 'Ontwikkelen', link: '/development/workflow' },
    ],
    sidebar: [
      {
        text: 'Product',
        items: [
          { text: 'Visie en scope', link: '/product/vision-and-scope' },
          { text: 'Bedrijfsregels', link: '/product/business-rules' },
          { text: 'Begrippen', link: '/product/glossary' },
          { text: 'Roadmap en status', link: '/product/roadmap' },
        ],
      },
      {
        text: 'Use cases',
        items: [
          { text: 'Overzicht', link: '/use-cases/' },
          { text: 'Machines bekijken', link: '/use-cases/view-machines' },
          { text: 'Afspraak maken', link: '/use-cases/create-reservation' },
          { text: 'Afspraken bekijken', link: '/use-cases/view-reservations' },
          { text: 'Afspraak afzeggen', link: '/use-cases/cancel-reservation' },
          { text: 'Terugkomst vastleggen', link: '/use-cases/register-return' },
          { text: 'Terreinlijst bekijken', link: '/use-cases/view-yard-list' },
        ],
      },
      {
        text: 'Architectuur',
        items: [
          { text: 'Systeem en lagen', link: '/architecture/' },
          { text: 'Datamodel', link: '/architecture/data-model' },
          { text: 'Classes en flows', link: '/architecture/application-design' },
          { text: 'Besluiten (ADR)', link: '/architecture/decisions/' },
        ],
      },
      {
        text: 'Design',
        items: [{ text: 'Kleur, vorm en schermen', link: '/design/' }],
      },
      {
        text: 'Ontwikkelen',
        items: [
          { text: 'Werkwijze', link: '/development/workflow' },
          { text: 'Backendrichtlijnen', link: '/development/backend-guidelines' },
          { text: 'Frontendrichtlijnen', link: '/development/frontend-guidelines' },
          { text: 'Generieke componenten', link: '/development/components' },
          { text: 'Summary’s en commentaar', link: '/development/code-comments' },
          { text: 'Testen', link: '/development/testing' },
          { text: 'Documentatie beheren', link: '/development/documentation' },
        ],
      },
    ],
    outline: { level: [2, 3], label: 'Op deze pagina' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Zoeken', buttonAriaLabel: 'Zoek in de documentatie' },
          modal: {
            noResultsText: 'Geen resultaten voor',
            resetButtonTitle: 'Zoekopdracht wissen',
            footer: { selectText: 'selecteren', navigateText: 'navigeren', closeText: 'sluiten' },
          },
        },
      },
    },
    docFooter: { prev: 'Vorige pagina', next: 'Volgende pagina' },
    sidebarMenuLabel: 'Documentatiemenu',
    returnToTopLabel: 'Naar boven',
    darkModeSwitchLabel: 'Kleurthema',
  },
});
