<script setup lang="ts">
// PAGE (SSR): markalar / yayınevleri — alfabetik marka kartları, harf dizini ile.
import type { Brand } from '~/types'

const api = useApi()
const imageUrl = useImageUrl()

const { data, status, error, refresh } = await useAsyncData('markalar', () => api.get<Brand[]>('/brands'))

/** İlk harfe göre gruplar (A, D, E, G ...) — Türkçe sıralama */
const groups = computed(() => {
  const map = new Map<string, Brand[]>()
  for (const b of data.value ?? []) {
    const letter = b.name.charAt(0).toLocaleUpperCase('tr')
    map.set(letter, [...(map.get(letter) ?? []), b])
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b, 'tr')).map(([letter, brands]) => ({ letter, brands }))
})

useSeoMeta({
  title: 'Markalar',
  description: 'Çizgi roman ve manga yayınevleri, markalar.',
  ogTitle: 'Markalar | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Çizgi roman ve manga yayınevleri, markalar.',
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Markalar' }]" />
    <header class="page-head">
      <h1 class="page-head__title">Markalar</h1>
      <p class="page-head__desc">Yayınevine göre alışveriş yapın.</p>
    </header>

    <div v-if="status === 'pending'" class="tiles">
      <BaseSkeleton v-for="i in 8" :key="i" ratio="2 / 1" />
    </div>
    <ErrorState v-else-if="error" message="Markalar yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)" @retry="refresh()" />
    <EmptyState v-else-if="groups.length === 0" icon="package" title="Henüz marka yok" />
    <template v-else>
      <nav class="letters" aria-label="Harf dizini">
        <a v-for="g in groups" :key="g.letter" :href="`#harf-${g.letter}`" class="letters__link">{{ g.letter }}</a>
      </nav>
      <section v-for="g in groups" :id="`harf-${g.letter}`" :key="g.letter" class="group">
        <h2 class="group__letter">{{ g.letter }}</h2>
        <div class="tiles">
          <TileCard
            v-for="b in g.brands"
            :key="b.id"
            :to="`/marka/${b.slug}`"
            :title="b.name"
            :subtitle="b.description"
            :image="imageUrl(b.logo)"
            ratio="2 / 1"
          />
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.letters { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: var(--space-6); }
.letters__link {
  display: grid;
  place-items: center;
  min-width: 36px;
  height: 36px;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  font-weight: 800;
  color: inherit;
  text-decoration: none;
}
.letters__link:hover { border-color: var(--c-black); }
.group { margin-bottom: var(--space-8); scroll-margin-top: 120px; }
.group__letter { margin: 0 0 var(--space-3); font-size: var(--fs-lg); border-bottom: 2px solid var(--c-black); padding-bottom: var(--space-2); }
.tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-4); }
@media (max-width: 1023px) { .tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 767px) { .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3); } }
</style>
