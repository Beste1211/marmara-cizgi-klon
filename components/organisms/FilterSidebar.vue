<script setup lang="ts">
// ORGANISM: listeleme filtre paneli — alt kategoriler, markalar, fiyat aralığı, etiket, stok.
// Durum v-model (ListingFilters) ile sayfaya bağlıdır; sayfa bunu URL sorgusuna yazar.
import type { FilterOption, ListingFilters, NavLink } from '~/types'

const filters = defineModel<ListingFilters>({ required: true })

// hide: sayfanın sabitlediği filtreyi gizler (ör. marka sayfasında "Markalar", yeni ürünlerde "Özellik")
withDefaults(
  defineProps<{ brandOptions: FilterOption[]; subcategories?: NavLink[]; hide?: Array<'brands' | 'tag'> }>(),
  { subcategories: () => [], hide: () => [] },
)

// Panel sayfada iki kez bulunabilir (masaüstü kenar çubuğu + mobil çekmece): radyo grubu adları çakışmasın
const tagGroupName = `tag-${useId()}`

const TAG_OPTIONS: FilterOption[] = [
  { label: 'Tümü', value: '' },
  { label: 'Yeni', value: 'yeni' },
  { label: 'İmzalı Kitap', value: 'imzali' },
  { label: 'Kargo Sıfırlayan', value: 'kargo-bedava' },
  { label: 'Dükkan Özel', value: 'dukkan-ozel' },
  { label: 'Limitli', value: 'limitli' },
]

const brands = computed({
  get: () => filters.value.brands,
  set: (v: string[]) => (filters.value = { ...filters.value, brands: v }),
})
const tag = computed({
  get: () => filters.value.tag ?? '',
  set: (v: string) => (filters.value = { ...filters.value, tag: v || undefined }),
})
const inStock = computed({
  get: () => filters.value.inStock,
  set: (v: boolean) => (filters.value = { ...filters.value, inStock: v }),
})

function applyPrice(range: { min?: number; max?: number }): void {
  filters.value = { ...filters.value, minPrice: range.min, maxPrice: range.max }
}

function clearAll(): void {
  filters.value = { brands: [], inStock: false }
}
</script>

<template>
  <aside class="filters" aria-label="Filtreler">
    <section v-if="subcategories.length" class="filters__section">
      <h3 class="filters__title">Kategoriler</h3>
      <ul class="filters__links">
        <li v-for="s in subcategories" :key="s.to"><BaseLink :to="s.to">{{ s.label }}</BaseLink></li>
      </ul>
    </section>

    <FilterGroup v-if="!hide.includes('brands') && brandOptions.length" v-model="brands" title="Marka" :options="brandOptions" />

    <PriceRangeFilter :min="filters.minPrice" :max="filters.maxPrice" @apply="applyPrice" />

    <section v-if="!hide.includes('tag')" class="filters__section">
      <h3 class="filters__title">Özellik</h3>
      <div class="filters__radios" role="radiogroup" aria-label="Ürün özelliği">
        <BaseRadio v-for="o in TAG_OPTIONS" :key="o.value" v-model="tag" :name="tagGroupName" :value="o.value">{{ o.label }}</BaseRadio>
      </div>
    </section>

    <section class="filters__section">
      <BaseCheckbox v-model="inStock">Stoktakiler</BaseCheckbox>
    </section>

    <BaseButton variant="outline" block @click="clearAll">Filtreleri Temizle</BaseButton>
    <slot name="actions" />
  </aside>
</template>

<style scoped>
/* Hedef: her bölüm ayrı, ince çerçeveli beyaz kutu; başlıklar 16px yarı kalın, aralarında 15px boşluk */
.filters { display: flex; flex-direction: column; gap: 15px; }
.filters__section,
.filters :deep(.filter-group),
.filters :deep(.price-range) { padding: 14px 15px; border: 1px solid #ebebeb; background: #fff; }
.filters__title { margin: 0 0 10px; font-size: 16px; font-weight: 600; }
.filters__links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 14px; }
.filters :deep(.price-range__title) { font-size: 16px; font-weight: 600; text-transform: none; }
.filters__radios { display: flex; flex-direction: column; gap: 8px; }
.filters :deep(.filter-group__head) { text-transform: none; font-weight: 600; font-size: 16px; padding: 0; }
.filters :deep(.filter-group__head svg) { color: var(--c-accent); }
.filters :deep(.filter-group__list) { max-height: none; overflow: visible; }
/* Dar panelde fiyat kutuları yan yana yarım genişlik, uygula düğmesi altta tam genişlik */
.filters :deep(.price-range__row) { flex-wrap: wrap; }
.filters :deep(.price-range__row > span) { display: none; }
.filters :deep(.price-range__row .base-input) { flex: 1 1 40%; min-width: 0; }
.filters :deep(.price-range__row > .btn) { flex: 1 1 100%; width: 100%; }
.filters__radios { font-size: 14px; }
.filters :deep(.filter-group__count) { font-size: inherit; color: inherit; }
.filters :deep(.filter-group__list .base-checkbox), .filters :deep(.filters__section .base-checkbox) { font-size: 14px; }
</style>
