<script setup lang="ts">
// ORGANISM: ürün ızgarası. Yüklenirken iskelet kartlar gösterir.
// Kolon sayısı: mobil 2, tablet 3, masaüstü 4.
import type { Product } from '~/types'

withDefaults(defineProps<{ products: Product[]; loading?: boolean; skeletonCount?: number }>(), {
  loading: false,
  skeletonCount: 8,
})
</script>

<template>
  <div class="grid" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="i in skeletonCount" :key="`s${i}`" class="grid__skeleton">
        <BaseSkeleton ratio="2 / 3" />
        <BaseSkeleton height="14px" width="90%" />
        <BaseSkeleton height="14px" width="60%" />
        <BaseSkeleton height="32px" radius="var(--radius-md)" />
      </div>
    </template>
    <ProductCard v-for="p in products" v-else :key="p.id" :product="p" />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-6) var(--space-4);
}
.grid__skeleton { display: flex; flex-direction: column; gap: var(--space-2); }
@media (max-width: 1023px) {
  .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 767px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4) var(--space-3); }
}
</style>
