<script setup lang="ts">
// MOLECULE: özet satırı ("Ara Toplam ....... 1.100,00 TL").
withDefaults(
  defineProps<{ label: string; amount: number; variant?: 'default' | 'discount' | 'total'; freeLabel?: string }>(),
  { variant: 'default', freeLabel: undefined },
)
</script>

<template>
  <div class="price-row" :class="`price-row--${variant}`">
    <span class="price-row__label">{{ label }}</span>
    <span v-if="freeLabel && amount === 0" class="price-row__free">{{ freeLabel }}</span>
    <span v-else class="price-row__amount">
      <template v-if="variant === 'discount' && amount > 0">−</template>
      <BasePrice :amount="amount" :variant="variant === 'total' ? 'total' : 'current'" />
    </span>
  </div>
</template>

<style scoped>
.price-row { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-2); font-size: var(--fs-sm); padding: 4px 0; }
.price-row--discount .price-row__amount { color: var(--c-danger); }
.price-row--discount :deep(.price) { color: var(--c-danger); font-size: var(--fs-sm); }
.price-row--default :deep(.price) { font-size: var(--fs-sm); }
.price-row--total { font-weight: 800; font-size: var(--fs-md); border-top: 1px solid var(--c-border); margin-top: var(--space-2); padding-top: var(--space-3); }
.price-row__free { color: var(--c-success); font-weight: 800; }
</style>
