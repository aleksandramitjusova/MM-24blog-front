// @nuxt/ui registers its Vue plugin through nuxt.config.ts.
// Use the framework's own color-mode composable in the application.
export default defineNuxtPlugin(() => {
  const colorMode = useColorMode()
  return { provide: { blogColorMode: colorMode } }
})
