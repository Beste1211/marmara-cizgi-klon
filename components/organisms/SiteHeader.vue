<script setup lang="ts">
// ORGANISM: site başlığı — üst bağlantılar, logo, kategori menüsü (alt menülü), arama (öneriler),
// üye ve sepet ikonları. Store kullanır: catalog (menü), cart (sayaç), auth, ui (çekmece/modal).
import type { SearchSuggestion } from '~/types'

const catalog = useCatalogStore()
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const api = useApi()
const imageUrl = useImageUrl()
// Yayınevi/seri listesi olan ana kategori (Çizgi Romanlar) sütunlu, diğerleri yazılı ızgara olarak açılır
function hasSeries(parentId: string): boolean {
  return catalog.childrenOf(parentId).some((c) => c.seriesNames?.length)
}

// ---- Arama + öneriler (300 ms gecikmeli) ----
const query = ref('')
const debounced = useDebounce(query, 300)
const suggestions = ref<SearchSuggestion[]>([])

watch(debounced, async (q) => {
  if (q.trim().length < 2) {
    suggestions.value = []
    return
  }
  try {
    suggestions.value = await api.get<SearchSuggestion[]>('/search/suggestions', { q: q.trim() })
  } catch {
    suggestions.value = []
  }
})

function search(q: string): void {
  navigateTo({ path: '/arama', query: { q } })
}

function openSuggestion(s: SearchSuggestion): void {
  const base = s.type === 'product' ? '/urun/' : s.type === 'category' ? '/kategori/' : '/marka/'
  query.value = ''
  navigateTo(base + s.slug)
}

function onAccountClick(): void {
  if (auth.isLoggedIn) navigateTo('/hesabim/profil')
  else ui.openModal('login')
}

// Sayfa kaydırılınca gölge
const scrolled = ref(false)
function onScroll(): void {
  scrolled.value = window.scrollY > 40
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="header__top">
      <div class="container header__top-inner">
        <BaseLink to="/hesabim/favorilerim" class="header__util"><BaseIcon name="heart" :size="20" /> Favorilerim</BaseLink>
        <BaseLink to="/siparis-takip" class="header__util"><BaseIcon name="truck" :size="20" /> Kargo Takip</BaseLink>
      </div>
    </div>

    <div class="container header__main">
      <button type="button" class="header__icon header__burger" aria-label="Menüyü aç" @click="ui.openDrawer('mobile-menu')">
        <BaseIcon name="menu" :size="26" />
      </button>

      <NuxtLink to="/" class="header__logo" aria-label="Ana sayfa"><BaseLogo /></NuxtLink>

      <nav class="header__nav" aria-label="Ana menü">
        <ul class="header__nav-list">
          <li v-for="cat in catalog.rootCategories" :key="cat.id" class="header__nav-item">
            <BaseLink :to="`/kategori/${cat.slug}`" variant="nav">{{ cat.name }}</BaseLink>
            <!-- Hedef sitedeki gibi tam genişlikte çok sütunlu menü: alt kategori başlığı, altında seriler -->
            <div v-if="catalog.childrenOf(cat.id).length" class="header__mega">
              <ul class="header__mega-grid" :class="{ 'header__mega-grid--text': !hasSeries(cat.id) }">
                <li v-for="child in catalog.childrenOf(cat.id)" :key="child.id" class="header__mega-col" :class="{ 'header__mega-col--text': child.menuStyle === 'text' }">
                  <NuxtLink v-if="child.menuStyle === 'image'" :to="`/kategori/${child.slug}`" class="header__mega-img" tabindex="-1">
                    <BaseImage :src="imageUrl(child.image)" :alt="child.name" ratio="1/1" />
                  </NuxtLink>
                  <BaseLink :to="`/kategori/${child.slug}`" class="header__mega-title">{{ child.name }}</BaseLink>
                  <template v-if="child.seriesNames?.length">
                    <BaseLink v-for="name in child.seriesNames" :key="name" :to="`/arama?q=${encodeURIComponent(name)}`" class="header__mega-link">{{ name }}</BaseLink>
                    <BaseLink :to="`/kategori/${child.slug}`" class="header__mega-all">Tüm Ürünler</BaseLink>
                  </template>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </nav>

      <div class="header__search">
        <SearchBar v-model="query" :suggestions="suggestions" @submit="search" @select="openSuggestion" />
      </div>

      <div class="header__actions">
        <button type="button" class="header__icon" :aria-label="auth.isLoggedIn ? 'Hesabım' : 'Giriş yap'" @click="onAccountClick">
          <BaseIcon name="user" :size="26" />
        </button>
        <button type="button" class="header__icon header__cart" :aria-label="`Sepetim, ${cart.count} ürün`" @click="ui.openDrawer('mini-cart')">
          <BaseIcon name="bag" :size="26" />
          <BaseBadge variant="count" class="header__count">{{ cart.count }}</BaseBadge>
        </button>
      </div>
    </div>

  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: #fff;
  border-bottom: 1px solid var(--c-border);
  transition: box-shadow 0.2s;
}
.header.is-scrolled { box-shadow: var(--shadow-sm); }
.header__top { border-bottom: 1px solid var(--c-border); }
.header__top-inner { display: flex; justify-content: flex-end; gap: var(--space-6); height: 30px; align-items: center; }
.header__util { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; }

.header__main { display: flex; align-items: center; gap: var(--space-6); height: 72px; }
.header__logo { flex-shrink: 0; }
.header__logo :deep(.logo__box) { width: 60px; height: 60px; }
.header__nav { flex: 1; display: flex; justify-content: center; align-self: stretch; }
.header__nav-list { display: flex; gap: 22px; margin: 0; padding: 0; list-style: none; }
.header__nav-item { display: flex; align-items: center; }
/* Hedefteki gibi menü başlıklarının hizasından kapsayıcının sağına kadar açılır
   (1280px'te ilk menü başlığı kapsayıcının solundan ≈ 260px içeride) */
.header__main { position: relative; }
.header__mega {
  position: absolute;
  top: 100%;
  left: 250px;
  right: 0;
  background: #fff;
  border-top: 1px solid var(--c-border);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s, visibility 0.15s;
}
.header__mega-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 28px 16px;
  margin: 0 auto;
  padding: 24px var(--space-4) 28px;
  list-style: none;
}
.header__mega-col { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
.header__mega-img { width: 110px; margin-bottom: 4px; }
.header__mega-col--text { justify-content: center; }
.header__mega-title { font-size: 14px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; }
.header__mega-link { font-size: 13px; }
.header__mega-link:hover, .header__mega-title:hover { color: var(--c-accent-dark); }
.header__mega-grid--text { gap: 26px 16px; padding: 26px 24px 30px; }
.header__mega-grid--text .header__mega-title { font-size: 13px; margin: 0; }
.header__mega-all { font-size: 13px; font-weight: 700; color: var(--c-accent); }
.header__nav-item:hover .header__mega,
.header__nav-item:focus-within .header__mega { opacity: 1; visibility: visible; }

.header__search { width: 300px; flex-shrink: 0; }
.header__actions { display: flex; align-items: center; gap: var(--space-3); }
.header__icon {
  position: relative;
  display: grid;
  place-items: center;
  padding: 6px;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--c-text);
}
.header__count { position: absolute; top: 0; right: -2px; }
.header__burger { display: none; }

/* Dar masaüstü (1024–1279px): menü başlıkları tek satırda kalsın */
.header__nav-list :deep(a) { white-space: nowrap; }
@media (max-width: 1279px) {
  .header__main { gap: var(--space-4); }
  .header__nav-list { gap: 16px; }
  .header__search { width: 230px; }
}
/* Tablet: menü çekmeceye taşınır */
@media (max-width: 1023px) {
  .header__nav { display: none; }
  .header__burger { display: grid; }
  .header__main { gap: var(--space-3); height: 72px; }
  .header__search { width: 260px; margin-left: auto; }
}
/* Mobil: hedef sitedeki gibi tek satır — menü, logo, arama, hesap, sepet */
@media (max-width: 767px) {
  .header__top { display: none; }
  .header__main { height: 60px; gap: 8px; padding: 0 10px; }
  .header__burger { padding: 2px; }
  .header__logo { margin-right: 0; }
  .header__logo :deep(.logo__box) { width: 40px; height: 40px; font-size: 15px; }
  .header__logo :deep(.logo__text) { display: none; }
  /* Hedefte arama kutusu sağda sabit genişlikte durur, logo menü düğmesinin yanında kalır */
  .header__search { width: 160px; margin-left: auto; }
  .header__actions { gap: 2px; }
  .header__icon { padding: 4px; }
}
@media (max-width: 400px) {
  .header__search { width: 140px; }
}
</style>
