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
      <Icon size="1.5rem" name="ph:monitor"/>
    </div>
    <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-4 w-36 p-2 shadow">
      <li><a role="button" tabindex="-1" @click="themeChange('light')">
        <Icon size="1.4rem" name="ph:sun"/>
        Claro
        <Icon v-if="theme === 'light'" size="1.4rem" name="ph:check-bold"/>
      </a></li>
      <li><a role="button" tabindex="-1" @click="themeChange('dark')">
        <Icon size="1.4rem" name="ph:moon"/>
        Escuro
        <Icon v-if="theme === 'dark'" size="1.4rem" name="ph:check-bold"/>
      </a></li>
      <li><a role="button" tabindex="-1" @click="themeChange('')">
        <Icon size="1.4rem" name="ph:monitor"/>
        Sistema
        <Icon v-if="theme === ''" size="1.4rem" name="ph:check-bold"/>
      </a></li>
    </ul>
  </div>
</template>

<style scoped>

</style>
