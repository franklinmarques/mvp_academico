<script setup lang="ts">
const anoAtual = new Date().getFullYear();
</script>

<template>
  <footer class="footer fixed bottom-0 right-0 z-30 max-w-[calc(100vw-264px)] bg-primary footer-center text-base-content shadow-md">
    <aside>
      <p>© SIGA PUC Rio {{ anoAtual }}</p>
    </aside>
  </footer>
</template>

<style scoped>

</style>
