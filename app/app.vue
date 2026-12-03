<script setup lang="ts">
const router = useRouter()
const items = useBlogNavigation().map(item => ({ label: item.label, command: () => router.push(item.to) }))
</script>
<template>
  <Menubar :model="items"><template #start><strong>Blog</strong></template></Menubar>
  <main style="max-width: 1100px; margin: 1rem auto; padding: 1rem"><NuxtPage /></main>
</template>
