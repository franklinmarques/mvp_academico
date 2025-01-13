<script setup lang="ts">

</script>
<template>
  <div>
    <BreadCrumb current-page="Home"/>
    <div class="card card-compact w-full bg-base-100 shadow-md border border-neutral-400">
      <div class="card-body">
        <h4 class="card-title font-medium">Tutoriais</h4>
        <div class="divider my-0"/>
        <div class="card-actions py-2">
          <button class="btn btn-sm btn-primary" onclick="my_modal_1.showModal()">
            <Icon name="heroicons:video-camera-20-solid"/>
            Coordenador Acadêmico - Avaliar Candidato
          </button>
          <dialog id="my_modal_1" class="modal">
            <div class="modal-box w-11/12 max-w-7xl">
              <form method="dialog" class="modal-backdrop">
                <button class="btn btn-sm btn-circle absolute right-2 top-2">✕</button>
              </form>
              <h3 class="text-lg font-bold">Vídeo Tutorial</h3>
              <div class="divider my-0"/>
              <iframe
                width="100%" height="600" src="https://www.youtube.com/embed/Qf0JEoYBuaM"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"/>
            </div>
          </dialog>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
