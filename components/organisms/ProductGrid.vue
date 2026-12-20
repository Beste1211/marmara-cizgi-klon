<script setup lang="ts">
// ORGANISM: ürün ızgarası. Yüklenirken iskelet kartlar gösterir.
// Kolon sayısı: mobil 2, tablet 3, masaüstü `columns` (varsayılan 4; listelemede 3'lü seçilebilir).
import type { Product } from '~/types'

withDefaults(defineProps<{ products: Product[]; loading?: boolean; skeletonCount?: number; columns?: 3 | 4 }>(), {
  loading: false,
  skeletonCount: 8,
  columns: 4,
})
</script>

<template>
  <div class="grid" :class="{ 'grid--3': columns === 3 }" :aria-busy="loading">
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
.grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid__skeleton { display: flex; flex-direction: column; gap: var(--space-2); }
@media (max-width: 1023px) {
  .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
/* Hedef: 576 px'e kadar 3, telefonda 2 sütun */
@media (max-width: 575px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4) var(--space-3); }
}
</style>
