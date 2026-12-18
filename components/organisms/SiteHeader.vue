<script setup lang="ts">
// ORGANISM: site başlığı — üst bağlantılar, logo, kategori menüsü (alt menülü), arama (öneriler),
// üye ve sepet ikonları. Store kullanır: catalog (menü), cart (sayaç), auth, ui (çekmece/modal).
import type { SearchSuggestion } from '~/types'

const catalog = useCatalogStore()
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const api = useApi()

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
            <ul v-if="catalog.childrenOf(cat.id).length" class="header__dropdown">
              <li v-for="child in catalog.childrenOf(cat.id)" :key="child.id">
                <BaseLink :to="`/kategori/${child.slug}`">{{ child.name }}</BaseLink>
              </li>
            </ul>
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

    <div class="container header__search-mobile">
      <SearchBar v-model="query" :suggestions="suggestions" @submit="search" @select="openSuggestion" />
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
.header__top-inner { display: flex; justify-content: flex-end; gap: var(--space-6); height: 36px; align-items: center; }
.header__util { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-sm); }

.header__main { display: flex; align-items: center; gap: var(--space-6); height: 84px; }
.header__logo { flex-shrink: 0; }
.header__nav { flex: 1; display: flex; justify-content: center; }
.header__nav-list { display: flex; gap: var(--space-4); margin: 0; padding: 0; list-style: none; }
.header__nav-item { position: relative; padding: 30px 0; }
.header__dropdown {
  position: absolute;
  top: 100%;
  left: -16px;
  min-width: 220px;
  margin: 0;
  padding: var(--space-2) 0;
  list-style: none;
  background: #fff;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  box-shadow: var(--shadow-lg);
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px);
  transition: opacity 0.15s, transform 0.15s, visibility 0.15s;
}
.header__dropdown :deep(a) { display: block; padding: 8px var(--space-4); font-size: var(--fs-sm); }
.header__dropdown :deep(a:hover) { background: var(--c-bg-soft); }
.header__nav-item:hover .header__dropdown,
.header__nav-item:focus-within .header__dropdown { opacity: 1; visibility: visible; transform: none; }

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
.header__search-mobile { display: none; padding-bottom: var(--space-3); }

/* Tablet: menü çekmeceye taşınır */
@media (max-width: 1023px) {
  .header__nav { display: none; }
  .header__burger { display: grid; }
  .header__main { gap: var(--space-3); height: 72px; }
  .header__logo { margin-right: auto; }
  .header__search { width: 260px; }
}
/* Mobil: arama ikinci satıra iner, üst bağlantılar gizlenir */
@media (max-width: 767px) {
  .header__top { display: none; }
  .header__main { height: 64px; }
  .header__search { display: none; }
  .header__search-mobile { display: block; }
  .header__logo :deep(.logo__text) { display: none; }
}
</style>
