// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  future: {compatibilityVersion: 4},
  devtools: {enabled: true},
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/image',
  ],
  css: ['~/assets/css/main.css'],
  supabase: {
    redirect: false
    // url: process.env.NUXT_PUBLIC_SUPABASE_URL,
    // key: process.env.NUXT_PUBLIC_SUPABASE_KEY,
  }
})
