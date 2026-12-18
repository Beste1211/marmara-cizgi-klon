<script setup lang="ts">
// MOLECULE: indirim rozeti + eski fiyat + güncel fiyat (hedef sitedeki kart fiyat bloğu).
withDefaults(
  defineProps<{ price: number; oldPrice?: number | null; discountRate?: number; size?: 'sm' | 'lg'; showBadge?: boolean }>(),
  { oldPrice: null, discountRate: 0, size: 'sm', showBadge: false },
)
</script>

<template>
  <div class="product-price" :class="`product-price--${size}`">
    <BaseBadge v-if="showBadge && discountRate > 0" variant="discount">%{{ discountRate }}</BaseBadge>
    <div class="product-price__amounts">
      <BasePrice v-if="oldPrice" :amount="oldPrice" variant="old" />
      <BasePrice :amount="price" :variant="size === 'lg' ? 'large' : 'current'" />
    </div>
  </div>
</template>

<style scoped>
.product-price { display: flex; align-items: center; gap: var(--space-2); }
.product-price__amounts { display: flex; flex-direction: column; line-height: 1.25; }
.product-price--lg .product-price__amounts { flex-direction: row; align-items: baseline; gap: var(--space-3); }
.product-price--lg :deep(.badge) { font-size: 14px; padding: 6px 10px; }
</style>
