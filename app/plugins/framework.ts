import { createVuetify } from 'vuetify'
import { VApp, VAppBar, VAppBarTitle, VBtn, VMain, VContainer, VCard } from 'vuetify/components'
export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(createVuetify({ ssr: true, components: { VApp, VAppBar, VAppBarTitle, VBtn, VMain, VContainer, VCard } }))
})
