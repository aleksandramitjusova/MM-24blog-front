<script setup lang="ts">
const items = useBlogNavigation()
</script>
<template>
  <VApp>
    <VAppBar><VAppBarTitle>Blog</VAppBarTitle><VBtn v-for="item in items" :key="item.to" :to="item.to" variant="text">{{ item.label }}</VBtn></VAppBar>
    <VMain><VContainer><NuxtPage /></VContainer></VMain>
  </VApp>
</template>
