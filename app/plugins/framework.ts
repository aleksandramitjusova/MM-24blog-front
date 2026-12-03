import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import Menubar from 'primevue/menubar'
import Button from 'primevue/button'
import Card from 'primevue/card'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(PrimeVue, { theme: { preset: Aura } })
  vueApp.component('Menubar', Menubar)
  vueApp.component('Button', Button)
  vueApp.component('Card', Card)
})
