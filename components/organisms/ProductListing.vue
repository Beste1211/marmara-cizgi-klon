<script setup lang="ts">
// ORGANISM: ürün listeleme gövdesi — kategori, marka, kampanya, arama ve yeni ürünler sayfaları ortak kullanır.
// Hedef sitedeki düzen: üstte çerçeveli araç çubuğu (sıralama, "Stoktakiler", "Görünüm") ve siyah "FİLTRELER" düğmesi.
// Filtreler masaüstünde sağda ürünlerin üzerine açılan panelde, mobilde çekmecede. Altta "Toplam N ürün" ve sayfalama.
// Gövde: yükleniyor iskeleti / hata / boş durum / ızgara + sayfalama. Veri ve URL senkronu sayfadadır (useProductListing).
import type { FilterOption, ListingFilters, NavLink, PaginationMeta, Product, SortOption } from '~/types'

const filters = defineModel<ListingFilters>('filters', { required: true })
const sort = defineModel<SortOption>('sort', { required: true })

const props = withDefaults(
  defineProps<{
    products: Product[]
    meta: PaginationMeta | null
    pending: boolean
    errorMessage: string | null
    brandOptions: FilterOption[]
    subcategories?: NavLink[]
    hide?: Array<'brands' | 'tag'>
    activeFilterCount: number
    emptyTitle?: string
  }>(),
  { subcategories: () => [], hide: () => [], emptyTitle: 'Ürün bulunamadı' },
)

const emit = defineEmits<{ page: [page: number]; retry: []; clear: [] }>()

const ui = useUiStore()
const columns = ref<3 | 4>(4)

interface Chip {
  key: string
  label: string
  remove: () => void
}

/** Seçili filtreler çip olarak; × ile tek tek kaldırılır */
const chips = computed<Chip[]>(() => {
  const f = filters.value
  const out: Chip[] = f.brands.map((slug) => ({
    key: `b-${slug}`,
    label: props.brandOptions.find((b) => b.value === slug)?.label ?? slug,
    remove: () => (filters.value = { ...f, brands: f.brands.filter((b) => b !== slug) }),
  }))
  if (f.minPrice !== undefined || f.maxPrice !== undefined) {
    out.push({
      key: 'price',
      label: `${f.minPrice !== undefined ? formatPrice(f.minPrice) : '0 TL'} – ${f.maxPrice !== undefined ? formatPrice(f.maxPrice) : '∞'}`,
      remove: () => (filters.value = { ...f, minPrice: undefined, maxPrice: undefined }),
    })
  }
  if (f.tag) out.push({ key: 'tag', label: tagLabel(f.tag), remove: () => (filters.value = { ...f, tag: undefined }) })
  if (f.inStock) out.push({ key: 'stock', label: 'Stokta olanlar', remove: () => (filters.value = { ...f, inStock: false }) })
  return out
})

const total = computed(() => props.meta?.total ?? 0)

const inStock = computed({
  get: () => filters.value.inStock,
  set: (v: boolean) => (filters.value = { ...filters.value, inStock: v }),
})

// Hedefteki gibi 768 px ve üstünde panel düğmenin altında sayfa içinde açılır; telefonda tam ekran çekmece kullanılır
const panelOpen = ref(false)
function toggleFilters(): void {
  if (window.matchMedia('(max-width: 767px)').matches) ui.openDrawer('mobile-filter')
  else panelOpen.value = !panelOpen.value
}
</script>

<template>
  <div class="listing">
    <div class="listing__toolbar">
      <div class="listing__bar">
        <SortSelect v-model="sort" class="listing__sort" />
        <BaseCheckbox v-model="inStock" class="listing__stock">Stoktakiler</BaseCheckbox>
        <GridToggle v-model="columns" class="listing__grid-toggle" />
      </div>
      <button type="button" class="listing__filter-btn" :aria-expanded="panelOpen" @click="toggleFilters">
        <BaseIcon :name="panelOpen ? 'close' : 'menu'" :size="16" />
        {{ panelOpen ? 'Filtreyi Kapat' : 'Filtreler' }}<template v-if="activeFilterCount"> ({{ activeFilterCount }})</template>
      </button>
    </div>

    <div v-if="chips.length" class="listing__chips" aria-label="Seçili filtreler">
      <BaseTag v-for="c in chips" :key="c.key" removable @remove="c.remove()">{{ c.label }}</BaseTag>
      <button type="button" class="listing__clear" @click="emit('clear')">Tümünü temizle</button>
    </div>

    <div class="listing__body">
      <div v-if="panelOpen" class="listing__panel">
        <FilterSidebar v-model="filters" :brand-options="brandOptions" :subcategories="subcategories" :hide="hide">
          <template #actions>
            <BaseButton variant="accent" block @click="panelOpen = false">Seçimi Filtrele</BaseButton>
          </template>
        </FilterSidebar>
      </div>

      <div class="listing__main" :class="{ 'is-dimmed': panelOpen }">
        <ErrorState v-if="errorMessage" :message="errorMessage" @retry="emit('retry')" />
        <ProductGrid v-else-if="pending" :products="[]" loading :columns="columns" :skeleton-count="columns * 2" />
        <EmptyState
          v-else-if="products.length === 0"
          icon="search"
          :title="emptyTitle"
          :description="activeFilterCount ? 'Seçtiğiniz filtrelere uyan ürün yok. Filtreleri azaltmayı deneyin.' : 'Bu listede henüz ürün bulunmuyor.'"
        >
          <BaseButton v-if="activeFilterCount" variant="outline" @click="emit('clear')">Filtreleri Temizle</BaseButton>
          <NuxtLink v-else to="/"><BaseButton>Alışverişe Devam Et</BaseButton></NuxtLink>
        </EmptyState>
        <template v-else>
          <ProductGrid :products="products" :columns="columns" />
          <p v-if="meta" class="listing__total" aria-live="polite">Toplam {{ total }} ürün bulunmaktadır.</p>
          <Pagination v-if="meta" :page="meta.page" :total-pages="meta.totalPages" @change="(p: number) => emit('page', p)" />
        </template>
      </div>
    </div>

    <MobileFilterDrawer
      v-model="filters"
      :brand-options="brandOptions"
      :subcategories="subcategories"
      :hide="hide"
      :total="total"
    />
  </div>
</template>

<style scoped>
.listing__toolbar { display: flex; align-items: stretch; gap: 20px; margin-bottom: 20px; }
.listing__bar {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 50px;
  padding: 0 14px;
  border: 1px solid var(--c-text);
}
.listing__stock { font-size: 12px; }
.listing__grid-toggle { margin-left: auto; }
.listing__filter-btn {
  width: calc((100% - 60px) / 4);
  min-width: 160px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 22px;
  border: none;
  background: #000;
  color: #fff;
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
}
.listing__chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}
.listing__clear {
  border: none;
  background: none;
  padding: 0;
  font: inherit;
  font-size: var(--fs-xs);
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
}
.listing__body { position: relative; }
.listing__panel {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 5;
  width: calc((100% - 60px) / 4);
  min-width: 220px;
  max-height: 100%;
  overflow-y: auto;
}
/* Hedef: panel açıkken ürünlerin üzerine %80 beyaz örtü iner */
.listing__main.is-dimmed { opacity: 0.2; pointer-events: none; }
.listing__total { margin: 28px 0 12px; text-align: center; font-size: 13px; }

@media (max-width: 1023px) {
  .listing__grid-toggle { display: none; }
}
/* Tablet (yarım ekran): hedefte sıralama + "Stoktakiler" kutusu solda, FİLTRELER düğmesi sağda (≈ %30), panel 190 px */
@media (min-width: 768px) and (max-width: 1023px) {
  .listing__toolbar { gap: 15px; }
  .listing__bar { min-height: 40px; gap: 16px; padding: 0 10px; }
  .listing__filter-btn { width: 31%; min-width: 0; font-size: 12px; padding: 0 18px; }
  .listing__panel { width: 190px; min-width: 0; }
}
/* Telefon: hedef sitedeki gibi yarım genişlikte sıralama kutusu ve FİLTRELER düğmesi; filtreler çekmecede */
@media (max-width: 767px) {
  .listing__panel { display: none; }
  .listing__main.is-dimmed { opacity: 1; pointer-events: auto; }
  .listing__toolbar { gap: 10px; }
  .listing__bar { flex: 1 1 50%; min-width: 0; gap: 0; padding: 0 6px; min-height: 46px; }
  .listing__stock { display: none; }
  .listing__sort { width: 100%; }
  .listing__sort :deep(.base-select) { min-width: 0; width: 100%; font-size: 13px; }
  .listing__filter-btn { flex: 1 1 50%; width: auto; min-width: 0; padding: 0 14px; font-size: 14px; }
}
</style>
