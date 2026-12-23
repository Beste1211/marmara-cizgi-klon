<script setup lang="ts">
// PAGE (SSR): ana sayfa — slider + ürün şeritleri. Veriyi useAsyncData ile sunucuda çeker.
import type { Banner, HomeSectionWithProducts } from '~/types'

const api = useApi()
const imageUrl = useImageUrl()

const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [banners, sections] = await Promise.all([
    api.get<Banner[]>('/banners'),
    api.get<HomeSectionWithProducts[]>('/home'),
  ])
  return { banners, sections }
})

// Hedefte bu şeritler dar pencerede daha büyük kartlarla (2 ürün) gösterilir
const LARGE_SECTIONS: ReadonlySet<string> = new Set(['dukkan-ozel', 'indirimli-setler', 'sizin-icin'])

// Şeritler arasındaki geniş tanıtım görseli: son banner kullanılır
const promo = computed(() => data.value?.banners.at(-1) ?? null)

useSeoMeta({
  title: 'Çizgi Roman, Manga ve Özel Ürünler',
  description:
    'Çizgi roman, manga, manhwa, kutulu setler, imzalı kitaplar ve dükkana özel varyant kapaklar. (Eğitim amaçlı klon)',
  ogTitle: 'Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Çizgi roman, manga, setler ve dükkana özel ürünler.',
})
</script>

<template>
  <div class="home">
    <!-- Sayfanın tek h1 başlığı: görsel tasarımda yer almaz, ekran okuyucu ve arama motorları için -->
    <h1 class="visually-hidden">Marmara Çizgi Dükkan (Klon) — Çizgi Roman, Manga ve Özel Ürünler</h1>
    <!-- Yükleniyor -->
    <div v-if="status === 'pending'" class="container home__loading">
      <BaseSkeleton ratio="16 / 6" />
      <ProductGrid :products="[]" loading :skeleton-count="4" />
    </div>

    <!-- Hata -->
    <div v-else-if="error" class="container">
      <ErrorState message="Ana sayfa yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)" @retry="refresh()" />
    </div>

    <template v-else-if="data">
      <HeroCarousel v-if="data.banners.length" :banners="data.banners" />
      <div class="container">
        <template v-for="(section, i) in data.sections" :key="section.id">
          <ProductCarousel
            v-if="section.products.length"
            :title="section.title"
            :products="section.products"
            :large="LARGE_SECTIONS.has(section.id)"
          />
          <!-- Hedef sitedeki gibi şeritler arasında geniş tanıtım görseli (yer tutucu) -->
          <NuxtLink v-if="i === 0 && promo" :to="promo.link" class="home__promo" :aria-label="promo.title">
            <BaseImage :src="imageUrl(promo.image)" :alt="promo.title" ratio="1200 / 300" />
          </NuxtLink>
        </template>
        <!-- Boş durum -->
        <EmptyState
          v-if="data.sections.every((s) => s.products.length === 0)"
          icon="package"
          title="Henüz ürün yok"
          description="Vitrinde gösterilecek ürün bulunamadı."
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.home__promo { display: block; margin: var(--space-8) 0; overflow: hidden; }
.home__promo :deep(img) { transition: transform 0.5s; }
@media (hover: hover) {
  .home__promo:hover :deep(img) { transform: scale(1.05); }
}
.home__loading { display: flex; flex-direction: column; gap: var(--space-8); padding-top: var(--space-4); }
</style>
