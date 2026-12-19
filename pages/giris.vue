<script setup lang="ts">
// PAGE (CSR): giriş. ?redirect= ile gelindiyse girişten sonra o sayfaya dönülür.
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({
  title: 'Giriş Yap',
  description: 'Hesabınıza giriş yapın.',
  ogTitle: 'Giriş Yap | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Hesabınıza giriş yapın.',
  robots: 'noindex',
})

const route = useRoute()
const redirect = computed(() => (typeof route.query.redirect === 'string' ? safeRedirect(route.query.redirect) : undefined))
</script>

<template>
  <div>
    <h1 class="auth-title">Giriş Yap</h1>
    <BaseNotice v-if="redirect" class="auth-note"><p>Devam etmek için giriş yapın.</p></BaseNotice>
    <LoginForm :redirect="redirect" @success="navigateTo(safeRedirect(redirect))" />
  </div>
</template>
