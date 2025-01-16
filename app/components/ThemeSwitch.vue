<script setup lang="ts">
import {onMounted} from 'vue';

onMounted(() => {
  let isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  // isDarkMode = !isDarkMode && localStorage.getItem('daisyui-theme') === 'dark';
  // themeChange(false);
  // themeChange(!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches))
});

const theme = ref('');

function themeChange(theme: string) {
  theme.value = theme;
console.log(theme);
}
</script>

<template>
  <div class="dropdown dropdown-end">
    <div tabindex="0" role="button" class="btn btn-ghost rounded-btn">
      <Icon size="1.8rem" name="ph:circle-half-fill"/>
    </div>
    <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-4 w-52 p-2 shadow">
      <li><a role="button" tabindex="-1" @click="themeChange('light')">
        <Icon size="1.4rem" name="ph:sun"/>
        Modo claro <div class="badge">{{ theme === 'light' ? '1' : '' }}</div></a></li>
      <li><a role="button" tabindex="-1" @click="themeChange('dark')">
        <Icon size="1.4rem" name="ph:moon"/>
        Modo escuro  <div class="badge">{{ theme === 'dark' ? '1' : '' }}</div></a></li>
      <li><a role="button" tabindex="-1" @click="themeChange('')">
        <Icon size="1.4rem" name="ph:circle-half-fill"/>
        Modo automático  <div class="badge">{{ theme === '' ? '1' : '' }}</div></a></li>
    </ul>
  </div>
</template>

<style scoped>

</style>
