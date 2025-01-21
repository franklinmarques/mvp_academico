<script setup lang="ts">
definePageMeta({
  layout: false,
});

useHead({
  title: 'S.I.G.A. | Login'
});

const matricula = ref('');

async function enviarMatricula() {
  console.log(matricula.value);
}
</script>

<template>
  <NuxtLayout name="guest">
    <img class="max-w-xl h-32" src="/logo.png" alt="logo">
    <div class="card bg-secondary text-secondary-content p-6 mb-32 h-325 space-y-4 md:space-y-6 sm:p-8 shadow-xl">
      <h5 class="text-center text-lg mb-5 leading-tight tracking-tight">
        <strong>S.I.G.A.</strong><br>
        Sistema Integrado de Gestão Acadêmica
      </h5>
      <p>Por favor, informe sua matrícula abaixo:</p>
      <form id="esqueceusenhaform" class="space-y-3 md:space-y-4" action="#" @submit.prevent="enviarMatricula">
        <div>
          <label for="esqueceusenhaform-matricula">Matrícula <span class="text-red-600">*</span></label>
          <input
            id="esqueceusenhaform-matricula" v-model="matricula" type="text"
            maxlength="20" class="input input-bordered w-full text-white" required>
        </div>
        <div class="card-actions justify-between items-end">
          <NuxtLink to="/login" class="link link-primary">&lt;&lt; Login</NuxtLink>
          <button type="submit" class="btn btn-sm btn-outline btn-primary">Enviar</button>
        </div>
      </form>
    </div>
  </NuxtLayout>
</template>

<style scoped>

</style>
