<script setup lang="ts">
// PAGE (SSR): yeni ürünler — "Yeni" etiketli ürünler, varsayılan sıralama en yeniden eskiye.
// Özellik filtresi sayfa tarafından sabitlendiği için panelde gizlenir.
import type { FilterOption } from '~/types'

const catalog = useCatalogStore()

const listing = await useProductListing({ key: 'yeni-urunler', fixed: () => ({ tag: 'yeni' }), defaultSort: 'yeni' })
const { filters, sort } = listing

const brandOptions = computed<FilterOption[]>(() => catalog.brands.map((b) => ({ label: b.name, value: b.slug })))

useSeoMeta({
  title: 'Yeni Ürünler',
  description: 'En yeni çizgi roman, manga ve set çıkışları.',
  ogTitle: 'Yeni Ürünler | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'En yeni çizgi roman, manga ve set çıkışları.',
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Yeni Ürünler' }]" />
    <header class="page-head">
      <h1 class="page-head__title">Yeni Ürünler</h1>
      <p class="page-head__desc">Son çıkan ciltler, setler ve dükkana özel ürünler.</p>
    </header>
    <ProductListing
      v-model:filters="filters"
      v-model:sort="sort"
      :products="listing.products.value"
      :meta="listing.meta.value"
      :pending="listing.pending.value"
      :error-message="listing.errorMessage.value"
      :brand-options="brandOptions"
      :hide="['tag']"
      :active-filter-count="listing.activeFilterCount.value"
      @page="listing.setPage"
      @retry="listing.refresh()"
      @clear="listing.clearFilters()"
    />
  </div>
</template>
