<script setup lang="ts">
// ORGANISM: mobil/tablet menü çekmecesi (soldan). Ana kategoriler akordeon, alt kategoriler bağlantı.
import type { NavLink } from '~/types'

const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()
const route = useRoute()

const open = computed(() => ui.activeDrawer === 'mobile-menu')
const expanded = ref<string | null>(null)

const EXTRA_LINKS: NavLink[] = [
  { label: 'Kampanyalar', to: '/kampanyalar' },
  { label: 'Yeni Ürünler', to: '/yeni-urunler' },
  { label: 'Markalar', to: '/markalar' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim' },
  { label: 'Kargo Takip', to: '/siparis-takip' },
  { label: 'Sık Sorulan Sorular', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
]

watch(() => route.fullPath, () => open.value && ui.closeDrawer())

function account(): void {
  if (auth.isLoggedIn) navigateTo('/hesabim/profil')
  else ui.openModal('login')
}
</script>

<template>
  <DrawerPanel :open="open" title="Menü" side="left" @close="ui.closeDrawer()">
    <nav aria-label="Mobil menü">
      <AccordionItem
        v-for="cat in catalog.rootCategories"
        :key="cat.id"
        :title="cat.name"
        :open="expanded === cat.id"
        @update:open="(v: boolean) => (expanded = v ? cat.id : null)"
      >
        <ul class="mobile-menu__sub">
          <li><BaseLink :to="`/kategori/${cat.slug}`" variant="underline">Tümünü Gör</BaseLink></li>
          <li v-for="child in catalog.childrenOf(cat.id)" :key="child.id">
            <BaseLink :to="`/kategori/${child.slug}`">{{ child.name }}</BaseLink>
          </li>
        </ul>
      </AccordionItem>
      <ul class="mobile-menu__links">
        <li v-for="l in EXTRA_LINKS" :key="l.to"><BaseLink :to="l.to">{{ l.label }}</BaseLink></li>
      </ul>
    </nav>
    <template #footer>
      <BaseButton variant="secondary" block @click="account">
        <BaseIcon name="user" :size="18" /> {{ auth.isLoggedIn ? 'Hesabım' : 'Giriş Yap / Üye Ol' }}
      </BaseButton>
    </template>
  </DrawerPanel>
</template>

<style scoped>
.mobile-menu__sub { list-style: none; margin: 0; padding: 0 0 0 var(--space-2); display: flex; flex-direction: column; gap: 12px; color: var(--c-text); }
.mobile-menu__links { list-style: none; margin: var(--space-4) 0; padding: 0; display: flex; flex-direction: column; gap: 14px; font-weight: 600; }
</style>
