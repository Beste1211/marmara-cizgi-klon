<script setup lang="ts">
// PAGE (SSR): arama sonuçları — /arama?q=demir+kanat&sort=..&page=..
// Header'daki arama kutusu buraya yönlendirir. Arama Türkçe karakterden bağımsızdır (golge = gölge).
// Filtre, sıralama ve sayfalama kategori sayfasıyla aynı altyapıyı (useProductListing + /api/search) kullanır.
import type { FilterOption } from '~/types'

const route = useRoute()
const catalog = useCatalogStore()

const term = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const tooShort = computed(() => term.value.length < 2)

const listing = await useProductListing({
  key: 'arama',
  endpoint: '/search',
  fixed: () => ({ q: term.value }),
  enabled: () => !tooShort.value,
})
const { filters, sort } = listing

const noResultTitle = computed(() => `"${term.value}" için sonuç bulunamadı`)

const brandOptions = computed<FilterOption[]>(() => catalog.brands.map((b) => ({ label: b.name, value: b.slug })))

useSeoMeta({
  title: () => (term.value ? `"${term.value}" araması` : 'Arama'),
  description: () => `Marmara Çizgi Dükkan (Klon) içinde "${term.value}" için arama sonuçları.`,
  ogTitle: () => (term.value ? `"${term.value}" araması | Marmara Çizgi Dükkan (Klon)` : 'Arama'),
  ogDescription: 'Çizgi roman, manga ve setlerde arama.',
  // Arama sonuç sayfaları arama motorlarında indekslenmez (yinelenen içerik)
  robots: 'noindex, follow',
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Arama' }]" />
    <header class="page-head">
      <h1 class="page-head__title">
        <template v-if="term">"{{ term }}" için arama sonuçları</template>
        <template v-else>Arama</template>
      </h1>
    </header>

    <EmptyState
      v-if="tooShort"
      icon="search"
      title="Ne aramıştınız?"
      description="Arama yapmak için yukarıdaki kutuya kitap adı, karakter, yazar ya da çizer adı yazın (en az 2 karakter)."
    />

    <template v-else>
      <ProductListing
        v-if="listing.pending.value || listing.errorMessage.value || listing.products.value.length || listing.activeFilterCount.value"
        v-model:filters="filters"
        v-model:sort="sort"
        :products="listing.products.value"
        :meta="listing.meta.value"
        :pending="listing.pending.value"
        :error-message="listing.errorMessage.value"
        :brand-options="brandOptions"
        :active-filter-count="listing.activeFilterCount.value"
        empty-title="Aramanıza uygun ürün bulunamadı"
        @page="listing.setPage"
        @retry="listing.refresh()"
        @clear="listing.clearFilters()"
      />
      <!-- Hiç sonuç yok (filtre de yok): öneriler -->
      <EmptyState
        v-else
        icon="search"
        :title="noResultTitle"
        description="Yazımı kontrol edin, daha genel bir kelime deneyin ya da kategorilere göz atın."
      >
        <NuxtLink v-for="c in catalog.rootCategories" :key="c.id" :to="`/kategori/${c.slug}`">
          <BaseButton variant="outline" size="sm">{{ c.name }}</BaseButton>
        </NuxtLink>
      </EmptyState>
    </template>
  </div>
</template>
