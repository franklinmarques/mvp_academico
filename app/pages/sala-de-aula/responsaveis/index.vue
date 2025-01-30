<script setup lang="ts">

import type {SalaAulaResponsavel} from "#shared/types";

const client = useSupabaseClient();

async function getResponsaveis() {
  const {data} = await client
    .from('sala_aula_responsavel')
    .select('id,nome,prioridade')
    .order('id')
    .limit(10);
  return data && data.length > 0 ? data : [];
}

const responsaveis: SalaAulaResponsavel[] = await getResponsaveis();

</script>

<template>
  <div>
    <BreadCrumb current-page="Responsáveis"/>
    <div class="flex justify-between items-end">
      <h4 class="card-title font-medium text-2xl mt-4">Responsáveis</h4>
      <button
        class="btn btn-sm btn-primary" title="Criar responsável"
        onclick="document.getElementById('my_modal_1').showModal()">
        <Icon size="1rem" name="ph:plus"/>
      </button>
    </div>

    <dialog id="my_modal_1" class="modal">
      <div class="modal-box">
        <h3 class="text-2xl">Criar responsável</h3>
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
        <div class="divider"/>
        <form method="dialog">
          <div class="mb-6">
            <label for="nome" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Nome *</label>
            <input
              id="nome" name="nome" type="text"
              class="text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              required>
          </div>
          <div class="mb-6">
            <label
              for="prioridade"
              class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Prioridade</label>
            <input
              id="prioridade" name="prioridade" type="number"
              class="text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              required>
          </div>
        </form>
        <div class="divider"/>
        <div class="modal-action">
          <button class="btn">Fechar</button>
          <button class="btn btn-primary">Criar</button>
        </div>
      </div>
    </dialog>

    <div class="divider mx-0 w-screen"/>

    <div class="overflow-x-auto pt-4">
      <table class="table table-xs table-zebra-zebra table-auto">
        <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Prioridade</th>
          <th class="text-center">Ações</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="responsavel in responsaveis" :key="responsavel.id">
          <th class="text-right">{{ responsavel.id }}</th>
          <td>{{ responsavel.nome }}</td>
          <td>{{ responsavel.prioridade }}</td>
          <td class="text-center">
            <button class="btn btn-xs btn-info" title="Visualizar">
              <Icon size="1rem" name="ph:eye"/>
            </button>
            <button class="btn btn-xs btn-warning" title="Editar">
              <Icon size="1rem" name="ph:pencil"/>
            </button>
            <button class="btn btn-xs btn-error" title="Excluir">
              <Icon size="1rem" name="ph:trash"/>
            </button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>

</style>
