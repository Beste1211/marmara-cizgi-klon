<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): favoriler (store, Firestore ile eşitlenir).
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })

const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const imageUrl = useImageUrl()

function remove(productId: string): void {
  favorites.remove(productId)
  toast.info('Favorilerden çıkarıldı.')
}
</script>

<template>
  <div>
    <header class="page-head"><h1 class="page-head__title">Favorilerim<template v-if="favorites.count"> ({{ favorites.count }})</template></h1></header>
    <BaseSkeleton v-if="!favorites.restored" height="240px" />
    <EmptyState v-else-if="!favorites.count" icon="heart" title="Favori ürününüz yok" description="Ürünlerdeki kalp simgesine basarak favorilerinize ekleyin.">
      <BaseButton @click="navigateTo('/kategoriler')">Ürünlere Göz At</BaseButton>
    </EmptyState>
    <div v-else class="fav-grid">
      <FavoriteCard
        v-for="f in favorites.items"
        :key="f.productId"
        :item="f"
        :image-src="imageUrl(f.image)"
        @view="ui.openQuickView(f.slug)"
        @remove="remove(f.productId)"
      />
    </div>
  </div>
</template>

<style scoped>
.fav-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-6) var(--space-4); }
@media (max-width: 1023px) { .fav-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 767px) { .fav-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
