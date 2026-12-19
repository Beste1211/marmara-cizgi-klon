<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): profil bilgileri.
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Profilim', robots: 'noindex' })

const auth = useAuthStore()
</script>

<template>
  <div>
    <h1 class="page-head__title">Profilim</h1>
    <template v-if="auth.user">
      <p class="page-head__desc">Üyelik tarihi: {{ formatDate(auth.user.createdAt) }}</p>
      <ProfileForm :key="auth.user.uid" :user="auth.user" class="profile-page__form" />
    </template>
  </div>
</template>

<style scoped>
.profile-page__form { margin-top: var(--space-6); }
</style>
