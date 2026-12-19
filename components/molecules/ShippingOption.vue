<script setup lang="ts">
// MOLECULE: kargo seçeneği satırı (radyo + süre + ücret).
import type { ShippingMethod } from '~/types'

const model = defineModel<string>({ default: '' })
defineProps<{ method: ShippingMethod; price: number }>()
</script>

<template>
  <div class="ship-option" :class="{ 'is-selected': model === method.id }">
    <BaseRadio v-model="model" name="kargo" :value="method.id">
      <span class="ship-option__body">
        <strong>{{ method.name }}</strong>
        <span class="ship-option__desc">{{ method.description }} · {{ method.estimatedDays }}</span>
      </span>
    </BaseRadio>
    <strong v-if="price === 0" class="ship-option__free">Ücretsiz</strong>
    <BasePrice v-else :amount="price" />
  </div>
</template>

<style scoped>
.ship-option { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); padding: var(--space-4); border: 1px solid var(--c-border); border-radius: var(--radius-md); background: #fff; }
.ship-option.is-selected { border-color: var(--c-black); box-shadow: 0 0 0 1px var(--c-black); }
.ship-option__body { display: flex; flex-direction: column; gap: 2px; }
.ship-option__desc { font-size: var(--fs-sm); color: var(--c-muted); }
.ship-option__free { color: var(--c-success); }
</style>
