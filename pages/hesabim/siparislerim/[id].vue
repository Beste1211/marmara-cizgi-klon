<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): sipariş detayı ve iptal.
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Sipariş Detayı', robots: 'noindex' })

const id = String(useRoute().params.id)
const orders = useOrders()
const { data: order, status, error, refresh } = useAsyncData(`siparis-${id}`, () => orders.get(id), { lazy: true })
</script>

<template>
  <div>
    <BaseLink to="/hesabim/siparislerim" variant="underline">← Siparişlerim</BaseLink>
    <header class="page-head">
      <h1 class="page-head__title">Sipariş {{ order?.orderNumber }}</h1>
      <p v-if="order" class="page-head__desc">{{ formatDate(order.createdAt) }}</p>
    </header>
    <ErrorState v-if="error" :message="error.message" @retry="refresh()" />
    <BaseSkeleton v-else-if="status !== 'success' && !order" height="320px" />
    <EmptyState v-else-if="!order" icon="package" title="Sipariş bulunamadı" description="Bu sipariş yok ya da hesabınıza ait değil." />
    <OrderDetail v-else :order="order" cancellable @cancelled="refresh()" />
  </div>
</template>
