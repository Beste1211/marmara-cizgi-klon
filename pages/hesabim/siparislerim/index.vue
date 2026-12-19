<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): sipariş listesi (Firestore orders).
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Siparişlerim', robots: 'noindex' })

const orders = useOrders()
const { data, error, refresh } = useAsyncData('siparislerim', () => orders.list(), { lazy: true })
</script>

<template>
  <div>
    <header class="page-head"><h1 class="page-head__title">Siparişlerim</h1></header>
    <ErrorState v-if="error" :message="error.message" @retry="refresh()" />
    <div v-else-if="!data" class="account-list"><BaseSkeleton v-for="i in 3" :key="i" height="96px" /></div>
    <EmptyState v-else-if="!data.length" icon="package" title="Henüz siparişiniz yok" description="Verdiğiniz siparişler burada listelenir.">
      <BaseButton @click="navigateTo('/kategoriler')">Alışverişe Başla</BaseButton>
    </EmptyState>
    <div v-else class="account-list"><OrderCard v-for="o in data" :key="o.id" :order="o" /></div>
  </div>
</template>
