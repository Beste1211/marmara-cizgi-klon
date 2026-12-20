<script setup lang="ts">
// ORGANISM: ürün kartı — hedef sitedeki düzen: çerçeveli kart, sol üstte indirim, sağ üstte etiket rozeti;
// üzerine gelince görsel soluklaşır, "Hızlı Gör" ile favori/sepet simgeleri belirir. Altta ortalı ad ve fiyat.
// Store kullandığı için organism: cart, favorites, ui.
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()

const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const imageUrl = useImageUrl()

const soldOut = computed(() => props.product.stock === 0)
const isFavorite = computed(() => favorites.has(props.product.id))
const link = computed(() => `/urun/${props.product.slug}`)

function addToCart(): void {
  // Hedef sitedeki gibi karttan doğrudan eklenir; kapak seçenekli üründe stokta olan ilk kapak seçilir
  const p = props.product
  const variant = p.variants.length ? p.variants.find((v) => v.stock > 0) ?? null : null
  if ((p.variants.length && !variant) || !cart.add(p, 1, variant)) {
    toast.error('Bu ürün stokta yok.')
    return
  }
  ui.showAddedToCart({ productId: p.id, variantId: variant?.id ?? null, brandId: p.brandId })
}

function toggleFavorite(): void {
  const added = favorites.toggle(props.product)
  toast.info(added ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
}
</script>

<template>
  <article class="card" :class="{ 'is-soldout': soldOut }">
    <div class="card__media">
      <NuxtLink :to="link" class="card__image" tabindex="-1" aria-hidden="true">
        <BaseImage :src="imageUrl(product.images[0] ?? '')" :alt="product.title" />
      </NuxtLink>
      <ProductTagList class="card__tags" split :tags="product.tags" :discount-rate="product.discountRate" :sold-out="soldOut" />
      <button v-if="!soldOut" type="button" class="card__quick" @click="ui.openQuickView(product.slug)">
        <BaseIcon name="search" :size="14" /> Hızlı Gör
      </button>
      <div class="card__actions">
        <button
          type="button"
          class="card__icon"
          :class="{ 'is-active': isFavorite }"
          :aria-pressed="isFavorite"
          :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click="toggleFavorite"
        >
          <BaseIcon name="heart" :filled="isFavorite" :size="18" />
        </button>
        <button
          type="button"
          class="card__icon"
          :disabled="soldOut"
          :aria-label="soldOut ? 'Tükendi' : 'Sepete ekle'"
          :title="soldOut ? 'Tükendi' : 'Sepete Ekle'"
          @click="addToCart"
        >
          <BaseIcon name="bag" :size="18" />
        </button>
      </div>
    </div>
    <div class="card__body">
      <NuxtLink :to="link" class="card__title">{{ product.title }}</NuxtLink>
      <ProductPrice class="card__price" size="card" :price="product.price" :old-price="product.oldPrice" :discount-rate="product.discountRate" />
    </div>
  </article>
</template>

<style scoped>
.card { display: flex; flex-direction: column; height: 100%; padding: 14px 14px 18px; background: #fff; border: 1px solid #ececec; }
.card__media { position: relative; }
.card__image { display: block; transition: opacity 0.25s; }
.card:hover .card__image { opacity: 0.45; }
.is-soldout .card__image { opacity: 0.55; }
.card__tags { position: absolute; top: 0; left: 0; right: 0; justify-content: space-between; pointer-events: none; transition: opacity 0.2s; }
.card:hover .card__tags { opacity: 0; }
.card__quick {
  position: absolute;
  top: 50%;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  border: none;
  background: #fff;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  opacity: 0;
  transform: translateY(-50%);
  transition: opacity 0.2s;
}
.card__actions { position: absolute; right: 6px; bottom: 6px; display: flex; gap: 4px; opacity: 0; transition: opacity 0.2s; }
.card__icon { width: 32px; height: 32px; display: grid; place-items: center; border: none; background: transparent; color: var(--c-text); cursor: pointer; }
.card__icon:disabled { opacity: 0.4; cursor: not-allowed; }
.card__icon.is-active { color: var(--c-danger); }
.card:hover .card__quick,
.card:hover .card__actions,
.card__quick:focus-visible,
.card__actions:focus-within { opacity: 1; }
.card__body { display: flex; flex-direction: column; align-items: center; gap: 14px; padding-top: 16px; flex: 1; text-align: center; }
.card__title {
  font-size: 14px;
  font-weight: 800;
  line-height: 1.35;
  text-transform: uppercase;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.7em;
}
.card__title:hover { color: var(--c-accent-dark); }
.card__price { margin-top: auto; }

/* Hedef: tablet ve telefonda başlık 12px, fiyat 16px; favori/sepet simgeleri hep görünür */
@media (max-width: 1023px) {
  .card { padding: 10px 10px 14px; }
  .card__title { font-size: 12px; }
  .card__price :deep(.price--current) { font-size: 16px; }
  .card__price :deep(.price--old) { font-size: 13px; }
  .card__actions { opacity: 1; }
  .card__quick { display: none; }
  .card:hover .card__image { opacity: 1; }
  .card:hover .card__tags { opacity: 1; }
}
@media (max-width: 575px) {
  .card { padding: 8px 8px 12px; }
}
/* Dokunmatik cihazlarda hover yok: simgeler hep görünür, görsel soluklaşmaz */
@media (hover: none) {
  .card:hover .card__image { opacity: 1; }
  .card:hover .card__tags { opacity: 1; }
  .card__actions { opacity: 1; }
  .card__quick { display: none; }
}
</style>
