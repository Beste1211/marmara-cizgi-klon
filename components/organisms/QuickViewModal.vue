<script setup lang="ts">
// ORGANISM: hızlı ürün önizleme. Modal açılınca ürünü API'den çeker (yükleniyor/hata durumlarıyla).
import type { Product } from '~/types'

const ui = useUiStore()
const cart = useCartStore()
const api = useApi()
const toast = useToast()
const imageUrl = useImageUrl()

const open = computed(() => ui.activeModal === 'quick-view' && ui.quickViewSlug !== null)
const product = ref<Product | null>(null)
const loading = ref(false)
const error = ref('')
const quantity = ref(1)
const variantId = ref<string | null>(null)

const variant = computed(() => product.value?.variants.find((v) => v.id === variantId.value) ?? null)
const maxStock = computed(() => variant.value?.stock ?? product.value?.stock ?? 0)
const unitPrice = computed(() => (product.value ? product.value.price + (variant.value?.priceDiff ?? 0) : 0))
const oldPrice = computed(() =>
  product.value?.oldPrice ? product.value.oldPrice + (variant.value?.priceDiff ?? 0) : null,
)

async function load(slug: string): Promise<void> {
  loading.value = true
  error.value = ''
  product.value = null
  try {
    const p = await api.get<Product>(`/products/${slug}`)
    product.value = p
    quantity.value = 1
    variantId.value = p.variants.find((v) => v.stock > 0)?.id ?? null
  } catch (e: unknown) {
    error.value = apiErrorMessage(e)
  } finally {
    loading.value = false
  }
}

watch(
  () => ui.quickViewSlug,
  (slug) => {
    if (slug) load(slug)
  },
)

function add(): void {
  const p = product.value
  if (!p) return
  if (p.variants.length > 0 && !variant.value) {
    toast.warning('Lütfen bir kapak türü seçin.')
    return
  }
  if (cart.add(p, quantity.value, variant.value)) {
    // Açılan mini sepet zaten onay yerine geçer; bildirim sepetin başlığını örtüyordu
    ui.openDrawer('mini-cart')
  } else {
    toast.error('Bu ürün stokta yok.')
  }
}
</script>

<template>
  <ModalDialog :open="open" title="Hızlı Önizleme" size="lg" @close="ui.closeModal()">
    <div v-if="loading" class="quick__loading"><BaseSpinner /></div>
    <ErrorState v-else-if="error" :message="error" @retry="ui.quickViewSlug && load(ui.quickViewSlug)" />
    <div v-else-if="product" class="quick">
      <ProductGallery :images="product.images.map(imageUrl)" :alt="product.title" />
      <div class="quick__info">
        <ProductTagList :tags="product.tags" :vertical="false" />
        <h3 class="quick__title">{{ product.title }}</h3>
        <p class="quick__meta">Yazar: {{ product.author }} · Çizer: {{ product.illustrator }}</p>
        <div class="quick__rating">
          <BaseRating :value="product.rating" />
          <span>({{ product.reviewCount }} değerlendirme)</span>
        </div>
        <ProductPrice :price="unitPrice" :old-price="oldPrice" :discount-rate="product.discountRate" size="lg" show-badge />
        <VariantSelector v-if="product.variants.length" v-model="variantId" :variants="product.variants" />
        <div class="quick__buy">
          <QuantitySelector v-model="quantity" :max="Math.max(1, maxStock)" />
          <BaseButton size="lg" :disabled="maxStock === 0" class="quick__add" @click="add">
            {{ maxStock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
          </BaseButton>
        </div>
        <NuxtLink :to="`/urun/${product.slug}`" class="quick__detail" @click="ui.closeModal()">
          Ürün detayına git <BaseIcon name="chevron-right" :size="16" />
        </NuxtLink>
      </div>
    </div>
  </ModalDialog>
</template>

<style scoped>
.quick__loading { display: grid; place-items: center; min-height: 300px; }
.quick { display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-8); }
.quick__info { display: flex; flex-direction: column; gap: var(--space-4); }
.quick__title { margin: 0; font-size: var(--fs-lg); font-weight: 900; text-transform: uppercase; }
.quick__meta { margin: 0; color: var(--c-muted); font-size: var(--fs-sm); }
.quick__rating { display: flex; align-items: center; gap: var(--space-2); font-size: var(--fs-xs); color: var(--c-muted); }
.quick__buy { display: flex; gap: var(--space-3); }
.quick__add { flex: 1; }
.quick__detail { display: inline-flex; align-items: center; gap: 4px; font-weight: 700; font-size: var(--fs-sm); text-decoration: underline; }
@media (max-width: 767px) {
  .quick { grid-template-columns: 1fr; gap: var(--space-4); }
}
</style>
