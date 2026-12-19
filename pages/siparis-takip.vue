<script setup lang="ts">
// PAGE (CSR): sipariş numarasıyla durum sorgulama. Güvenlik kuralları gereği üye yalnızca kendi siparişini görür.
import type { Order } from '~/types'

useSeoMeta({
  title: 'Sipariş Takip',
  description: 'Sipariş numaranızla siparişinizin durumunu öğrenin.',
  ogTitle: 'Sipariş Takip | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Sipariş numaranızla siparişinizin durumunu öğrenin.',
  robots: 'noindex',
})

const auth = useAuthStore()
const { findByNumber } = useOrders()

const form = reactive({ orderNumber: '' })
const { errors, validate, validateField } = useFormValidation(form, {
  orderNumber: [
    rules.required('Sipariş numarası zorunludur.'),
    (v) => (typeof v === 'string' && /^MC\d{6}$/i.test(v.trim())) || 'Sipariş numarası MC ve 6 rakamdan oluşur (ör. MC123456).',
  ],
})

const loading = ref(false)
const error = ref('')
/** undefined: henüz aranmadı, null: bulunamadı */
const order = ref<Order | null | undefined>()

async function search(): Promise<void> {
  if (!validate()) return
  loading.value = true
  error.value = ''
  order.value = undefined
  try {
    order.value = await findByNumber(form.orderNumber.trim().toUpperCase())
  } catch (e: unknown) {
    error.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container track">
    <header class="page-head">
      <h1 class="page-head__title">Sipariş Takip</h1>
      <p class="page-head__desc">Sipariş numaranızla siparişinizin durumunu öğrenin.</p>
    </header>
    <BaseSkeleton v-if="!auth.ready" height="120px" />
    <EmptyState v-else-if="!auth.isLoggedIn" icon="lock" title="Giriş yapmalısınız" description="Siparişiniz yalnızca size gösterilir; devam etmek için giriş yapın.">
      <BaseButton @click="navigateTo('/giris?redirect=/siparis-takip')">Giriş Yap</BaseButton>
    </EmptyState>
    <template v-else>
      <form class="track__form" novalidate @submit.prevent="search">
        <FormField v-slot="{ id, invalid }" class="track__field" label="Sipariş Numarası" :error="errors.orderNumber" required>
          <BaseInput :id="id" v-model="form.orderNumber" placeholder="MC123456" maxlength="8" :invalid="invalid" @blur="form.orderNumber && validateField('orderNumber')" />
        </FormField>
        <BaseButton type="submit" size="lg" :loading="loading">Sorgula</BaseButton>
      </form>
      <ErrorState v-if="error" :message="error" @retry="search" />
      <EmptyState v-else-if="order === null" icon="package" title="Sipariş bulunamadı" description="Numarayı kontrol edin. Yalnızca kendi hesabınızla verdiğiniz siparişleri sorgulayabilirsiniz." />
      <template v-else-if="order">
        <h2 class="track__number">{{ order.orderNumber }} · {{ formatDate(order.createdAt) }}</h2>
        <OrderDetail :order="order" />
      </template>
    </template>
  </div>
</template>

<style scoped>
.track { max-width: 860px; padding-top: var(--space-6); }
.track__form { display: flex; align-items: flex-end; flex-wrap: wrap; gap: var(--space-3); margin-bottom: var(--space-6); }
.track__field { flex: 1 1 240px; }
.track__number { font-size: var(--fs-md); font-weight: 800; }
</style>
