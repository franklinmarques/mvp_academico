<script setup lang="ts">
const props = defineProps({
  currentPage: String,
});

useHead({
  title: `S.I.G.A. | ${props.currentPage}`
});
</script>

<template>
  <div class="bg-gray-200 mt-2 mb-3 px-4 py-2 text-md breadcrumbs">
    <ul>
      <li>
        <NuxtLink to="/" class="link-primary">Página inicial</NuxtLink>
      </li>
      <li>{{ currentPage }}</li>
    </ul>
  </div>
</template>