<script setup lang="ts">
// ORGANISM: ürün detayının satın alma kutusu — hedef sitedeki sağ sütun düzeni: marka, başlık, barkod (ISBN),
// fiyat ve "%33 İNDİRİM" kutusu, kapak türü, adet + siyah "SEPETE EKLE" + favori, "Daha Fazla" bağlantıları.
// Store kullandığı için organism.
import type { Brand, Product } from '~/types'

const props = defineProps<{ product: Product; brand: Brand | null }>()
const emit = defineEmits<{ 'show-reviews': []; 'show-share': [] }>()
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
    // Hedef sitedeki gibi ortada onay kutusu açılır
    ui.showAddedToCart({ productId: props.product.id, variantId: variant.value?.id ?? null, brandId: props.product.brandId })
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
    <BaseLink v-if="brand" :to="`/marka/${brand.slug}`" class="info__brand">{{ brand.name }}</BaseLink>
    <h1 class="info__title">{{ product.title }}</h1>
    <ProductTagList v-if="product.tags.length || stock === 0" :tags="product.tags" :sold-out="stock === 0" :vertical="false" />
    <p class="info__barcode">BARKOD: <strong>{{ product.isbn.replace(/-/g, '') }}</strong></p>

    <button type="button" class="info__rating" @click="emit('show-reviews')">
      <BaseRating :value="product.rating" />
      <span>{{ product.reviewCount ? `${product.rating.toLocaleString('tr-TR')} · ${product.reviewCount} değerlendirme` : 'Henüz değerlendirme yok' }}</span>
    </button>

    <div class="info__price-row">
      <div class="info__prices">
        <BasePrice v-if="oldPrice" :amount="oldPrice" variant="old" />
        <BasePrice :amount="unitPrice" variant="large" />
      </div>
      <div v-if="product.discountRate > 0" class="info__discount">
        <span>%{{ product.discountRate }}</span>
        <small>İndirim</small>
      </div>
    </div>

    <VariantSelector v-if="product.variants.length" v-model="variantId" :variants="product.variants" />

    <p class="info__stock" :class="{ 'is-out': stock === 0, 'is-low': stock > 0 && stock <= 5 }">
      <BaseIcon :name="stock === 0 ? 'alert' : 'check'" :size="14" /> {{ stockText }}
    </p>

    <div class="info__buy">
      <QuantitySelector v-model="quantity" :max="Math.max(1, stock)" class="info__qty" />
      <button type="button" class="info__add" :disabled="stock === 0" @click="addToCart">
        {{ stock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
      </button>
      <button
        type="button"
        class="info__fav"
        :class="{ 'is-fav': isFavorite }"
        :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        :aria-pressed="isFavorite"
        @click="toggleFavorite"
      >
        <BaseIcon name="heart" :filled="isFavorite" :size="20" />
      </button>
    </div>

    <div class="info__more">
      <p v-if="brand">Daha Fazla <BaseLink :to="`/marka/${brand.slug}`">{{ brand.name }}</BaseLink></p>
      <p v-if="product.seriesName">Daha Fazla <BaseLink :to="`/arama?q=${encodeURIComponent(product.seriesName)}`">{{ product.seriesName }}</BaseLink></p>
    </div>

    <div class="info__links">
      <button type="button" @click="toggleFavorite"><BaseIcon name="heart" :size="14" /> {{ isFavorite ? 'Listeden Çıkar' : 'Listeye Ekle' }}</button>
      <button type="button" @click="emit('show-share')"><BaseIcon name="message" :size="14" /> Tavsiye Et</button>
    </div>
  </div>
</template>

<style scoped>
.info { display: flex; flex-direction: column; gap: 12px; }
.info__brand { align-self: flex-start; font-size: 14px; font-weight: 600; text-transform: uppercase; }
.info__title { margin: 0; font-size: 21px; font-weight: 400; line-height: 1.2; }
.info__barcode { margin: 0; font-size: 13px; }
.info__barcode strong { color: var(--c-accent); font-weight: 700; }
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
.info__price-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-top: 1px solid var(--c-border); border-bottom: 1px solid var(--c-border); }
.info__prices { display: flex; flex-direction: column; line-height: 1.3; }
.info__prices :deep(.price--old) { font-size: 12px; font-weight: 400; color: var(--c-text); }
.info__prices :deep(.price--large) { font-size: 24px; font-weight: 600; color: var(--c-accent); }
.info__discount { display: flex; flex-direction: column; align-items: center; padding: 3px 8px; border: 1px solid var(--c-accent); font-size: 10px; font-weight: 600; text-transform: uppercase; line-height: 1.3; }
.info__stock { display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: 12px; font-weight: 500; color: var(--c-success); }
.info__stock.is-low { color: var(--c-warning); }
.info__stock.is-out { color: var(--c-danger); }
.info__buy { display: flex; gap: 12px; align-items: stretch; }
.info__qty { border-radius: 0; border-color: var(--c-text); }
.info__qty :deep(.qty__btn) { width: 26px; height: 40px; }
.info__qty :deep(.qty__input) { width: 22px; font-weight: 600; }
.info__add {
  flex: 1;
  max-width: 220px;
  height: 42px;
  border: 1px solid #000;
  background: #000;
  color: #fff;
  font: inherit;
  font-size: 14px;
  text-transform: uppercase;
  cursor: pointer;
}
.info__add:hover:not(:disabled) { background: #333; }
.info__add:disabled { background: #999; border-color: #999; cursor: not-allowed; }
.info__fav { width: 42px; display: grid; place-items: center; border: none; background: none; color: var(--c-text); cursor: pointer; }
.info__fav.is-fav { color: var(--c-danger); }
.info__more { display: flex; gap: 24px; padding-top: 4px; font-size: 12px; }
.info__more p { margin: 0; }
.info__more :deep(a) { color: var(--c-accent); font-weight: 700; }
.info__links { display: flex; gap: 24px; justify-content: center; padding: 10px 0 4px; }
.info__links button { display: inline-flex; align-items: center; gap: 6px; padding: 0; border: none; background: none; font: inherit; font-size: 12px; font-weight: 500; cursor: pointer; }
.info__links button:hover { color: var(--c-accent-dark); }
@media (max-width: 767px) {
  .info__add { max-width: none; }
}
</style>
