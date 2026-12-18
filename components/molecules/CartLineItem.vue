<script setup lang="ts">
// MOLECULE: sepet satırı (görsel, ad, varyant, fiyat, sil). Adet kontrolü "quantity" slot'u ile
// dışarıdan verilir; böylece molecule başka bir molecule'ü (QuantitySelector) import etmez.
// (Bileşen adı "CartLineItem": CartItem tipiyle karışmaması için.)
import type { CartItem } from '~/types'

defineProps<{ item: CartItem; imageSrc: string; compact?: boolean }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="line" :class="{ 'line--compact': compact }">
    <BaseLink :to="`/urun/${item.slug}`" class="line__image">
      <BaseImage :src="imageSrc" :alt="item.title" />
    </BaseLink>
    <div class="line__body">
      <BaseLink :to="`/urun/${item.slug}`" class="line__title">{{ item.title }}</BaseLink>
      <span v-if="item.variantName" class="line__variant">{{ item.variantName }}</span>
      <span v-if="item.freeShipping" class="line__free">Kargo Sıfırlayan Ürün</span>
      <div class="line__bottom">
        <slot name="quantity" />
        <div class="line__price">
          <BasePrice v-if="item.oldPrice" :amount="item.oldPrice * item.quantity" variant="old" />
          <BasePrice :amount="item.unitPrice * item.quantity" />
        </div>
      </div>
    </div>
    <button type="button" class="line__remove" :aria-label="`${item.title} ürününü sepetten çıkar`" @click="emit('remove')">
      <BaseIcon name="trash" :size="18" />
    </button>
  </article>
</template>

<style scoped>
.line {
  position: relative;
  display: grid;
  grid-template-columns: 90px 1fr auto;
  gap: var(--space-3);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--c-border);
}
.line--compact { grid-template-columns: 64px 1fr auto; padding: var(--space-3) 0; }
.line__image { display: block; border-radius: var(--radius-sm); overflow: hidden; }
.line__body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.line__title { font-weight: 700; font-size: var(--fs-sm); line-height: 1.3; }
.line__variant { font-size: var(--fs-xs); color: var(--c-muted); }
.line__free { font-size: 11px; font-weight: 700; color: var(--c-accent-dark); }
.line__bottom {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}
.line__price { display: flex; flex-direction: column; align-items: flex-end; line-height: 1.2; }
.line__remove {
  align-self: start;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--c-muted);
  padding: 4px;
}
.line__remove:hover { color: var(--c-danger); }
</style>
