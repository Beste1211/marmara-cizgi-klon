<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): adres yönetimi.
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Adreslerim', robots: 'noindex' })
</script>

<template>
  <div>
    <header class="page-head"><h1 class="page-head__title">Adreslerim</h1></header>
    <AddressBook />
  </div>
</template>
