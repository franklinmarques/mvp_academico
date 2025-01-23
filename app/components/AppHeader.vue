<script setup lang="ts">
const supabase = useSupabaseClient();

const user = supabase.auth.getUser();

async function signOut(): Promise<void> {
  let {error} = await supabase.auth.signOut();

}
</script>

<template>
  <nav class="navbar px-6 sticky flex justify-between top-0 z-50 bg-primary text-primary-content shadow-md">
    <div class="w-full flex items-center justify-between">
      <NuxtImg src="/logo-puc_iag_siga.png" width="auto" height="48" usemap="#logo-puc_iag_siga"/>
      <map name="logo-puc_iag_siga">
        <area shape="rect" coords="-91,-38,-61,38" href="https://www.puc-rio.br" target="_blank" alt="PUC-Rio">
        <area shape="rect" coords="-60,-38,-11,38" href="https://iag.puc-rio.br" target="_blank" alt="IAG">
        <area shape="rect" coords="-10,-38,91,38" href="/" alt="S.I.G.A.">
      </map>
      <div>
        <span>Bem-vindo, {{ user.name ?? 'usuário' }}</span>
        <button class="btn btn-sm btn-primary" onclick="modal_sign_out.showModal()">
          <Icon name="heroicons:video-camera-20-solid"/>
          Sair
        </button>
        <dialog id="modal_sign_out" class="modal">
          <div class="modal-box">
            <h3 class="text-lg font-bold">Confirmação</h3>
            <p class="py-4">Deseja realmente sair do SIGA?</p>
            <div class="modal-action">
              <form method="dialog">
                <button class="btn">Não</button>
                <button class="btn">Sim</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
    </div>
    <div class="divider divider-horizontal"/>
    <div>
      <ThemeSwitch/>
    </div>
  </nav>
</template>

<style scoped>

</style>
