<script setup lang="ts">
// MOLECULE: kapak türü (varyant) seçimi. Stokta olmayan varyant seçilemez.
import type { ProductVariant } from '~/types'
import { formatPrice } from '~/utils/format'

const selectedId = defineModel<string | null>({ default: null })
defineProps<{ variants: ProductVariant[] }>()
</script>

<template>
  <fieldset class="variants">
    <legend class="variants__legend">Kapak Türü</legend>
    <div class="variants__list">
      <button
        v-for="v in variants"
        :key="v.id"
        type="button"
        class="variants__item"
        :class="{ 'is-selected': selectedId === v.id }"
        :disabled="v.stock === 0"
        :aria-pressed="selectedId === v.id"
        @click="selectedId = v.id"
      >
        <span class="variants__name">{{ v.name }}</span>
        <small v-if="v.stock === 0">Tükendi</small>
        <small v-else-if="v.priceDiff > 0">+{{ formatPrice(v.priceDiff) }}</small>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.variants { border: none; margin: 0; padding: 0; }
.variants__legend { font-size: var(--fs-sm); font-weight: 800; margin-bottom: var(--space-2); }
.variants__list { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.variants__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 8px 14px;
  border: 1.5px solid var(--c-border);
  border-radius: var(--radius-md);
  background: #fff;
  font: inherit;
  font-size: var(--fs-sm);
  cursor: pointer;
}
.variants__item small { color: var(--c-muted); font-size: 11px; }
.variants__item.is-selected { border-color: var(--c-black); box-shadow: 0 0 0 1px var(--c-black); }
.variants__item:disabled { opacity: 0.45; cursor: not-allowed; text-decoration: line-through; }
.variants__name { font-weight: 700; }
</style>
