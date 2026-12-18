<script setup lang="ts">
// ORGANISM: ürün listeleme gövdesi — kategori, marka, kampanya, arama ve yeni ürünler sayfaları ortak kullanır.
// Sol: filtre paneli (≥1024px) · Üst: sonuç sayısı, mobil "Filtrele", sıralama, 3'lü/4'lü ızgara, seçili filtre çipleri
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
</script>

<template>
  <div class="listing">
    <FilterSidebar
      v-model="filters"
      class="listing__sidebar"
      :brand-options="brandOptions"
      :subcategories="subcategories"
      :hide="hide"
    />

    <div class="listing__main">
      <div class="listing__toolbar">
        <p class="listing__count" aria-live="polite">
          <template v-if="meta"><strong>{{ total }}</strong> ürün listeleniyor</template>
        </p>
        <BaseButton variant="outline" class="listing__filter-btn" @click="ui.openDrawer('mobile-filter')">
          <BaseIcon name="filter" :size="16" /> Filtrele<template v-if="activeFilterCount"> ({{ activeFilterCount }})</template>
        </BaseButton>
        <SortSelect v-model="sort" class="listing__sort" />
        <GridToggle v-model="columns" class="listing__grid-toggle" />
      </div>

      <div v-if="chips.length" class="listing__chips" aria-label="Seçili filtreler">
        <BaseTag v-for="c in chips" :key="c.key" removable @remove="c.remove()">{{ c.label }}</BaseTag>
        <button type="button" class="listing__clear" @click="emit('clear')">Tümünü temizle</button>
      </div>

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
        <Pagination v-if="meta" :page="meta.page" :total-pages="meta.totalPages" @change="(p: number) => emit('page', p)" />
      </template>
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
.listing {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: var(--space-8);
  align-items: start;
}
.listing__toolbar {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
}
.listing__count { margin: 0 auto 0 0; font-size: var(--fs-sm); color: var(--c-muted); }
.listing__count strong { color: var(--c-text); }
.listing__filter-btn { display: none; }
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

@media (max-width: 1023px) {
  .listing { grid-template-columns: minmax(0, 1fr); }
  .listing__sidebar,
  .listing__grid-toggle { display: none; }
  .listing__filter-btn { display: inline-flex; }
}
@media (max-width: 767px) {
  .listing__toolbar { flex-wrap: wrap; }
  .listing__count { flex-basis: 100%; }
  .listing__filter-btn,
  .listing__sort { flex: 1; }
  .listing__sort :deep(.sort-select__label) { display: none; }
  .listing__sort :deep(.base-select) { min-width: 0; width: 100%; }
}
</style>
