<script setup lang="ts">
const date = new Date();
</script>

<template>
  <footer class="footer fixed bottom-0 bg-primary footer-center text-base-content p-2">
    <aside>
      <p>© SIGA PUC Rio {{ date.getFullYear() }}</p>
    </aside>
  </footer>
</template>

<style scoped>

</style>
