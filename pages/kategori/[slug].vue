<script setup lang="ts">
// PAGE (SSR): kategori listeleme — /kategori/:slug?brand=..&minPrice=..&sort=..&page=..
// Kategori bilgisi + ürünler sunucuda çekilir; filtre/sıralama/sayfa URL'de tutulur (paylaşılabilir, geri tuşu çalışır).
import type { BreadcrumbItem, CategoryDetail, FilterOption, NavLink } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const catalog = useCatalogStore()

const {
  data: detail,
  error: detailError,
  refresh: refreshDetail,
} = await useAsyncData(`kategori-${slug}`, () => api.get<CategoryDetail>(`/categories/${slug}`))

// Olmayan kategori: gerçek 404 (SSR'de HTTP 404 döner, error.vue gösterilir)
if (detailError.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })
} else if (detailError.value && import.meta.server) {
  // API'ye ulaşılamadı: sayfa hata kutusunu gösterir; arama motorları bunu geçici hata (503) olarak görsün
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 503)
}

const listing = await useProductListing({ key: `kategori-urunler-${slug}`, fixed: () => ({ category: slug }) })
const { filters, sort } = listing

const brandOptions = computed<FilterOption[]>(() => catalog.brands.map((b) => ({ label: b.name, value: b.slug })))

/** Ana kategoride alt kategoriler; alt kategoride kardeş kategoriler + üst kategoriye dönüş */
const subcategories = computed<NavLink[]>(() => {
  const d = detail.value
  if (!d) return []
  if (d.children.length) return d.children.map((c) => ({ label: c.name, to: `/kategori/${c.slug}` }))
  if (d.parent) {
    return [
      { label: `Tüm ${d.parent.name}`, to: `/kategori/${d.parent.slug}` },
      ...catalog.childrenOf(d.parent.id).map((c) => ({ label: c.name, to: `/kategori/${c.slug}` })),
    ]
  }
  return []
})

const breadcrumb = computed<BreadcrumbItem[]>(() => {
  const d = detail.value
  if (!d) return []
  return [
    ...(d.parent ? [{ label: d.parent.name, to: `/kategori/${d.parent.slug}` }] : []),
    { label: d.category.name },
  ]
})

function retry(): void {
  void refreshDetail()
  void listing.refresh()
}

useSeoMeta({
  title: () => detail.value?.category.name ?? 'Kategori',
  description: () => detail.value?.category.description ?? 'Kategori ürünleri',
  ogTitle: () => `${detail.value?.category.name ?? 'Kategori'} | Marmara Çizgi Dükkan (Klon)`,
  ogDescription: () => detail.value?.category.description ?? 'Kategori ürünleri',
})
</script>

<template>
  <div class="container">
    <ErrorState
      v-if="detailError"
      message="Kategori yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)"
      @retry="retry"
    />
    <template v-else-if="detail">
      <Breadcrumb :items="breadcrumb" />
      <header class="page-head visually-hidden">
        <h1 class="page-head__title">{{ detail.category.name }}</h1>
        <p class="page-head__desc">{{ detail.category.description }}</p>
      </header>
      <ProductListing
        v-model:filters="filters"
        v-model:sort="sort"
        :products="listing.products.value"
        :meta="listing.meta.value"
        :pending="listing.pending.value"
        :error-message="listing.errorMessage.value"
        :brand-options="brandOptions"
        :subcategories="subcategories"
        :active-filter-count="listing.activeFilterCount.value"
        @page="listing.setPage"
        @retry="listing.refresh()"
        @clear="listing.clearFilters()"
      />
    </template>
  </div>
</template>
