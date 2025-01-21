<script setup lang="ts">
definePageMeta({layout: false,});
useHead({title: 'S.I.G.A. | Login'});

const username = ref('');
const password = ref('');
const rememberMe = ref(false);
const errorMsg = ref('');

const client = useSupabaseClient();

async function signIn() {
  const {error} = await client.auth.signInWithPassword({
    email: username.value,
    password: password.value
  })
  if (error) {
    errorMsg.value = error.message;
  } else {
    navigateTo('/');
  }
}
</script>

<template>
  <NuxtLayout name="guest">
    <img class="max-w-xl h-32" src="/logo.png" alt="logo">
    <div class="card bg-secondary text-secondary-content p-6 mb-20 space-y-4 md:space-y-6 sm:p-8 shadow-xl">
      <h5 class="text-center text-lg leading-tight tracking-tight">
        <strong>S.I.G.A.</strong><br>
        Sistema Integrado de Gestão Acadêmica
      </h5>
      <form class="space-y-3 md:space-y-4" action="#" @submit.prevent="signIn">
        <div>
          <label for="loginform-username" class="sr-only">Nome do usuário</label>
          <input
            id="loginform-username" v-model="username" type="text" placeholder="Nome do usuário"
            class="input input-bordered w-full text-neutral dark:text-white" required>
        </div>
        <div>
          <label for="loginform-password" class="sr-only">Senha</label>
          <input
            id="loginform-password" v-model="password" type="password" placeholder="Senha"
            class="input input-bordered w-full text-neutral dark:text-white" required>
        </div>
        <span class="text-red-400">{{ errorMsg }}</span>
        <div class="card-actions justify-between items-end">
          <div class="w-fit">
            <div class="form-control">
              <label class="label cursor-pointer justify-start">
                <input
                  id="loginform-rememberme" v-model="rememberMe" type="checkbox" value="1"
                  class="checkbox checkbox-primary checkbox-xs">
                <span class="text-secondary-content ml-1">Lembre-me</span>
              </label>
            </div>
            <NuxtLink to="/esqueci-minha-senha" class="link link-primary">Esqueci minha senha</NuxtLink>
          </div>
          <button type="submit" class="btn btn-sm btn-outline btn-primary">Entrar</button>
        </div>
      </form>
    </div>
  </NuxtLayout>
</template>

<style scoped>

</style>
