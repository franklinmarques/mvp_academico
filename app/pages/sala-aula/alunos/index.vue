<script setup lang="ts">
// import {useSupabaseClient} from "@nuxtjs/supabase/dist/runtime/composables/useSupabaseClient";

const client = useSupabaseClient();
const {data} = await useAsyncData('admin_menu', async () => {
  return client.from('admin_menu').select('*');
});
console.log(data.value);
</script>

<template>
  <div>
    <BreadCrumb current-page="Alunos"/>
    Alunos
  </div>
</template>

<style scoped>

</style>
