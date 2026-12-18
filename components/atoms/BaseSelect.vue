<script setup lang="ts">
// ATOM: açılır seçim kutusu (sıralama, il/ilçe, taksit).
import type { SelectOption } from '~/types'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{ options: SelectOption[]; placeholder?: string; invalid?: boolean }>(),
  { placeholder: undefined, invalid: false },
)
</script>

<template>
  <select v-model="model" class="base-select" :class="{ 'base-select--invalid': invalid }" :aria-invalid="invalid || undefined">
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
  </select>
</template>

<style scoped>
.base-select {
  width: 100%;
  height: 44px;
  padding: 0 36px 0 var(--space-3);
  font: inherit;
  font-size: var(--fs-sm);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  background: #fff
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E")
    right 12px center / 16px no-repeat;
  appearance: none;
  cursor: pointer;
}
.base-select:focus { outline: none; border-color: var(--c-black); }
.base-select--invalid { border-color: var(--c-danger); }
</style>
