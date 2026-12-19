<script setup lang="ts">
// PAGE (CSR): şifre sıfırlama bağlantısı isteme.
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({
  title: 'Şifre Sıfırlama',
  description: 'Şifrenizi yenilemek için e-posta ile bağlantı isteyin.',
  ogTitle: 'Şifre Sıfırlama | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Şifrenizi yenilemek için e-posta ile bağlantı isteyin.',
  robots: 'noindex',
})
</script>

<template>
  <div>
    <h1 class="auth-title">Şifremi Unuttum</h1>
    <p class="auth-lead">E-posta adresinizi yazın, size şifrenizi yenileyeceğiniz bir bağlantı gönderelim.</p>
    <PasswordResetForm />
    <p class="auth-alt"><BaseLink to="/giris" variant="underline">Girişe dön</BaseLink></p>
  </div>
</template>
