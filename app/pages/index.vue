<script setup lang="ts">
type Post = { id: number; title: string; snippet?: string; author?: string }
const page = ref(1)
const { data, error, status, refresh } = await useFetch<{ data: Post[]; current_page: number; last_page: number }>('/api/posts', { query: { page } })
</script>
<template>
  <section>
    <h1>Blog posts</h1>
    <p v-if="status === 'pending'">Loading...</p>
    <p v-else-if="error">Blog API is unavailable. Start the Laravel blog on port 8000. <button @click="refresh()">Retry</button></p>
    <template v-else>
      <article v-for="post in data?.data" :key="post.id">
        <h2>{{ post.title }}</h2><p>{{ post.snippet }}</p><small>{{ post.author }}</small>
      </article>
      <p v-if="!data?.data?.length">No posts yet.</p>
      <button :disabled="page <= 1" @click="page--">Previous</button>
      <span> Page {{ page }} </span>
      <button :disabled="!data || page >= data.last_page" @click="page++">Next</button>
    </template>
  </section>
</template>
