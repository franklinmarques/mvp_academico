<script setup lang="ts">

import type {SalaAulaAluno} from "#shared/types";

const client = useSupabaseClient();

async function getAlunos() {
  const {data} = await client
    .from('sala_aula_aluno')
    .select('id,nome,matricula,email,email2')
    .order('id')
    .limit(10);
  return data && data.length > 0 ? data : [];
}

const alunos: SalaAulaAluno[] = await getAlunos();
</script>

<template>
  <div>
    <BreadCrumb current-page="Alunos"/>
    <h4 class="card-title font-medium text-2xl mt-4">Alunos</h4>
    <div class="divider mx-0 w-screen"/>
    <table class="table table-sm table-zebra-zebra w-full">
      <thead>
      <tr>
        <th>
          <label class="input input-bordered flex items-center">
            <input class="grow" name="id" placeholder="ID">
            <Icon size="1rem" name="ph:magnifying-glass"/>
          </label>
        </th>
        <th>
          <label class="input input-bordered flex items-center">
            <input class="grow" name="nome" placeholder="Nome">
            <Icon size="1rem" name="ph:magnifying-glass"/>
          </label>
        </th>
        <th>
          <label class="input input-bordered flex items-center">
            <input class="grow" name="matricula" placeholder="Matricula">
            <Icon size="1rem" name="ph:magnifying-glass"/>
          </label>
        </th>
        <th>
          <label class="input input-bordered flex items-center">
            <input class="grow" name="email" placeholder="E-mail">
            <Icon size="1rem" name="ph:magnifying-glass"/>
          </label>
        </th>
        <th>
          <label class="input input-bordered flex items-center">
            <input class="grow" name="email2" placeholder="E-mail2">
            <Icon size="1rem" name="ph:magnifying-glass"/>
          </label>
        </th>
        <th/>
      </tr>
      <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>Matrícula</th>
        <th>E-mail</th>
        <th>E-mail 2</th>
        <th>Ações</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="aluno in alunos" :key="aluno.id">
        <th class="text-right">{{ aluno.id }}</th>
        <td>{{ aluno.nome }}</td>
        <td>{{ aluno.matricula }}</td>
        <td>
          <a :href="'mailto:' + aluno.email">{{ aluno.email }}</a>
        </td>
        <td>{{ aluno.email2 }}</td>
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
      <tfoot>
      <tr>
        <th colspan="6">
          <div class="join">
            <button class="join-item btn">«</button>
            <button class="join-item btn">Page 22</button>
            <button class="join-item btn">»</button>
          </div>
        </th>
      </tr>
      </tfoot>
    </table>
  </div>
</template>

<style scoped>

</style>
