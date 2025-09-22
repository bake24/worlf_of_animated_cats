// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/scripts'],
  typescript: {
    strict: false,
    typeCheck: false
  },
  app: {
    head: {
      title: 'Анимированный стикер с котиками',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Интерактивное приложение с анимированным стикером, содержащим милых котиков' },
        { name: 'keywords', content: 'nuxt, vue, typescript, анимации, котики, стикер' },
        { name: 'author', content: 'Senior Developer' },
        { property: 'og:title', content: 'Анимированный стикер с котиками' },
        { property: 'og:description', content: 'Интерактивное приложение с анимированным стикером, содержащим милых котиков' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Анимированный стикер с котиками' },
        { name: 'twitter:description', content: 'Интерактивное приложение с анимированным стикером, содержащим милых котиков' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap' }
      ]
    }
  }
})