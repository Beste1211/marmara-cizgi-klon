<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): sipariş onayı.
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Siparişiniz Alındı', robots: 'noindex' })

const id = String(useRoute().params.id)
const orders = useOrders()
const { data: order, status, error, refresh } = useAsyncData(`siparis-onay-${id}`, () => orders.get(id), { lazy: true })
</script>

<template>
  <div class="container confirm-page">
    <ErrorState v-if="error" :message="error.message" @retry="refresh()" />
    <BaseSkeleton v-else-if="status !== 'success' && !order" height="320px" />
    <EmptyState v-else-if="!order" icon="package" title="Sipariş bulunamadı" description="Bu sipariş yok ya da hesabınıza ait değil.">
      <BaseButton @click="navigateTo('/hesabim/siparislerim')">Siparişlerim</BaseButton>
    </EmptyState>
    <template v-else>
      <header class="confirm-page__head">
        <span class="confirm-page__check"><BaseIcon name="check" :size="32" :stroke-width="3" /></span>
        <h1 class="page-head__title">Siparişiniz alındı</h1>
        <p>Sipariş numaranız: <strong>{{ order.orderNumber }}</strong></p>
      </header>
      <BaseNotice variant="warning" class="confirm-page__note">
        <p>Bu bir eğitim projesidir: <strong>ödeme alınmadı, ürün gönderilmeyecek.</strong></p>
        <p v-if="order.paymentMethod === 'havale'">Örnek hesap: TR00 0000 0000 0000 0000 0000 00. Bu hesap gerçek değildir, para göndermeyin.</p>
      </BaseNotice>
      <OrderDetail :order="order" />
      <div class="confirm-page__actions">
        <BaseButton @click="navigateTo('/hesabim/siparislerim')">Siparişlerim</BaseButton>
        <BaseButton variant="outline" @click="navigateTo('/')">Alışverişe Devam Et</BaseButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.confirm-page { max-width: 860px; padding-top: var(--space-8); }
.confirm-page__head { text-align: center; margin-bottom: var(--space-6); }
.confirm-page__check { display: inline-grid; place-items: center; width: 64px; height: 64px; margin-bottom: var(--space-3); border-radius: 50%; background: var(--c-accent); }
.confirm-page__note { margin-bottom: var(--space-6); }
.confirm-page__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); margin-top: var(--space-6); }
</style>
