<script setup lang="ts">
const items = useBlogNavigation()
</script>
<template>
  <UApp>
    <UHeader title="Blog"><UNavigationMenu :items="items" /><template #body><UNavigationMenu :items="items" orientation="vertical" /></template></UHeader>
    <UContainer><NuxtPage /></UContainer>
  </UApp>
</template>
