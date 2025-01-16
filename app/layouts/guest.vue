<script setup lang="ts">

</script>

<template>
  <section class="bg-gray-50 dark:bg-gray-900 mx-auto min-h-screen">
    <div class="flex justify-end w-full">
      <ThemeSwitch/>
    </div>
    <main class="flex flex-col items-center justify-center my-auto">
      <slot/>
    </main>
  </section>
</template>

<style scoped>

</style>
