<script setup lang="ts">
// ORGANISM: mobil filtre paneli — FilterSidebar'ı soldan açılan çekmecede gösterir.
import type { FilterOption, ListingFilters, NavLink } from '~/types'

const filters = defineModel<ListingFilters>({ required: true })

withDefaults(
  defineProps<{ brandOptions: FilterOption[]; subcategories?: NavLink[]; total?: number; hide?: Array<'brands' | 'tag'> }>(),
  { subcategories: () => [], total: 0, hide: () => [] },
)

const ui = useUiStore()
const open = computed(() => ui.activeDrawer === 'mobile-filter')
</script>

<template>
  <DrawerPanel :open="open" title="Filtreler" side="right" @close="ui.closeDrawer()">
    <FilterSidebar v-model="filters" :brand-options="brandOptions" :subcategories="subcategories" :hide="hide" />
    <template #footer>
      <BaseButton block @click="ui.closeDrawer()">Sonuçları Göster ({{ total }})</BaseButton>
    </template>
  </DrawerPanel>
</template>
