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
    <nav class="auth-tabs" aria-label="Üyelik">
      <NuxtLink :to="loginLink" class="auth-tabs__link">Üye Girişi</NuxtLink>
      <NuxtLink to="/kayit" class="auth-tabs__link is-active" aria-current="page">Üye Kayıt</NuxtLink>
    </nav>
    <h1 class="auth-title visually-hidden">Üye Ol</h1>
    <RegisterForm @success="navigateTo(safeRedirect(route.query.redirect))" />
    <p class="auth-alt">Zaten üye misiniz? <BaseLink :to="loginLink" variant="underline">Giriş yapın</BaseLink></p>
  </div>
</template>
