<script setup lang="ts">
// ORGANISM: mobil/tablet menü çekmecesi (soldan). Hedef sitedeki düzen: turkuaz "MENÜ" başlığı,
// büyük harfli ana kategoriler (akordeon), büyük harfli alt kategoriler, en altta Favorilerim ve Kargo Takip.
const ui = useUiStore()
const catalog = useCatalogStore()
const route = useRoute()

const open = computed(() => ui.activeDrawer === 'mobile-menu')
// Açık grupların id'leri. Hedef sitedeki gibi birden fazla grup aynı anda açık kalabilir.
const expandedIds = ref<string[]>([])

function setExpanded(id: string, isOpen: boolean) {
  expandedIds.value = isOpen ? [...expandedIds.value, id] : expandedIds.value.filter((x) => x !== id)
}

watch(() => route.fullPath, () => open.value && ui.closeDrawer())
</script>

<template>
  <DrawerPanel :open="open" title="Menü" side="left" variant="accent" @close="ui.closeDrawer()">
    <nav aria-label="Mobil menü" class="mobile-menu">
      <AccordionItem
        v-for="cat in catalog.rootCategories"
        :key="cat.id"
        :title="cat.name"
        icon="chevron"
        class="mobile-menu__root"
        :open="expandedIds.includes(cat.id)"
        @update:open="(v: boolean) => setExpanded(cat.id, v)"
      >
        <ul class="mobile-menu__sub">
          <li v-for="child in catalog.childrenOf(cat.id)" :key="child.id">
            <AccordionItem
              v-if="child.seriesNames?.length"
              :title="child.name"
              icon="chevron"
              class="mobile-menu__child"
              :open="expandedIds.includes(child.id)"
              @update:open="(v: boolean) => setExpanded(child.id, v)"
            >
              <ul class="mobile-menu__series">
                <li v-for="name in child.seriesNames" :key="name">
                  <BaseLink :to="`/arama?q=${encodeURIComponent(name)}`">{{ name }}</BaseLink>
                </li>
                <li><BaseLink :to="`/kategori/${child.slug}`">Tümünü Gör</BaseLink></li>
              </ul>
            </AccordionItem>
            <BaseLink v-else :to="`/kategori/${child.slug}`" class="mobile-menu__item">{{ child.name }}</BaseLink>
          </li>
          <li><BaseLink :to="`/kategori/${cat.slug}`" class="mobile-menu__item">Tümünü Gör</BaseLink></li>
        </ul>
      </AccordionItem>
    </nav>
    <div class="mobile-menu__utils">
      <BaseLink to="/hesabim/favorilerim" class="mobile-menu__util"><BaseIcon name="heart" :size="16" /> Favorilerim</BaseLink>
      <BaseLink to="/siparis-takip" class="mobile-menu__util"><BaseIcon name="truck" :size="16" /> Kargo Takip</BaseLink>
    </div>
  </DrawerPanel>
</template>

<style scoped>
.mobile-menu :deep(.accordion) { border-bottom: 1px solid #333; }
.mobile-menu__root > :deep(.accordion__head) { padding: 16px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: #111; }
.mobile-menu__root > :deep(.accordion__body) { padding: 0; color: var(--c-text); }
.mobile-menu__sub { list-style: none; margin: 0; padding: 0 0 0 10px; }
.mobile-menu__sub > li { border-top: 1px solid var(--c-border); }
.mobile-menu__sub :deep(.mobile-menu__child) { border-bottom: none; }
.mobile-menu__child > :deep(.accordion__head),
.mobile-menu__item { padding: 13px 0; font-size: 12px; font-weight: 400; text-transform: uppercase; color: var(--c-text); }
.mobile-menu__item { display: block; }
.mobile-menu__child > :deep(.accordion__body) { padding: 0 0 8px 10px; }
.mobile-menu__series { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; font-size: 12px; }
.mobile-menu__utils { margin-top: auto; padding: 24px 0; display: flex; flex-direction: column; gap: 10px; }
.mobile-menu__util { display: flex; align-items: center; gap: 8px; padding: 14px 12px; background: var(--c-bg-softer); font-size: 14px; }
</style>
