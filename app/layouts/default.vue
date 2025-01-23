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
      <div class="flex-none">
        <main
          class="fixed w-full overflow-y-auto h-screen grow px-12 py-6 mr-1 max-w-[calc(100vw-276px)] max-h-[calc(100vh-92px)]">
          <slot/>
        </main>
      </div>
    </div>
    <AppFooter/>
  </div>
</template>

<style scoped>

</style>
