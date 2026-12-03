<script setup lang="ts">
type Post = { id: number; title: string; snippet?: string; author?: string }
const page = ref(1)
const { data, error, status, refresh } = await useFetch<{ data: Post[]; current_page: number; last_page: number }>('/api/posts', { query: { page } })
</script>
<template>
  <section class="blog-page">
    <h1>Blog posts</h1>
    <p v-if="status === 'pending'" role="status">Loading...</p>
    <div v-else-if="error" role="alert">
      Blog API is unavailable. Start the Laravel blog on port 8000.
      <UButton @click="refresh()">Retry</UButton>
    </div>
    <template v-else>
      <div class="post-grid">
        <UCard v-for="post in data?.data" :key="post.id"><template #header><h2>{{ post.title }}</h2></template><p>{{ post.snippet }}</p><template #footer>{{ post.author }}</template></UCard>
      </div>
      <p v-if="!data?.data?.length">No posts yet.</p>
      <div class="paging">
        <UButton :disabled="page <= 1" @click="page--">Previous</UButton><span>Page {{ page }}</span><UButton :disabled="!data || page >= data.last_page" @click="page++">Next</UButton>
      </div>
    </template>
  </section>
</template>
<style scoped>
.blog-page { padding: 1rem 0; }
h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 1rem; }
h2 { font-weight: 600; }
.post-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 1rem; }
.paging { display: flex; align-items: center; gap: 1rem; margin-top: 1rem; }
</style>
