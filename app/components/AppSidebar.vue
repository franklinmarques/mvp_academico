<script setup lang="ts">
const menu = [
  {
    summary: 'Alocação de Sala',
    details: [
      {
        link: '/sala-de-aula/alunos',
        text: 'Alunos'
      },
      {
        link: '/sala-de-aula/responsaveis',
        text: 'Responsáveis'
      }
    ]
  },
  {
    summary: 'Arquivo Morto',
    details: [
      {
        link: '/arquivo/alunos',
        text: 'Alunos'
      },
      {
        link: '/arquivo/cursos',
        text: 'Cursos'
      }
    ]
  },
  {
    summary: 'Sistema',
    details: [
      {
        link: '/admin/menu',
        text: 'Menu'
      },
      {
        link: '/admin/menu-operacao',
        text: 'Menu Operação'
      },
      {
        link: '/admin/papeis',
        text: 'Papéis'
      },
      {
        link: '/admin/usuarios',
        text: 'Usuários'
      }
    ]
  }
];
</script>

<template>
  <aside
    id="default-sidebar" aria-label="Sidebar"
    class="fixed w-64 overflow-y-auto z-40 h-screen transition-transform -translate-x-full sm:translate-x-0 max-h-[calc(100vh-92px)]">
    <div class="h-full light:bg-gray-50">
      <ul class="menu menu-dropdown-toggle menu-sm space-y-1 font-medium uppercase">
        <li class="bg-secondary">
          <NuxtLink to="/" class="btn-primary">Página Inicial</NuxtLink>
        </li>
        <li v-for="item in menu" :key="item.summary" class="collapse2">
          <details>
            <summary class="bg-primary text-white">{{ item.summary }}</summary>
            <ul>
              <li v-for="detail in item.details" :key="detail.link">
                <NuxtLink :to=detail.link class="btn-primary">{{ detail.text }}</NuxtLink>
              </li>
            </ul>
          </details>
        </li>
        <li class="bg-secondary">
          <NuxtLink to="/login" class="btn-primary">Sair</NuxtLink>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.menu a {
  color: rgba(255, 255, 255, 0.8);
}

.collapse2:not(td):not(tr):not(colgroup) {
  visibility: visible;
}

.collapse2:not(td):not(tr):not(colgroup) {
  visibility: visible;
}

.collapse2 {
  visibility: collapse;
}

.collapse2 {
  position: relative;
  display: grid;
  overflow: hidden;
  grid-template-rows: max-content 0fr;
  transition: grid-template-rows 0.2s;
  width: 100%;
  border-radius: var(--rounded-box, 1rem);
}

.collapse2 {
  visibility: collapse;
}

.collapse2 {
  position: relative;
  display: grid;
  overflow: hidden;
  grid-template-rows: max-content 0fr;
  transition: grid-template-rows 0.2s;
  width: 100%;
  border-radius: var(--rounded-box, 1rem);
}
</style>
