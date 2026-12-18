<script setup lang="ts">
// ORGANISM: sipariş özeti kutusu (sepet ve ödeme adımlarında sağ sütun). Eylem düğmesi slot ile.
withDefaults(defineProps<{ showItems?: boolean }>(), { showItems: false })

const cart = useCartStore()
const imageUrl = useImageUrl()
</script>

<template>
  <aside class="summary" aria-labelledby="summary-title">
    <h2 id="summary-title" class="summary__title">Sipariş Özeti</h2>
    <ul v-if="showItems" class="summary__items">
      <li v-for="item in cart.items" :key="`${item.productId}-${item.variantId}`" class="summary__item">
        <BaseImage :src="imageUrl(item.image)" :alt="item.title" class="summary__thumb" />
        <span class="summary__name">{{ item.quantity }} × {{ item.title }}</span>
        <BasePrice :amount="item.unitPrice * item.quantity" />
      </li>
    </ul>
    <PriceRow :label="`Ürünler (${cart.count})`" :amount="cart.totals.subtotal" />
    <PriceRow v-if="cart.totals.discount > 0" label="İndirim" :amount="cart.totals.discount" variant="discount" />
    <PriceRow label="Kargo" :amount="cart.totals.shipping" free-label="Ücretsiz" />
    <PriceRow label="Toplam" :amount="cart.totals.total" variant="total" />
    <div v-if="$slots.default" class="summary__actions"><slot /></div>
    <p class="summary__secure"><BaseIcon name="lock" :size="14" /> Ödeme simülasyondur; gerçek ödeme alınmaz.</p>
  </aside>
</template>

<style scoped>
.summary {
  position: sticky;
  top: 140px;
  padding: var(--space-6);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  background: #fff;
}
.summary__title { margin: 0 0 var(--space-4); font-size: var(--fs-md); font-weight: 900; text-transform: uppercase; }
.summary__items { list-style: none; margin: 0 0 var(--space-4); padding: 0 0 var(--space-3); border-bottom: 1px solid var(--c-border); display: flex; flex-direction: column; gap: var(--space-3); }
.summary__item { display: grid; grid-template-columns: 40px 1fr auto; gap: var(--space-2); align-items: center; font-size: var(--fs-xs); }
.summary__item :deep(.price) { font-size: var(--fs-xs); }
.summary__name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.summary__actions { margin-top: var(--space-4); display: flex; flex-direction: column; gap: var(--space-2); }
.summary__secure { display: flex; align-items: center; gap: 6px; margin: var(--space-3) 0 0; font-size: 11px; color: var(--c-muted); }
@media (max-width: 1023px) {
  .summary { position: static; }
}
</style>
