// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/fonts',
    '@vueuse/nuxt',
  ],

  css: [
    '~/assets/scss/main.scss'
  ],

  app: {
    head: {
      title: 'Sahar Hage - Co-founder & CEO, Sato Builds',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: "Sahar Hage, co-founder and CEO of Sato Builds. I design and build products for founders and marketing agencies, then stay while they grow." },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Sahar Hage' },
        { property: 'og:title', content: "Software you won't have to rebuild." },
        { property: 'og:description', content: 'Sahar Hage, co-founder and CEO of Sato Builds. Products for founders and marketing agencies, built to last past the handover.' },
        { property: 'og:url', content: 'https://saharhage.com/' },
        { property: 'og:image', content: 'https://saharhage.com/og-cover.png' },
        { property: 'og:image:alt', content: 'Sahar Hage, co-founder and CEO of Sato Builds' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },

        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: "Software you won't have to rebuild." },
        { name: 'twitter:description', content: 'Sahar Hage, co-founder and CEO of Sato Builds. Products for founders and marketing agencies, built to last past the handover.' },
        { name: 'twitter:image', content: 'https://saharhage.com/og-cover.png' }
      ],
      link: [
        { rel: 'canonical', href: 'https://saharhage.com/' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ]
      // The booking embed (cal.com) loads on first click, not on every route.
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/assets/scss/variables.scss";`
        }
      }
    }
  }
})
