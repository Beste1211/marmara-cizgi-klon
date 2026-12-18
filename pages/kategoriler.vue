<script setup lang="ts">
// PAGE (SSR): tüm kategoriler — ana kategoriler ve alt kategorileri kart ızgarası olarak.
import type { Category } from '~/types'

const api = useApi()
const imageUrl = useImageUrl()

const { data, status, error, refresh } = await useAsyncData('kategoriler', () => api.get<Category[]>('/categories'))

// Hedef sitedeki menü sırası
const ORDER = ['ozel-urunler', 'cizgi-roman', 'manga-ve-manhwa', 'setler']
const groups = computed(() => {
  const all = data.value ?? []
  return all
    .filter((c) => c.parentId === null)
    .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug))
    .map((root) => ({ root, children: all.filter((c) => c.parentId === root.id) }))
})

useSeoMeta({
  title: 'Tüm Kategoriler',
  description: 'Çizgi roman, manga, manhwa, setler ve özel ürün kategorileri.',
  ogTitle: 'Tüm Kategoriler | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Çizgi roman, manga, manhwa, setler ve özel ürün kategorileri.',
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Kategoriler' }]" />
    <header class="page-head">
      <h1 class="page-head__title">Tüm Kategoriler</h1>
    </header>

    <div v-if="status === 'pending'" class="tiles">
      <BaseSkeleton v-for="i in 8" :key="i" ratio="4 / 3" />
    </div>
    <ErrorState v-else-if="error" message="Kategoriler yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)" @retry="refresh()" />
    <EmptyState v-else-if="groups.length === 0" icon="package" title="Kategori bulunamadı" />
    <template v-else>
      <section v-for="g in groups" :key="g.root.id" class="group">
        <div class="group__head">
          <h2 class="group__title">{{ g.root.name }}</h2>
          <BaseLink :to="`/kategori/${g.root.slug}`" variant="underline">Tümünü Gör ({{ g.root.productCount }})</BaseLink>
        </div>
        <div class="tiles">
          <TileCard
            v-for="c in g.children.length ? g.children : [g.root]"
            :key="c.id"
            :to="`/kategori/${c.slug}`"
            :title="c.name"
            :subtitle="`${c.productCount} ürün`"
            :image="imageUrl(c.image)"
          />
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.group { margin-bottom: var(--space-8); }
.group__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-4); margin-bottom: var(--space-4); }
.group__title { margin: 0; font-size: var(--fs-lg); }
.tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-4); }
@media (max-width: 1023px) { .tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 767px) { .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3); } }
</style>
