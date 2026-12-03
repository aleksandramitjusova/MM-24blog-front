export default defineEventHandler(async (event) => {
  const page = Math.max(1, Number(getQuery(event).page) || 1)
  const config = useRuntimeConfig(event)
  return await $fetch('/api/posts', { baseURL: config.public.apiBase, query: { page }, headers: { Accept: 'application/json' } })
})
