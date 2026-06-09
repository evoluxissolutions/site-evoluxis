// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-07-15',
  devtools: { enabled: true },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Evoluxis Solutions',
      meta: [
        {name: 'description', content: 'Soluções inteligentes para abertura, regularização e organização empresarial.'},
        { property: 'og:locale', content: 'pt_BR' },
        { property: 'og:type', content: 'website' },
        { property: 'og:author', content: 'Evoluxis Solutions' },
        { property: 'og:site_name', content: 'Evoluxis Solutions' },
        { property: 'twitter:card', content: 'summary' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      ],
      script: [],
      bodyAttrs: {
        id: 'body',
        class: 'tv-magic-cursor'
      }
    }
  },
  css: [
    '~/assets/css/site.css',
  ],
})
