<script setup lang="ts">
// MOLECULE: listeleme sıralama seçimi.
import type { SelectOption, SortOption } from '~/types'

const sort = defineModel<SortOption>({ default: 'yeni' })

// Hedefte varsayılan ve ilk seçenek "Yeniden Eskiye"; ödev gereği fiyat vb. sıralamalar da altında sunulur
const OPTIONS: SelectOption<SortOption>[] = [
  { label: 'Yeniden Eskiye', value: 'yeni' },
  { label: 'Fiyat: Düşükten Yükseğe', value: 'fiyat-artan' },
  { label: 'Fiyat: Yüksekten Düşüğe', value: 'fiyat-azalan' },
  { label: 'Çok Satanlar', value: 'cok-satan' },
  { label: 'İndirim Oranı', value: 'indirim' },
  { label: 'Önerilen', value: 'onerilen' },
]

const id = useId()
const proxy = computed<string>({
  get: () => sort.value,
  set: (v) => {
    const found = OPTIONS.find((o) => o.value === v)
    if (found) sort.value = found.value
  },
})
</script>

<template>
  <div class="sort-select">
    <label :for="id" class="sort-select__label visually-hidden">Sırala</label>
    <BaseSelect :id="id" v-model="proxy" :options="OPTIONS" />
  </div>
</template>

<style scoped>
.sort-select { display: flex; align-items: center; gap: var(--space-2); }
.sort-select__label { font-size: var(--fs-sm); font-weight: 700; white-space: nowrap; }
.sort-select :deep(.base-select) { min-width: 170px; height: 28px; border: none; font-size: 12px; padding-left: 4px; background-position: right 4px center; background-size: 12px; }
</style>
