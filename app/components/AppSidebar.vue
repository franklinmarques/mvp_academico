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
      },
      {
        link: '/',
        text: 'Professores'
      },
      {
        link: '/',
        text: 'Períodos'
      },
      {
        link: '/',
        text: 'Turnos'
      },
      {
        link: '/',
        text: 'Status'
      },
      {
        link: '/',
        text: 'Cursos'
      },
      {
        link: '/',
        text: 'Disciplinas'
      },
      {
        link: '/',
        text: 'Feriados'
      },
      {
        link: '/',
        text: 'Equipamentos'
      },
      {
        link: '/',
        text: 'Softwares'
      },
      {
        link: '/',
        text: 'Tipos de sala'
      },
      {
        link: '/',
        text: 'Tipos de alocação'
      },
      {
        link: '/',
        text: 'Turmas'
      },
      {
        link: '/',
        text: 'Salas'
      },
      {
        link: '/',
        text: 'Alocações de salas'
      },
      {
        link: '/',
        text: 'Agenda de alocações de salas'
      },
      {
        link: '/',
        text: 'Painel de aulas/eventos'
      },
      {
        link: '/',
        text: 'Consulta de alocação de salas'
      },
      {
        link: '/',
        text: 'Convidados'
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
      },
      {
        link: '/',
        text: 'Documentos de alunos'
      },
      {
        link: '/',
        text: 'Documentos de turmas'
      },
      {
        link: '/',
        text: 'Turmas'
      }
    ]
  },
  {
    summary: 'Atividades complementares',
    details: [
      {
        link: '/',
        text: 'Alunos'
      },
    ]
  },
  {
    summary: 'Avaliação',
    details: [
      {
        link: '/',
        text: 'Escalas'
      },
      {
        link: '/',
        text: 'Perguntas'
      },
      {
        link: '/',
        text: 'Avaliações'
      },
      {
        link: '/',
        text: 'Respostas'
      },
      {
        link: '/',
        text: 'Sugestões'
      }
    ]
  },
  {
    summary: 'Carreira',
    details: [
      {
        link: '/',
        text: 'Atividades'
      },
      {
        link: '/',
        text: 'Inscrições'
      }
    ]
  },
  {
    summary: 'Controle de acesso',
    details: [
      {
        link: '/',
        text: 'Gerenciamento de solicitações'
      },
      {
        link: '/',
        text: 'Professores não vinculados'
      },
      {
        link: '/',
        text: 'Tipos'
      },
      {
        link: '/',
        text: 'Usuários extraordinários'
      },
      {
        link: '/',
        text: 'Usuários Telegram'
      }
    ]
  },
  {
    summary: 'CRM',
    details: [
      {
        link: '/',
        text: 'Tags'
      },
      {
        link: '/',
        text: 'Contatos'
      },
      {
        link: '/',
        text: 'Exportação'
      }
    ]
  },
  {
    summary: 'Empresas parceiras',
    details: [
      {
        link: '/',
        text: 'Empresas com desconto'
      },
      {
        link: '/',
        text: 'Empresas sem desconto'
      }
    ]
  },
  {
    summary: 'Eventos',
    details: [
      {
        link: '/',
        text: 'Departamentos'
      },
      {
        link: '/',
        text: 'Gerenciamento de eventos'
      },
      {
        link: '/',
        text: 'Áreas'
      }
    ]
  },
  {
    summary: 'Inscrições',
    details: [
      {
        link: '/',
        text: 'Gerenciamento de inscrição'
      },
      {
        link: '/',
        text: 'Empresas'
      },
      {
        link: '/',
        text: 'Pagamentos de empresas'
      },
      {
        link: '/',
        text: 'Edições'
      },
      {
        link: '/',
        text: 'Endereços'
      },
      {
        link: '/',
        text: 'Gerenciamento de cursos online'
      },
      {
        link: '/',
        text: 'Pagamentos de cursos online'
      },
      {
        link: '/',
        text: 'Gerenciamento de MBA'
      },
      {
        link: '/',
        text: 'Gerenciamento de aperfeiçoamento'
      },
      {
        link: '/',
        text: 'Gerenciamento de formações'
      },
      {
        link: '/',
        text: 'Gerenciamento de cursos livres'
      },
      {
        link: '/',
        text: 'Entrevistas'
      },
      {
        link: '/',
        text: 'Gerenciamento internacional'
      },
      {
        link: '/',
        text: 'Pagamentos de pré-matrículas'
      },
      {
        link: '/',
        text: 'Gerenciamento fale ao coordenador'
      },
      {
        link: '/',
        text: 'Gerenciamento mestrado acadêmico'
      },
      {
        link: '/',
        text: 'Meta SGU'
      },
      {
        link: '/',
        text: 'Feriados'
      },
      {
        link: '/',
        text: 'Gerenciamento mestrado internacional'
      },
      {
        link: '/',
        text: 'Tipos de professor'
      },
      {
        link: '/',
        text: 'Tipos de curso'
      },
      {
        link: '/',
        text: 'Cursos'
      },
      {
        link: '/',
        text: 'Professores'
      },
      {
        link: '/',
        text: 'Disciplinas'
      },
      {
        link: '/',
        text: 'Turnos'
      },
      {
        link: '/',
        text: 'Períodos'
      },
      {
        link: '/',
        text: 'Processos de seleção'
      },
      {
        link: '/',
        text: 'Candidatos'
      },
      {
        link: '/',
        text: 'Horarios professor'
      },
      {
        link: '/',
        text: 'Documentação'
      },
      {
        link: '/',
        text: 'Gerenciamento fale ao coordenador mestrado'
      }
    ]
  },
  {
    summary: 'Monitoria',
    details: [
      {
        link: '/',
        text: 'Horários'
      },
      {
        link: '/',
        text: 'Períodos'
      },
      {
        link: '/',
        text: 'Disciplinas'
      },
      {
        link: '/',
        text: 'Professores'
      },
      {
        link: '/',
        text: 'Cursos'
      },
      {
        link: '/',
        text: 'Gerenciamento de inscrições'
      },
      {
        link: '/',
        text: 'Processos de seleção'
      }
    ]
  },
  {
    summary: 'Relatórios',
    details: [
      {
        link: '/',
        text: 'Avaliações'
      },
      {
        link: '/',
        text: 'Inscrições'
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
    class="fixed w-64 px-2 py-4 overflow-y-auto z-40 h-screen transition-transform -translate-x-full sm:translate-x-0 shadow-lg">
    <div class="h-full light:bg-gray-50">
      <ul class="menu menu-dropdown-toggle menu-sm space-y-4 font-medium">
        <li class="uppercase">
          <NuxtLink to="/" class="btn-primary">Página Inicial</NuxtLink>
        </li>
        <li v-for="item in menu" :key="item.summary">
          <details open>
            <summary class="text-white uppercase">{{ item.summary }}</summary>
            <ul>
              <li v-for="detail in item.details" :key="detail.link">
                <NuxtLink :to=detail.link class="btn-primary">{{ detail.text }}</NuxtLink>
              </li>
            </ul>
          </details>
        </li>
        <li class="uppercase my-2">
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
