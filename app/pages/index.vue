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
      <VBtn @click="refresh()">Retry</VBtn>
    </div>
    <template v-else>
      <div class="post-grid">
        <VCard v-for="post in data?.data" :key="post.id" :title="post.title" :subtitle="post.author" :text="post.snippet" />
      </div>
      <p v-if="!data?.data?.length">No posts yet.</p>
      <div class="paging">
        <VBtn :disabled="page <= 1" @click="page--">Previous</VBtn><span>Page {{ page }}</span><VBtn :disabled="!data || page >= data.last_page" @click="page++">Next</VBtn>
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
