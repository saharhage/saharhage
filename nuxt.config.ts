// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: [
    '@nuxt/fonts',
    '@vueuse/nuxt',
    '@nuxtjs/gtm'
  ],

  gtm: {
    id: 'GTM-TZG322RZ',      // your container ID
    enabled: true,           // can also tie to runtime env
    defer: false,            // load as soon as possible
    compatibility: true,     // SSR-friendly
    layer: 'dataLayer',      // default
    pageTracking: true       // auto pageview events on route change
  },

  css: [
    '~/assets/scss/main.scss'
  ],

  app: {
    head: {
      title: 'Sahar Hage - Full-Stack Developer & Digital Architect',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Websites, Apps & Digital Products That Convert. I help businesses bring their ideas to life with scalable solutions.' },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Sahar Hage' },
        { property: 'og:title', content: 'Websites, Apps & Digital Products That Convert.' },
        { property: 'og:description', content: 'I build high-performing websites and digital products that turn visitors into customers.' },
        { property: 'og:url', content: 'https://saharhage.com/' },
        { property: 'og:image', content: 'https://saharhage.com/og-cover.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },

        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Websites, Apps & Digital Products That Convert.' },
        { name: 'twitter:description', content: 'I build high-performing websites and digital products that turn visitors into customers.' },
        { name: 'twitter:image', content: 'https://saharhage.com/og-cover.jpg' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://assets.calendly.com/assets/external/widget.css' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      script: [{ src: 'https://assets.calendly.com/assets/external/widget.js', async: true }]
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