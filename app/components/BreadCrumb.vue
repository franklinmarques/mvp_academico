<script setup lang="ts">
defineProps({
  // eslint-disable-next-line vue/require-default-prop
  currentPage: String,
});
//
// useHead({
//   title: `S.I.G.A. | ${props.currentPage}`
// });
</script>

<template>
  <div class="breadcrumbs text-sm">
<!--  <div class="breadcrumbs text-sm bg-gray-300 mb-3 px-4 py-2">-->
    <ul>
      <li>
        <NuxtLink to="/" class="link-primary">Página Inicial</NuxtLink>
      </li>
      <li>{{ currentPage }}</li>
    </ul>
  </div>
  <div class="divider mt-0"/>
</template>
