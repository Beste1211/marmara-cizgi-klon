<script setup lang="ts">
// ORGANISM: ürün kartı — görsel, rozetler, favori, "Hızlı Gör", ad, fiyat, sepete ekle.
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
  // Varyantlı ürünlerde önce kapak türü seçilmeli: hızlı önizlemeyi aç
  if (props.product.variants.length > 0) {
    ui.openQuickView(props.product.slug)
    return
  }
  if (cart.add(props.product)) {
    // Açılan mini sepet zaten onay yerine geçer; bildirim sepetin başlığını örtüyordu
    ui.openDrawer('mini-cart')
  } else {
    toast.error('Bu ürün stokta yok.')
  }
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
      <ProductTagList class="card__tags" :tags="product.tags" :discount-rate="product.discountRate" :sold-out="soldOut" />
      <button
        type="button"
        class="card__fav"
        :class="{ 'is-active': isFavorite }"
        :aria-pressed="isFavorite"
        :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click="toggleFavorite"
      >
        <BaseIcon name="heart" :filled="isFavorite" :size="20" />
      </button>
      <button v-if="!soldOut" type="button" class="card__quick" @click="ui.openQuickView(product.slug)">
        <BaseIcon name="eye" :size="16" /> Hızlı Gör
      </button>
    </div>
    <div class="card__body">
      <NuxtLink :to="link" class="card__title">{{ product.title }}</NuxtLink>
      <ProductPrice :price="product.price" :old-price="product.oldPrice" :discount-rate="product.discountRate" />
      <BaseButton class="card__add" :variant="soldOut ? 'outline' : 'primary'" size="sm" block :disabled="soldOut" @click="addToCart">
        {{ soldOut ? 'Tükendi' : 'Sepete Ekle' }}
      </BaseButton>
    </div>
  </article>
</template>

<style scoped>
.card { display: flex; flex-direction: column; height: 100%; background: #fff; }
.card__media { position: relative; border-radius: var(--radius-sm); overflow: hidden; }
.card__image { display: block; }
.card__image :deep(img) { transition: transform 0.3s; }
.card:hover .card__image :deep(img) { transform: scale(1.04); }
.is-soldout .card__image { opacity: 0.55; }
.card__tags { position: absolute; top: 8px; left: 8px; pointer-events: none; }
.card__fav {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  cursor: pointer;
  color: var(--c-text);
  box-shadow: var(--shadow-sm);
}
.card__fav.is-active { color: var(--c-danger); }
.card__quick {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px;
  border: none;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.95);
  font: inherit;
  font-size: var(--fs-xs);
  font-weight: 800;
  cursor: pointer;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.2s, transform 0.2s;
}
.card:hover .card__quick,
.card__quick:focus-visible { opacity: 1; transform: none; }
.card__body { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-3) 2px 0; flex: 1; }
.card__title {
  font-size: var(--fs-sm);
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
.card__add { margin-top: auto; }

/* Dokunmatik cihazlarda hover yok: Hızlı Gör hep görünür */
@media (hover: none) {
  .card__quick { opacity: 1; transform: none; padding: 6px; }
}
</style>
