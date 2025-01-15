<script setup lang="ts">
import type {NuxtError} from '#app'

const props = defineProps({
  error: Object as () => NuxtError
})
</script>

<template>
  <div class="text-center">
    <h1>Erro {{ error?.statusCode }}</h1>
    <h2>{{ error?.statusMessage }}</h2>
    <NuxtLink class="btn btn-neutral" to="/">Go back home</NuxtLink>
  </div>
</template>
