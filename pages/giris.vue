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
    <!-- Hedef sitedeki "ÜYE GİRİŞİ | ÜYE KAYIT" sekmeleri -->
    <nav class="auth-tabs" aria-label="Üyelik">
      <NuxtLink to="/giris" class="auth-tabs__link is-active" aria-current="page">Üye Girişi</NuxtLink>
      <NuxtLink to="/kayit" class="auth-tabs__link">Üye Kayıt</NuxtLink>
    </nav>
    <h1 class="auth-title visually-hidden">Giriş Yap</h1>
    <BaseNotice v-if="redirect" class="auth-note"><p>Devam etmek için giriş yapın.</p></BaseNotice>
    <LoginForm :redirect="redirect" @success="navigateTo(safeRedirect(redirect))" />
  </div>
</template>
