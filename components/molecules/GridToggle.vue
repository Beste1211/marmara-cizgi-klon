<script setup lang="ts">
// MOLECULE: listeleme ızgara düzeni seçimi — hedef sitedeki "Görünüm : 3'lü / 4'lü" seçim kutusu.
// Yalnızca masaüstünde anlamlıdır (sayfa mobilde gizler).
import type { SelectOption } from '~/types'

const columns = defineModel<3 | 4>({ default: 4 })
const OPTIONS: SelectOption<string>[] = [
  { label: "3'lü", value: '3' },
  { label: "4'lü", value: '4' },
]
const id = useId()
const proxy = computed<string>({
  get: () => String(columns.value),
  set: (v) => (columns.value = v === '3' ? 3 : 4),
})
</script>

<template>
  <div class="grid-toggle">
    <label :for="id" class="grid-toggle__label">Görünüm :</label>
    <BaseSelect :id="id" v-model="proxy" :options="OPTIONS" class="grid-toggle__select" />
  </div>
</template>

<style scoped>
.grid-toggle { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; }
.grid-toggle__label { color: var(--c-muted); }
.grid-toggle :deep(.base-select) { width: 55px; height: 28px; padding: 0 18px 0 8px; font-size: 12px; border: 1px solid var(--c-text); border-radius: 0; background-position: right 4px center; background-size: 11px; }
</style>
