<script setup lang="ts">
// ATOM: fiyat metni. "old" çeşidi üstü çizili eski fiyattır.
import { formatPrice } from '~/utils/format'

const props = withDefaults(
  defineProps<{ amount: number; variant?: 'current' | 'old' | 'large' | 'total' }>(),
  { variant: 'current' },
)
const text = computed(() => formatPrice(props.amount))
</script>

<template>
  <del v-if="variant === 'old'" class="price price--old">{{ text }}</del>
  <span v-else class="price" :class="`price--${variant}`">{{ text }}</span>
</template>

<style scoped>
.price { font-weight: 800; white-space: nowrap; }
.price--current { font-size: var(--fs-md); color: var(--c-text); }
.price--old { font-size: var(--fs-sm); font-weight: 500; color: var(--c-muted); }
.price--large { font-size: var(--fs-xl); }
.price--total { font-size: var(--fs-lg); }
</style>
