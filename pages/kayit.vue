<script setup lang="ts">
// PAGE (CSR): üye olma.
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({
  title: 'Üye Ol',
  description: 'Marmara Çizgi Dükkan klonuna üye olun.',
  ogTitle: 'Üye Ol | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Marmara Çizgi Dükkan klonuna üye olun.',
  robots: 'noindex',
})

const route = useRoute()
const loginLink = computed(() =>
  typeof route.query.redirect === 'string' ? `/giris?redirect=${encodeURIComponent(route.query.redirect)}` : '/giris',
)
</script>

<template>
  <div>
    <h1 class="auth-title">Üye Ol</h1>
    <RegisterForm @success="navigateTo(safeRedirect(route.query.redirect))" />
    <p class="auth-alt">Zaten üye misiniz? <BaseLink :to="loginLink" variant="underline">Giriş yapın</BaseLink></p>
  </div>
</template>
