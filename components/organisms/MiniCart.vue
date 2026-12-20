<script setup lang="ts">
// ORGANISM: mini sepet çekmecesi (sağdan). Ücretsiz kargo ilerleme çubuğu, satırlar, toplam.
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '~/utils/format'

const cart = useCartStore()
const ui = useUiStore()
const imageUrl = useImageUrl()
const route = useRoute()

const open = computed(() => ui.activeDrawer === 'mini-cart')
const progress = computed(() =>
  cart.hasFreeShipping ? 100 : Math.min(100, ((FREE_SHIPPING_THRESHOLD - cart.remainingForFreeShipping) / FREE_SHIPPING_THRESHOLD) * 100),
)

// Başka sayfaya geçilince kapan
watch(() => route.fullPath, () => open.value && ui.closeDrawer())
</script>

<template>
  <DrawerPanel :open="open" :title="cart.count ? `Sepetim (${cart.count})` : 'Sepetim'" side="right" variant="panel" icon="bag" @close="ui.closeDrawer()">
    <template v-if="cart.items.length">
      <div class="mini-cart__shipping">
        <p v-if="cart.hasFreeShipping" class="mini-cart__shipping-text is-free">
          <BaseIcon name="truck" :size="18" /> Kargonuz ücretsiz!
        </p>
        <p v-else class="mini-cart__shipping-text">
          Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekleyin.
        </p>
        <div class="mini-cart__bar" role="progressbar" :aria-valuenow="Math.round(progress)" aria-valuemin="0" aria-valuemax="100">
          <span :style="{ width: `${progress}%` }" />
        </div>
      </div>
      <CartLineItem
        v-for="item in cart.items"
        :key="`${item.productId}-${item.variantId}`"
        :item="item"
        :image-src="imageUrl(item.image)"
        compact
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
    </template>
    <div v-else class="mini-cart__empty">
      <p>Sepetinizde ürün bulunmamaktadır.</p>
      <NuxtLink to="/sepet" class="mini-cart__link"><BaseButton block>Sepete Git</BaseButton></NuxtLink>
    </div>

    <template v-if="cart.items.length" #footer>
      <PriceRow label="Ara Toplam" :amount="cart.totals.subtotal - cart.totals.discount" />
      <PriceRow label="Kargo" :amount="cart.totals.shipping" free-label="Ücretsiz" />
      <PriceRow label="Toplam" :amount="cart.totals.total" variant="total" />
      <div class="mini-cart__actions">
        <NuxtLink to="/sepet" class="mini-cart__link"><BaseButton variant="outline" block>Sepete Git</BaseButton></NuxtLink>
        <NuxtLink to="/odeme/adres" class="mini-cart__link"><BaseButton block>Ödemeye Geç</BaseButton></NuxtLink>
      </div>
    </template>
  </DrawerPanel>
</template>

<style scoped>
.mini-cart__shipping { padding: var(--space-4) 0 var(--space-2); }
.mini-cart__shipping-text { display: flex; align-items: center; gap: 6px; margin: 0 0 var(--space-2); font-size: var(--fs-sm); }
.mini-cart__shipping-text.is-free { color: var(--c-success); font-weight: 800; }
.mini-cart__bar { height: 6px; border-radius: var(--radius-pill); background: var(--c-bg-soft); overflow: hidden; }
.mini-cart__bar span { display: block; height: 100%; background: var(--c-accent); transition: width 0.3s; }
.mini-cart__actions { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2); margin-top: var(--space-3); }
.mini-cart__link { display: block; }
.mini-cart__empty { padding: 24px 0; }
.mini-cart__empty p { margin: 0 0 12px; font-size: 13px; text-align: center; color: var(--c-text); }
.mini-cart__empty :deep(.btn), .mini-cart__actions :deep(.btn) { height: 41px; font-size: 14px; font-weight: 400; }
</style>
