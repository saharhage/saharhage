// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: [
    '@nuxt/fonts',
    '@vueuse/nuxt'
  ],

  css: [
    '~/assets/scss/main.scss'
  ],



  app: {
    head: {
      title: 'Sahar Hage - Full-Stack Developer & Digital Architect',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Websites, Apps & Digital Products That Convert. I help businesses bring their ideas to life with scalable solutions.' 
        }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://assets.calendly.com/assets/external/widget.css' }
      ],
      script: [
        { src: 'https://assets.calendly.com/assets/external/widget.js', async: true }
      ]
    }
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "~/assets/scss/variables.scss";`
        }
      }
    }
  }
})
