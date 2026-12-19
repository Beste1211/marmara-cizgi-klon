<script setup lang="ts">
// PAGE (CSR): ödeme 2/3 — kargo yöntemi (GET /api/shipping-methods).
import type { ShippingMethod } from '~/types'

definePageMeta({
  layout: 'checkout',
  middleware: ['cart-not-empty', 'auth', () => (useCheckoutStore().shippingAddress ? undefined : navigateTo('/odeme/adres'))],
})
useSeoMeta({ title: 'Kargo Seçimi', robots: 'noindex' })

const checkout = useCheckoutStore()
const api = useApi()
const { data: methods, error, refresh } = useAsyncData('odeme-kargo', () => api.get<ShippingMethod[]>('/shipping-methods'), { lazy: true })

const selectedId = computed({
  get: () => checkout.shippingMethod?.id ?? '',
  set: (id: string) => {
    checkout.shippingMethod = methods.value?.find((m) => m.id === id) ?? null
  },
})
watch(methods, (list) => {
  if (!checkout.shippingMethod && list?.[0]) checkout.shippingMethod = list[0]
}, { immediate: true })
</script>

<template>
  <div class="checkout-grid">
    <section>
      <h1 class="checkout-title">Kargo Seçimi</h1>
      <ErrorState v-if="error" :message="apiErrorMessage(error)" @retry="refresh()" />
      <div v-else-if="!methods" class="options"><BaseSkeleton v-for="i in 3" :key="i" height="76px" /></div>
      <EmptyState v-else-if="!methods.length" icon="truck" title="Kargo seçeneği bulunamadı" />
      <div v-else class="options" role="radiogroup" aria-label="Kargo yöntemi">
        <ShippingOption v-for="m in methods" :key="m.id" v-model="selectedId" :method="m" :price="checkout.priceOf(m)" />
      </div>
    </section>
    <CheckoutSummary show-items :totals="checkout.totals">
      <BaseButton block size="lg" :disabled="!checkout.shippingMethod" @click="navigateTo('/odeme/odeme')">Ödemeye Geç</BaseButton>
      <BaseButton block variant="ghost" @click="navigateTo('/odeme/adres')">Adrese Dön</BaseButton>
    </CheckoutSummary>
  </div>
</template>

<style scoped>
.options { display: flex; flex-direction: column; gap: var(--space-3); }
</style>
