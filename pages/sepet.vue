<script setup lang="ts">
// PAGE (CSR): sepet. Veri cart store'undan (localStorage) gelir.
useSeoMeta({
  title: 'Sepetim',
  description: 'Sepetinizdeki ürünler ve sipariş özeti.',
  ogTitle: 'Sepetim | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Sepetinizdeki ürünler ve sipariş özeti.',
  robots: 'noindex',
})

const cart = useCartStore()
const imageUrl = useImageUrl()
cart.restore() // sayfa yalnızca istemcide çizilir; "sepet boş" ekranı bir an görünmesin

const confirming = ref(false)
function clearAll(): void {
  cart.clear()
  confirming.value = false
}
</script>

<template>
  <div class="container cart-page">
    <header class="page-head">
      <h1 class="page-head__title">Sepetim<template v-if="cart.count"> ({{ cart.count }})</template></h1>
    </header>

    <EmptyState v-if="!cart.items.length" icon="bag" title="Sepetiniz boş" description="Beğendiğiniz ürünleri sepete ekleyerek alışverişe başlayın.">
      <BaseButton @click="navigateTo('/kategoriler')">Alışverişe Başla</BaseButton>
    </EmptyState>

    <div v-else class="cart-page__cols">
      <section aria-label="Sepetteki ürünler">
        <BaseNotice :variant="cart.hasFreeShipping ? 'success' : 'info'">
          <p v-if="cart.hasFreeShipping">Standart kargonuz ücretsiz!</p>
          <p v-else>Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekleyin.</p>
        </BaseNotice>
        <CartLineItem
          v-for="item in cart.items"
          :key="`${item.productId}-${item.variantId}`"
          :item="item"
          :image-src="imageUrl(item.image)"
          @remove="cart.remove(item.productId, item.variantId)"
        >
          <template #quantity>
            <QuantitySelector
              size="sm"
              :max="item.maxStock"
              :model-value="item.quantity"
              @update:model-value="(q: number) => cart.setQuantity(item.productId, item.variantId, q)"
            />
          </template>
        </CartLineItem>
        <BaseButton variant="ghost" size="sm" class="cart-page__clear" @click="confirming = true"><BaseIcon name="trash" :size="14" /> Sepeti Boşalt</BaseButton>
      </section>
      <CheckoutSummary>
        <BaseButton block size="lg" @click="navigateTo('/odeme/adres')">Ödemeye Geç</BaseButton>
        <BaseButton block variant="outline" @click="navigateTo('/kategoriler')">Alışverişe Devam Et</BaseButton>
      </CheckoutSummary>
    </div>

    <ConfirmDialog :open="confirming" title="Sepeti boşalt" confirm-label="Boşalt" @close="confirming = false" @confirm="clearAll">
      Sepetinizdeki {{ cart.count }} ürün çıkarılacak.
    </ConfirmDialog>
  </div>
</template>

<style scoped>
.cart-page { padding-top: var(--space-6); }
.cart-page__cols { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: var(--space-8); align-items: start; }
.cart-page__clear { margin-top: var(--space-3); }
@media (max-width: 1023px) { .cart-page__cols { grid-template-columns: minmax(0, 1fr); gap: var(--space-6); } }
</style>
