<script setup lang="ts">

</script>

<template>
  <div>
    <AppHeader/>
    <div class="flex w-full">
      <div class="flex-none w-64">
        <AppSidebar/>
      </div>
      <div class="divider divider-horizontal mx-0 h-screen"/>
      <main class="grow px-2 py-3 mr-1 overflow-y-auto">
        <slot/>
      </main>
    </div>
    <AppFooter/>
  </div>
</template>

<style scoped>

</style>
