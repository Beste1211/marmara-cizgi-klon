<script setup lang="ts">
// PAGE (SSR): marka sayfası — marka bilgisi + o markanın ürünleri (filtre/sıralama/sayfalama).
// Marka filtresi sayfa tarafından sabitlendiği için panelde gizlenir.
import type { Brand } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const imageUrl = useImageUrl()

const { data: brand, error: brandError, refresh: refreshBrand } = await useAsyncData(`marka-${slug}`, () =>
  api.get<Brand>(`/brands/${slug}`),
)

if (brandError.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Marka bulunamadı', fatal: true })
} else if (brandError.value && import.meta.server) {
  // API'ye ulaşılamadı: sayfa hata kutusunu gösterir; arama motorları bunu geçici hata (503) olarak görsün
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 503)
}

const listing = await useProductListing({ key: `marka-urunler-${slug}`, fixed: () => ({ brand: slug }) })
const { filters, sort } = listing

function retry(): void {
  void refreshBrand()
  void listing.refresh()
}

useSeoMeta({
  title: () => brand.value?.name ?? 'Marka',
  description: () => brand.value?.description ?? 'Marka ürünleri',
  ogTitle: () => `${brand.value?.name ?? 'Marka'} | Marmara Çizgi Dükkan (Klon)`,
  ogDescription: () => brand.value?.description ?? 'Marka ürünleri',
})
</script>

<template>
  <div class="container">
    <ErrorState v-if="brandError" message="Marka yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)" @retry="retry" />
    <template v-else-if="brand">
      <Breadcrumb :items="[{ label: 'Markalar', to: '/markalar' }, { label: brand.name }]" />
      <header class="page-head brand-head">
        <BaseImage :src="imageUrl(brand.logo)" :alt="`${brand.name} logosu`" ratio="2 / 1" class="brand-head__logo" eager />
        <div>
          <h1 class="page-head__title">{{ brand.name }}</h1>
          <p class="page-head__desc">{{ brand.description }}</p>
        </div>
      </header>
      <ProductListing
        v-model:filters="filters"
        v-model:sort="sort"
        :products="listing.products.value"
        :meta="listing.meta.value"
        :pending="listing.pending.value"
        :error-message="listing.errorMessage.value"
        :brand-options="[]"
        :hide="['brands']"
        :active-filter-count="listing.activeFilterCount.value"
        @page="listing.setPage"
        @retry="listing.refresh()"
        @clear="listing.clearFilters()"
      />
    </template>
  </div>
</template>

<style scoped>
.brand-head { display: flex; align-items: center; gap: var(--space-6); }
.brand-head__logo { width: 180px; flex-shrink: 0; border-radius: var(--radius-md); }
@media (max-width: 767px) {
  .brand-head { gap: var(--space-3); }
  .brand-head__logo { width: 110px; }
}
</style>
