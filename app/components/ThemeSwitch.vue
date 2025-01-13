<script setup lang="ts">
import {onMounted} from 'vue';

onMounted(() => {
  let isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  // isDarkMode = !isDarkMode && localStorage.getItem('daisyui-theme') === 'dark';
  // themeChange(false);
  // themeChange(!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches))
});
</script>

<template>
  <div class="dropdown dropdown-end">
    <div tabindex="0" role="button" class="btn btn-ghost rounded-btn">
      <Icon size="1.8rem" name="ph:circle-half-fill"/>
    </div>
    <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-4 w-52 p-2 shadow">
      <li><a>
        <Icon size="1.4rem" name="ph:sun"/>
        Modo claro</a></li>
      <li><a>
        <Icon size="1.4rem" name="ph:moon"/>
        Modo escuro</a></li>
      <li><a>
        <Icon size="1.4rem" name="ph:circle-half-fill"/>
        Modo automático</a></li>
    </ul>
  </div>
</template>

<style scoped>

</style>
