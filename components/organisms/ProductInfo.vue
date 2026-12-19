<script setup lang="ts">
// ORGANISM: ürün detayının satın alma kutusu — rozetler, başlık, marka, puan, fiyat (varyant farkıyla),
// kapak türü, stok durumu, adet, Sepete Ekle, Favori ve kargo bilgisi. Store kullandığı için organism.
import type { Brand, Product } from '~/types'

const props = defineProps<{ product: Product; brand: Brand | null }>()
const emit = defineEmits<{ 'show-reviews': [] }>()
/** Seçili kapak türüne göre birim fiyat — sayfa bunu "Ödeme Seçenekleri" taksit tablosunda kullanır */
const selectedPrice = defineModel<number>('price')

const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()

// Varsayılan: stokta olan ilk kapak türü
const variantId = ref<string | null>(props.product.variants.find((v) => v.stock > 0)?.id ?? null)
const quantity = ref(1)

const variant = computed(() => props.product.variants.find((v) => v.id === variantId.value) ?? null)
const priceDiff = computed(() => variant.value?.priceDiff ?? 0)
const unitPrice = computed(() => props.product.price + priceDiff.value)
const oldPrice = computed(() => (props.product.oldPrice ? props.product.oldPrice + priceDiff.value : null))
const stock = computed(() => (props.product.variants.length ? (variant.value?.stock ?? 0) : props.product.stock))
const isFavorite = computed(() => favorites.has(props.product.id))
const freeShipping = computed(() => props.product.tags.includes('kargo-bedava') || unitPrice.value >= FREE_SHIPPING_THRESHOLD)

const stockText = computed(() => {
  if (stock.value === 0) return 'Tükendi'
  if (stock.value <= 5) return `Son ${stock.value} ürün!`
  return 'Stokta'
})

watch(unitPrice, (p) => (selectedPrice.value = p), { immediate: true })

// Kapak türü değişince adet yeni stoğu aşmasın
watch(stock, (s) => {
  if (quantity.value > s) quantity.value = Math.max(1, s)
})

function addToCart(): void {
  if (props.product.variants.length && !variant.value) {
    toast.warning('Lütfen bir kapak türü seçin.')
    return
  }
  if (cart.add(props.product, quantity.value, variant.value)) {
    // Açılan mini sepet zaten onay yerine geçer; bildirim sepetin başlığını örtüyordu
    ui.openDrawer('mini-cart')
  } else {
    toast.error('Bu ürün stokta yok ya da sepetteki adet stok sınırına ulaştı.')
  }
}

function toggleFavorite(): void {
  const added = favorites.toggle(props.product)
  toast.info(added ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
}
</script>

<template>
  <div class="info">
    <!-- İndirim rozeti fiyatın yanında gösterildiği için burada tekrarlanmaz -->
    <ProductTagList :tags="product.tags" :sold-out="stock === 0" :vertical="false" />
    <BaseLink v-if="brand" :to="`/marka/${brand.slug}`" variant="underline" class="info__brand">{{ brand.name }}</BaseLink>
    <h1 class="info__title">{{ product.title }}</h1>
    <p class="info__meta">Yazar: <strong>{{ product.author }}</strong> · Çizer: <strong>{{ product.illustrator }}</strong></p>

    <button type="button" class="info__rating" @click="emit('show-reviews')">
      <BaseRating :value="product.rating" />
      <span>{{ product.reviewCount ? `${product.rating.toLocaleString('tr-TR')} · ${product.reviewCount} değerlendirme` : 'Henüz değerlendirme yok' }}</span>
    </button>

    <ProductPrice :price="unitPrice" :old-price="oldPrice" :discount-rate="product.discountRate" size="lg" show-badge />

    <VariantSelector v-if="product.variants.length" v-model="variantId" :variants="product.variants" />

    <p class="info__stock" :class="{ 'is-out': stock === 0, 'is-low': stock > 0 && stock <= 5 }">
      <BaseIcon :name="stock === 0 ? 'alert' : 'check'" :size="16" /> {{ stockText }}
    </p>

    <div class="info__buy">
      <QuantitySelector v-model="quantity" :max="Math.max(1, stock)" />
      <BaseButton size="lg" class="info__add" :disabled="stock === 0" @click="addToCart">
        <BaseIcon name="bag" :size="18" /> {{ stock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
      </BaseButton>
      <BaseButton
        variant="outline"
        size="lg"
        icon-only
        :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        :aria-pressed="isFavorite"
        :class="{ 'is-fav': isFavorite }"
        @click="toggleFavorite"
      >
        <BaseIcon name="heart" :size="20" />
      </BaseButton>
    </div>

    <ul class="info__perks">
      <li>
        <BaseIcon name="truck" :size="18" />
        <span v-if="product.tags.includes('kargo-bedava')"><strong>Kargo Sıfırlayan Ürün:</strong> sepetinizdeki tüm ürünlerin kargosu ücretsiz.</span>
        <span v-else-if="freeShipping"><strong>Ücretsiz kargo</strong></span>
        <span v-else>{{ formatPrice(FREE_SHIPPING_THRESHOLD) }} ve üzeri alışverişlerde kargo ücretsiz.</span>
      </li>
      <li><BaseIcon name="package" :size="18" /> <span>Siparişler 1–3 iş günü içinde kargoya verilir.</span></li>
    </ul>
  </div>
</template>

<style scoped>
.info { display: flex; flex-direction: column; gap: var(--space-4); }
.info__brand { align-self: flex-start; font-size: var(--fs-sm); font-weight: 800; text-transform: uppercase; }
.info__title { margin: 0; font-size: var(--fs-xl); font-weight: 900; line-height: 1.15; text-transform: uppercase; }
.info__meta { margin: 0; font-size: var(--fs-sm); color: var(--c-muted); }
.info__meta strong { color: var(--c-text); }
.info__rating {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  align-self: flex-start;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-size: var(--fs-xs);
  color: var(--c-muted);
  cursor: pointer;
}
.info__rating:hover span { text-decoration: underline; }
.info__stock { display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: var(--fs-sm); font-weight: 700; color: var(--c-success); }
.info__stock.is-low { color: var(--c-warning); }
.info__stock.is-out { color: var(--c-danger); }
.info__buy { display: flex; gap: var(--space-3); align-items: stretch; }
.info__add { flex: 1; }
.is-fav { color: var(--c-danger); border-color: var(--c-danger); }
.info__perks {
  list-style: none;
  margin: 0;
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  background: var(--c-bg-soft);
  border-radius: var(--radius-md);
  font-size: var(--fs-sm);
}
.info__perks li { display: flex; gap: var(--space-2); align-items: flex-start; }
@media (max-width: 767px) {
  .info__title { font-size: var(--fs-lg); }
  .info__buy { flex-wrap: wrap; }
  .info__add { flex-basis: calc(100% - 64px); order: 3; }
}
</style>
