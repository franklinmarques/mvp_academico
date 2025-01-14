// import {useSupabaseClient} from "@nuxtjs/supabase/dist/runtime/composables/useSupabaseClient";
//
// const client = useSupabaseClient();
// const {data} = await useAsyncData('admin_menu', async() => {
//   return client.from('admin_menu');
// });

export default defineEventHandler(async () => {
  return 'data'
})
