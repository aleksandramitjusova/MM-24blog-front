export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['vuetify/styles'],
  build: { transpile: ['vuetify'] },
  runtimeConfig: { public: { apiBase: 'http://localhost:8000' } }
})
