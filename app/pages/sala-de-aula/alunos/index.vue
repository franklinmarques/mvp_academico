<script setup lang="ts">

const client = useSupabaseClient();

async function getAdminMenu() {
  const {data} = await client
    .from('admin_menu')
    .select('id,name,parent,route,permission')
    .order('parent,route');
  return data;
}

const menu = await getAdminMenu();
console.log(menu);

</script>

<template>
  <div>
    <BreadCrumb current-page="Alunos"/>
    Alunos
  </div>
</template>

<style scoped>

</style>
