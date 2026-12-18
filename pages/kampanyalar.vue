<script setup lang="ts">
// PAGE (SSR): kampanyalar — tüm kampanyalar; aktifler önce, kalan gün rozetiyle.
import type { Campaign } from '~/types'

const api = useApi()
const imageUrl = useImageUrl()

const { data, status, error, refresh } = await useAsyncData('kampanyalar', () => api.get<Campaign[]>('/campaigns'))

const ORDER = { aktif: 0, yakinda: 1, bitti: 2 } as const
const campaigns = computed(() =>
  [...(data.value ?? [])].sort((a, b) => ORDER[campaignStatus(a)] - ORDER[campaignStatus(b)] || a.endsAt.localeCompare(b.endsAt)),
)

function subtitle(c: Campaign): string {
  return `${formatDate(c.startsAt)} – ${formatDate(c.endsAt)} · ${c.productIds.length} ürün`
}

useSeoMeta({
  title: 'Kampanyalar',
  description: 'Güncel indirimler, set fırsatları ve kargo kampanyaları.',
  ogTitle: 'Kampanyalar | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Güncel indirimler, set fırsatları ve kargo kampanyaları.',
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Kampanyalar' }]" />
    <header class="page-head">
      <h1 class="page-head__title">Kampanyalar</h1>
      <p class="page-head__desc">Dönemsel indirimler ve fırsatlar. (Örnek veri — eğitim amaçlı)</p>
    </header>

    <div v-if="status === 'pending'" class="tiles">
      <BaseSkeleton v-for="i in 4" :key="i" ratio="8 / 3" />
    </div>
    <ErrorState v-else-if="error" message="Kampanyalar yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)" @retry="refresh()" />
    <EmptyState v-else-if="campaigns.length === 0" icon="package" title="Şu an aktif kampanya yok" description="Yeni fırsatlar için takipte kalın." />
    <div v-else class="tiles">
      <TileCard
        v-for="c in campaigns"
        :key="c.id"
        :to="`/kampanya/${c.slug}`"
        :title="c.discountRate ? `${c.title} — %${c.discountRate} indirim` : c.title"
        :subtitle="subtitle(c)"
        :image="imageUrl(c.banner)"
        :badge="campaignBadge(c)"
        ratio="8 / 3"
        :class="{ 'is-ended': campaignStatus(c) === 'bitti' }"
      />
    </div>
  </div>
</template>

<style scoped>
.tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.is-ended { opacity: 0.55; }
@media (max-width: 767px) { .tiles { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); } }
</style>
