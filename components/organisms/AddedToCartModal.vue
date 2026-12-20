<script setup lang="ts">
// ORGANISM: sepete ekleme onayı. Hedef sitedeki gibi ekranın ortasında "Ürün Başarıyla Sepete Eklendi"
// kutusu açılır: eklenen ürün (görsel, marka, ad, fiyat, adet) ve "Sepete Git" / "Satın Al" düğmeleri.
// Store kullandığı için organism: ui (hangi ürün eklendi), cart (satır bilgisi), catalog (marka adı).
const ui = useUiStore()
const cart = useCartStore()
const catalog = useCatalogStore()
const imageUrl = useImageUrl()

const open = computed(() => ui.activeModal === 'added-to-cart')
const item = computed(() => {
  const added = ui.addedToCart
  if (!added) return null
  return cart.items.find((i) => i.productId === added.productId && i.variantId === added.variantId) ?? null
})
const brandName = computed(() => (ui.addedToCart ? catalog.brandById(ui.addedToCart.brandId)?.name ?? '' : ''))

function go(path: string): void {
  ui.closeModal()
  navigateTo(path)
}
</script>

<template>
  <ModalDialog :open="open && !!item" title="Ürün Başarıyla Sepete Eklendi" size="sm" variant="plain" @close="ui.closeModal()">
    <template #title-extra><BaseIcon name="check" :size="16" class="added__check" /></template>
    <div v-if="item" class="added">
      <div class="added__line">
        <BaseImage :src="imageUrl(item.image)" :alt="item.title" ratio="1 / 1" class="added__img" />
        <div class="added__info">
          <strong v-if="brandName" class="added__brand">{{ brandName }}</strong>
          <span class="added__title">{{ item.title }}</span>
          <span v-if="item.variantName" class="added__title">{{ item.variantName }}</span>
          <span class="added__meta">
            <span class="added__price">{{ formatPrice(item.unitPrice) }}</span>
            <span class="added__qty">{{ item.quantity }} Adet</span>
          </span>
        </div>
      </div>
      <div class="added__actions">
        <BaseButton variant="secondary" @click="go('/sepet')">Sepete Git</BaseButton>
        <BaseButton variant="accent" @click="go('/odeme/adres')">Satın Al</BaseButton>
      </div>
    </div>
  </ModalDialog>
</template>

<style scoped>
.added__check { color: #16cf5b; }
.added__line { display: flex; gap: 14px; align-items: center; padding: 10px; border: 1px solid var(--c-border); }
.added__img { width: 100px; flex-shrink: 0; }
.added__info { display: flex; flex-direction: column; gap: 3px; min-width: 0; font-size: 12px; }
.added__brand { font-weight: 700; }
.added__meta { display: flex; align-items: baseline; gap: 14px; margin-top: 4px; }
.added__price { font-size: 14px; font-weight: 900; color: var(--c-accent); }
.added__qty { color: #000; }
.added__actions { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 18px; }
.added__actions :deep(.btn) { height: 41px; font-size: 14px; }
</style>
