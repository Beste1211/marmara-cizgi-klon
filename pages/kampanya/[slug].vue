<script setup lang="ts">
// PAGE (SSR): kampanya detayı — banner, tarih aralığı, kalan gün + kampanyadaki ürünler (filtre/sıralama/sayfalama).
import type { Campaign, FilterOption } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const imageUrl = useImageUrl()
const catalog = useCatalogStore()

const {
  data: campaign,
  error: campaignError,
  refresh: refreshCampaign,
} = await useAsyncData(`kampanya-${slug}`, () => api.get<Campaign>(`/campaigns/${slug}`))

if (campaignError.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })
} else if (campaignError.value && import.meta.server) {
  // API'ye ulaşılamadı: sayfa hata kutusunu gösterir; arama motorları bunu geçici hata (503) olarak görsün
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 503)
}

const listing = await useProductListing({ key: `kampanya-urunler-${slug}`, fixed: () => ({ campaign: slug }), defaultSort: 'indirim' })
const { filters, sort } = listing

const brandOptions = computed<FilterOption[]>(() => catalog.brands.map((b) => ({ label: b.name, value: b.slug })))
const status = computed(() => (campaign.value ? campaignStatus(campaign.value) : 'aktif'))

function retry(): void {
  void refreshCampaign()
  void listing.refresh()
}

useSeoMeta({
  title: () => campaign.value?.title ?? 'Kampanya',
  description: () => campaign.value?.description ?? 'Kampanya ürünleri',
  ogTitle: () => `${campaign.value?.title ?? 'Kampanya'} | Marmara Çizgi Dükkan (Klon)`,
  ogDescription: () => campaign.value?.description ?? 'Kampanya ürünleri',
  ogImage: () => (campaign.value ? imageUrl(campaign.value.banner) : undefined),
})
</script>

<template>
  <div class="container">
    <ErrorState v-if="campaignError" message="Kampanya yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)" @retry="retry" />
    <template v-else-if="campaign">
      <Breadcrumb :items="[{ label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" />
      <BaseImage :src="imageUrl(campaign.banner)" :alt="campaign.title" ratio="8 / 3" class="camp-banner" eager />
      <header class="page-head camp-head">
        <div>
          <h1 class="page-head__title">{{ campaign.title }}</h1>
          <p class="page-head__desc">{{ campaign.description }}</p>
          <p class="camp-head__dates">{{ formatDate(campaign.startsAt) }} – {{ formatDate(campaign.endsAt) }}</p>
        </div>
        <div class="camp-head__badges">
          <BaseBadge v-if="campaign.discountRate" variant="discount">%{{ campaign.discountRate }} indirim</BaseBadge>
          <BaseBadge :variant="status === 'aktif' ? 'new' : 'soldout'">{{ campaignBadge(campaign) }}</BaseBadge>
        </div>
      </header>
      <p v-if="status === 'bitti'" class="camp-note" role="status">Bu kampanya sona erdi; ürünler güncel fiyatlarıyla listelenmektedir.</p>
      <p v-else-if="status === 'yakinda'" class="camp-note" role="status">Kampanya henüz başlamadı; ürünlere şimdiden göz atabilirsiniz.</p>
      <ProductListing
        v-model:filters="filters"
        v-model:sort="sort"
        :products="listing.products.value"
        :meta="listing.meta.value"
        :pending="listing.pending.value"
        :error-message="listing.errorMessage.value"
        :brand-options="brandOptions"
        :active-filter-count="listing.activeFilterCount.value"
        @page="listing.setPage"
        @retry="listing.refresh()"
        @clear="listing.clearFilters()"
      />
    </template>
  </div>
</template>

<style scoped>
.camp-banner { border-radius: var(--radius-md); margin-bottom: var(--space-4); }
.camp-head { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--space-4); }
.camp-head__dates { margin: var(--space-2) 0 0; font-size: var(--fs-sm); font-weight: 700; }
.camp-head__badges { display: flex; gap: var(--space-2); flex-wrap: wrap; }
.camp-note { padding: var(--space-3); background: var(--c-bg-soft); border-radius: var(--radius-md); font-size: var(--fs-sm); }
@media (max-width: 767px) { .camp-head { flex-direction: column; } }
</style>
