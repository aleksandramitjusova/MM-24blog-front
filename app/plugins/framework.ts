// The official Nuxt module installs the framework's Vue plugin automatically.
// Do not install it a second time here.
export default defineNuxtPlugin(() => ({
  provide: { uiFramework: 'primevue' }
}))
