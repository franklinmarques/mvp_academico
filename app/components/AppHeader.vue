<script setup lang="ts">

</script>

<template>
  <nav class="navbar sticky flex justify-between top-0 z-50 bg-primary text-primary-content">
    <div>
      <NuxtImg src="/logo-puc_iag_siga.png" width="auto" height="48" usemap="#logo-puc_iag_siga"/>
      <map name="logo-puc_iag_siga">
        <area shape="rect" coords="-91,-38,-61,38" href="https://www.puc-rio.br" target="_blank" alt="PUC-Rio">
        <area shape="rect" coords="-60,-38,-11,38" href="https://iag.puc-rio.br" target="_blank" alt="IAG">
        <area shape="rect" coords="-10,-38,91,38" href="/" alt="S.I.G.A.">
      </map>
      <a class="btn btn-ghost normal-case text-xl">
      </a>
    </div>
    <div>
      <!--      <I18nSwitch/>-->
      <ThemeSwitch/>
    </div>
  </nav>
</template>

<style scoped>

</style>
