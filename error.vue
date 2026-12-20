<script setup lang="ts">
// Nuxt hata sayfası (bir "page" değildir; app.vue yerine render edilir).
// 404 ve diğer hatalar (500 vb.) için ayrı içerik; arama kutusu, ana sayfa bağlantısı ve popüler kategoriler.
// app.vue render edilmediği için header'ın kullandığı global pencereler burada da yerleştirilir.
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const catalog = useCatalogStore()
const cart = useCartStore()
const favorites = useFavoritesStore()

// Hata app.vue'daki ilk veri çekiminden önce olduysa menü kategorileri boş kalmasın
await callOnce('catalog-base', () => catalog.fetchBase())
onMounted(() => {
  cart.restore()
  favorites.restore()
})

const is404 = computed(() => props.error.statusCode === 404)
const title = computed(() => (is404.value ? 'Aradığınız sayfa bulunamadı' : 'Bir şeyler ters gitti'))
const description = computed(() =>
  is404.value
    ? // Sayfalarımızın Türkçe mesajı ("Ürün bulunamadı") gösterilir; Nuxt router'ın İngilizce
      // "Page not found: /yol" mesajı kullanıcıya gösterilmez.
      (props.error.statusMessage && !/^page not found/i.test(props.error.statusMessage)
        ? `${props.error.statusMessage}. `
        : '') + 'Sayfa kaldırılmış, adı değişmiş ya da adres yanlış yazılmış olabilir.'
    : 'Sayfa yüklenirken beklenmeyen bir hata oluştu. Birkaç saniye sonra tekrar deneyin.',
)

const query = ref('')
function search(q: string): void {
  const term = q.trim()
  if (term.length < 2) return
  clearError({ redirect: `/arama?q=${encodeURIComponent(term)}` })
}

const popular = computed(() => catalog.rootCategories.slice(0, 6))

useSeoMeta({
  title: () => (is404.value ? 'Sayfa bulunamadı' : 'Hata'),
  robots: 'noindex, follow',
})

// Geliştirmede hata ayrıntısı konsola yazılır; kullanıcıya yığın izi gösterilmez
if (import.meta.dev && !is404.value) console.error(props.error)
</script>

<template>
  <NuxtLayout name="default">
    <div class="container err">
      <p class="err__code" aria-hidden="true">{{ error.statusCode }}</p>
      <h1 class="err__title">{{ title }}</h1>
      <p class="err__desc">{{ description }}</p>

      <div v-if="is404" class="err__search">
        <SearchBar v-model="query" placeholder="Kitap, seri veya yazar arayın" @submit="search" />
      </div>

      <div class="err__actions">
        <BaseButton size="lg" @click="clearError({ redirect: '/' })">
          <BaseIcon name="home" :size="18" /> Ana Sayfaya Dön
        </BaseButton>
        <BaseButton v-if="!is404" variant="outline" size="lg" @click="reloadNuxtApp()">Sayfayı Yenile</BaseButton>
      </div>

      <nav v-if="popular.length" class="err__cats" aria-label="Popüler kategoriler">
        <h2 class="err__cats-title">Popüler kategoriler</h2>
        <ul>
          <li v-for="c in popular" :key="c.id">
            <BaseButton variant="outline" size="sm" @click="clearError({ redirect: `/kategori/${c.slug}` })">{{ c.name }}</BaseButton>
          </li>
        </ul>
      </nav>
    </div>
  </NuxtLayout>
  <MiniCart />
  <MobileMenu />
  <LoginModal />
  <QuickViewModal />
  <AddedToCartModal />
  <ScrollToTop />
  <ToastContainer />
</template>

<style scoped>
.err { display: flex; flex-direction: column; align-items: center; text-align: center; padding: var(--space-12, 64px) var(--space-4); gap: var(--space-4); }
.err__code { margin: 0; font-size: clamp(72px, 14vw, 140px); font-weight: 900; line-height: 1; color: var(--c-accent); letter-spacing: -2px; }
.err__title { margin: 0; font-size: var(--fs-xl); font-weight: 900; text-transform: uppercase; }
.err__desc { margin: 0; max-width: 520px; color: var(--c-muted); }
.err__search { width: 100%; max-width: 480px; }
.err__actions { display: flex; gap: var(--space-3); flex-wrap: wrap; justify-content: center; }
.err__cats { margin-top: var(--space-6); }
.err__cats-title { margin: 0 0 var(--space-3); font-size: var(--fs-sm); text-transform: uppercase; }
.err__cats ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: var(--space-2); justify-content: center; }
</style>
