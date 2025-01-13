<script setup lang="ts">
const menu = [
  {
    summary: 'Alocação de Sala',
    details: [
      {
        link: 'sala-aula/alunos',
        text: 'Alunos'
      },
      {
        link: 'sala-aula/responsavel',
        text: 'Responsável'
      }
    ]
  },
  {
    summary: 'Arquivo Morto',
    details: [
      {
        link: 'arquivo/aluno',
        text: 'Aluno'
      },
      {
        link: 'arquivo/curso',
        text: 'Curso'
      }
    ]
  }
];
</script>

<template>
  <aside
    id="default-sidebar"
    class="fixed w-64 overflow-y-auto z-40 h-screen transition-transform -translate-x-full sm:translate-x-0 max-h-[calc(100vh-100px)]"
    aria-label="Sidebar">
    <div class="h-full light:bg-gray-50">
      <ul class="menu menu-dropdown-toggle menu-sm space-y-1 font-medium uppercase">
        <li>
          <NuxtLink to="/" class="btn-primary">Página Inicial</NuxtLink>
        </li>
        <li v-for="item in menu" :key="item.summary">
          <details>
            <summary>{{ item.summary }}</summary>
            <ul>
              <li v-for="detail in item.details" :key="detail.link">
                <NuxtLink :to=detail.link class="btn-primary">{{ detail.text }}</NuxtLink>
              </li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>

</style>
