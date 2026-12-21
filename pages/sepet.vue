<script setup lang="ts">
// PAGE (CSR): sepet. Veri cart store'undan (localStorage) gelir.
// Düzen hedef sitedeki sepet sayfasını izler: üstte ücretsiz kargo çubuğu, solda tablo (Ürün Bilgileri |
// Miktar | Fiyat | Toplam | Sil), sağda Alışverişe Dön, Kupon Kodu, Alışveriş Notu, özet ve Satın Al.
import type { Product } from '~/types'

useSeoMeta({
  title: 'Sepetim',
  description: 'Sepetinizdeki ürünler ve sipariş özeti.',
  ogTitle: 'Sepetim | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Sepetinizdeki ürünler ve sipariş özeti.',
  robots: 'noindex',
})

const cart = useCartStore()
const toast = useToast()
const imageUrl = useImageUrl()
cart.restore() // sayfa yalnızca istemcide çizilir; "sepet boş" ekranı bir an görünmesin

// Boş sepette hedef sitedeki gibi "Kargo Sıfırlayan Ürünler" önerilir
const api = useApi()
const suggestions = useLazyAsyncData('sepet-oneriler', () =>
  api.getPage<Product>('/products', { tag: 'kargo-bedava', limit: 8 }).then((r) => r.data),
)

const merchandise = computed(() => Math.round((cart.totals.subtotal - cart.totals.discount) * 100) / 100)
const progress = computed(() => (cart.hasFreeShipping ? 100 : Math.min(100, (merchandise.value / FREE_SHIPPING_THRESHOLD) * 100)))

// Kupon ve alışveriş notu simülasyondur: gerçek kupon sistemi yoktur
const couponOpen = ref(false)
const noteOpen = ref(false)
const coupon = ref('')
const note = ref('')
function applyCoupon(): void {
  if (!coupon.value.trim()) return
  toast.error('Kupon kodu geçersiz. (Kupon sistemi bu klonda simüledir.)')
}

const confirming = ref(false)
function clearAll(): void {
  cart.clear()
  confirming.value = false
}
</script>

<template>
  <div class="container cart-page">
    <h1 class="visually-hidden">Sepetim</h1>

    <template v-if="!cart.items.length">
      <EmptyState icon="cart" title="Sepetiniz Boş" description="Alışverişinize sizin için önerdiğimiz ürünlere göz atarak başlayabilirsiniz.">
        <BaseButton variant="secondary" class="cart-page__back" @click="navigateTo('/')">
          <BaseIcon name="chevron-left" :size="14" /> <span>Alışverişe Dön</span>
        </BaseButton>
      </EmptyState>
      <ProductCarousel
        v-if="suggestions.data.value?.length"
        title="Kargo Sıfırlayan Ürünler"
        :products="suggestions.data.value"
        :tablet-columns="2"
      />
    </template>

    <template v-else>
      <div class="cart-page__shipping">
        <span class="cart-page__truck"><BaseIcon name="truck" :size="20" /></span>
        <div class="cart-page__shipping-body">
          <p v-if="cart.hasFreeShipping" class="cart-page__shipping-text">Kargonuz ücretsiz!</p>
          <p v-else class="cart-page__shipping-text">
            Kargo ücreti ödememek için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ürün ekleyin.
          </p>
          <div class="cart-page__bar" role="progressbar" :aria-valuenow="Math.round(progress)" aria-valuemin="0" aria-valuemax="100">
            <span :style="{ width: `${progress}%` }" />
          </div>
          <div class="cart-page__bar-meta">
            <span><strong>{{ Math.round(merchandise) }}</strong> / {{ FREE_SHIPPING_THRESHOLD - 1 }} TL</span>
            <span>%{{ Math.round(progress) }}</span>
          </div>
        </div>
      </div>

      <div class="cart-page__cols">
        <section aria-labelledby="cart-title">
          <div class="cart-page__head">
            <h2 id="cart-title" class="cart-page__title"><BaseIcon name="cart" :size="22" /> Sepetim</h2>
            <BaseButton variant="outline" size="sm" class="cart-page__clear" @click="confirming = true">
              <BaseIcon name="trash" :size="14" /> Sepeti Temizle
            </BaseButton>
          </div>
          <div class="cart-page__table-head" aria-hidden="true">
            <span>Ürün Bilgileri</span><span>Miktar</span><span>Fiyat</span><span>Toplam</span><span>Sil</span>
          </div>
          <CartLineItem
            v-for="item in cart.items"
            :key="`${item.productId}-${item.variantId}`"
            :item="item"
            :image-src="imageUrl(item.image)"
            table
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
        </section>

        <aside class="cart-page__side" aria-label="Sipariş özeti">
          <BaseButton variant="secondary" block class="cart-page__side-btn" @click="navigateTo('/')">
            <BaseIcon name="chevron-left" :size="14" class="cart-page__btn-icon" /> Alışverişe Dön
          </BaseButton>

          <div class="cart-page__box">
            <button type="button" class="cart-page__toggle" :aria-expanded="couponOpen" @click="couponOpen = !couponOpen">
              Kupon Kodu Ekle <BaseIcon :name="couponOpen ? 'chevron-down' : 'chevron-right'" :size="14" />
            </button>
            <form v-if="couponOpen" class="cart-page__coupon" @submit.prevent="applyCoupon">
              <BaseInput v-model="coupon" aria-label="Kupon kodu" placeholder="Kupon kodunuz" />
              <BaseButton type="submit" size="sm">Uygula</BaseButton>
            </form>
          </div>
          <div class="cart-page__box">
            <button type="button" class="cart-page__toggle" :aria-expanded="noteOpen" @click="noteOpen = !noteOpen">
              Alışveriş Notu <BaseIcon :name="noteOpen ? 'chevron-down' : 'chevron-right'" :size="14" />
            </button>
            <div v-if="noteOpen" class="cart-page__note">
              <BaseTextarea v-model="note" aria-label="Alışveriş notu" :rows="3" placeholder="Siparişinizle ilgili notunuz" />
            </div>
          </div>

          <dl class="cart-page__summary">
            <div><dt>Sepet Toplamı</dt><dd>{{ formatPrice(merchandise) }}</dd></div>
            <div><dt>Kargo Ücreti</dt><dd>{{ cart.totals.shipping ? formatPrice(cart.totals.shipping) : 'Ücretsiz' }}</dd></div>
            <div class="is-total"><dt>Genel Toplam</dt><dd>{{ formatPrice(cart.totals.total) }}</dd></div>
          </dl>

          <BaseButton variant="secondary" block class="cart-page__side-btn cart-page__buy" @click="navigateTo('/odeme/adres')">
            Satın Al <BaseIcon name="chevron-right" :size="14" class="cart-page__btn-icon cart-page__btn-icon--end" />
          </BaseButton>
          <p v-if="!cart.hasFreeShipping" class="cart-page__remaining">
            Ücretsiz kargoya kalan {{ formatPrice(cart.remainingForFreeShipping) }}
          </p>
          <p class="cart-page__secure"><BaseIcon name="lock" :size="12" /> Ödeme simülasyondur; gerçek ödeme alınmaz.</p>
        </aside>
      </div>

      <!-- Telefon: hedefteki gibi altta sabit Genel Toplam + Satın Al çubuğu -->
      <div class="cart-page__sticky">
        <div class="cart-page__sticky-total"><span>Genel Toplam</span><strong>{{ formatPrice(cart.totals.total) }}</strong></div>
        <BaseButton variant="secondary" class="cart-page__sticky-buy" @click="navigateTo('/odeme/adres')">
          Satın Al <BaseIcon name="chevron-right" :size="14" />
        </BaseButton>
      </div>
    </template>

    <ConfirmDialog :open="confirming" title="Sepeti temizle" confirm-label="Temizle" @close="confirming = false" @confirm="clearAll">
      Sepetinizdeki {{ cart.count }} ürün çıkarılacak.
    </ConfirmDialog>
  </div>
</template>

<style scoped>
.cart-page { padding-top: var(--space-6); }
.cart-page__back { min-width: 270px; height: 41px; font-size: 16px; text-transform: none; }

.cart-page__shipping {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px 20px;
  margin-bottom: 36px;
  border: 1px solid #c8f3ee;
  border-radius: 8px;
  background: #f1fcfb;
}
.cart-page__truck { display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid #c8f3ee; border-radius: 6px; background: #fff; color: var(--c-accent); }
.cart-page__shipping-body { flex: 1; min-width: 0; }
.cart-page__shipping-text { margin: 0 0 8px; font-size: 13px; }
.cart-page__shipping-text strong { color: var(--c-accent); }
.cart-page__bar { height: 3px; background: #dff5f2; }
.cart-page__bar span { display: block; height: 100%; background: var(--c-accent); transition: width 0.3s; }
.cart-page__bar-meta { display: flex; justify-content: space-between; margin-top: 6px; font-size: 11px; color: var(--c-muted); }
.cart-page__bar-meta strong { color: var(--c-text); }

.cart-page__cols { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 30px; align-items: start; }
.cart-page__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.cart-page__title { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 18px; font-weight: 700; }
.cart-page__clear { height: 36px; padding: 0 18px; border-color: var(--c-border); background: var(--c-bg-softer); font-size: 11px; text-transform: none; }
.cart-page__table-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 120px 96px 96px 72px;
  background: var(--c-bg-softer);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  text-align: center;
}
.cart-page__table-head span { padding: 16px 8px; }
.cart-page__table-head span:nth-child(2n) { background: var(--c-bg-soft); }

.cart-page__side { display: flex; flex-direction: column; gap: 14px; }
.cart-page__side-btn { position: relative; height: 41px; font-size: 13px; }
.cart-page__btn-icon { position: absolute; left: 14px; }
.cart-page__btn-icon--end { left: auto; right: 14px; }
.cart-page__box { border: 1px solid var(--c-border); }
.cart-page__toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 46px;
  padding: 0 14px;
  border: none;
  background: #fff;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.cart-page__coupon { display: flex; gap: 8px; padding: 0 14px 14px; }
.cart-page__coupon :deep(.base-input) { height: 36px; }
.cart-page__note { padding: 0 14px 14px; }
.cart-page__summary { margin: 0; padding: 18px 14px; border: 1px solid var(--c-border); font-size: 12px; }
.cart-page__summary div { display: grid; grid-template-columns: 1fr auto; gap: 8px; padding: 4px 0; }
.cart-page__summary dt::after { content: ':'; float: right; margin-right: 4px; }
.cart-page__summary dd { margin: 0; text-align: right; }
.cart-page__summary .is-total { color: var(--c-accent); }
.cart-page__remaining { margin: 0; text-align: center; font-size: 12px; font-weight: 600; }
.cart-page__secure { display: flex; align-items: center; justify-content: center; gap: 4px; margin: 0; font-size: 11px; color: var(--c-muted); }

.cart-page__sticky { display: none; }

/* Hedef: 768–991px arası iki sütun korunur, sağ sütun 160px; tablo başlığı yerine kartlar */
@media (max-width: 991px) {
  .cart-page__cols { grid-template-columns: minmax(0, 1fr) 160px; gap: 30px; }
  .cart-page__table-head { display: none; }
  .cart-page__side-btn { font-size: 13px; }
  .cart-page__btn-icon { left: 10px; }
  .cart-page__btn-icon--end { left: auto; right: 10px; }
  .cart-page__toggle { padding: 0 10px; font-size: 12px; }
  .cart-page__summary { padding: 14px 10px; }
  .cart-page__summary div { grid-template-columns: 1fr auto; }
}
/* Telefon: tek sütun, altta sabit satın al çubuğu */
@media (max-width: 767px) {
  .cart-page__cols { grid-template-columns: minmax(0, 1fr); gap: var(--space-6); }
  .cart-page__side > .cart-page__side-btn:first-child,
  .cart-page__buy { display: none; }
  .cart-page__back { min-width: 0; width: 100%; }
  .cart-page { padding-bottom: 70px; }
  .cart-page__sticky {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: var(--z-header);
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 8px 10px;
    background: #fff;
    box-shadow: 0 -2px 8px rgb(0 0 0 / 8%);
  }
  .cart-page__sticky-total { display: flex; flex-direction: column; font-size: 10px; }
  .cart-page__sticky-total strong { font-size: 13px; }
  .cart-page__sticky-buy { position: relative; flex: 1; height: 41px; }
}
</style>
