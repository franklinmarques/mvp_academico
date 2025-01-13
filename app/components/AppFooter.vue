<script setup lang="ts">
const anoAtual = new Date().getFullYear();
</script>

<template>
  <footer class="footer fixed bottom-0 bg-primary footer-center text-base-content p-1">
    <aside>
      <p>© SIGA PUC Rio {{ anoAtual }}</p>
    </aside>
  </footer>
</template>

<style scoped>

</style>
