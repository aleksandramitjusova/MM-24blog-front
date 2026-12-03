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
      <Button label="Retry" @click="refresh()" />
    </div>
    <template v-else>
      <div class="post-grid">
        <Card v-for="post in data?.data" :key="post.id"><template #title>{{ post.title }}</template><template #subtitle>{{ post.author }}</template><template #content>{{ post.snippet }}</template></Card>
      </div>
      <p v-if="!data?.data?.length">No posts yet.</p>
      <div class="paging">
        <Button label="Previous" :disabled="page <= 1" @click="page--" /><span>Page {{ page }}</span><Button label="Next" :disabled="!data || page >= data.last_page" @click="page++" />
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
