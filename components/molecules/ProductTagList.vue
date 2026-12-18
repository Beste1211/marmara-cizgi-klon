<script setup lang="ts">
// MOLECULE: ürün rozetleri (indirim, Yeni, İmzalı Kitap, Kargo Sıfırlayan, Dükkan Özel, Tükendi).
import type { BadgeVariant, ProductTag } from '~/types'

const props = withDefaults(
  defineProps<{ tags: ProductTag[]; discountRate?: number; soldOut?: boolean; vertical?: boolean }>(),
  { discountRate: 0, soldOut: false, vertical: true },
)

const TAG_INFO: Record<ProductTag, { label: string; variant: BadgeVariant }> = {
  yeni: { label: 'Yeni', variant: 'new' },
  imzali: { label: 'İmzalı Kitap', variant: 'signed' },
  'kargo-bedava': { label: 'Kargo Sıfırlayan Ürün', variant: 'shipping' },
  'dukkan-ozel': { label: 'Dükkan Özel', variant: 'special' },
  limitli: { label: 'Limitli', variant: 'neutral' },
}

const badges = computed(() => props.tags.map((t) => TAG_INFO[t]))
</script>

<template>
  <div class="tag-list" :class="{ 'tag-list--vertical': vertical }">
    <BaseBadge v-if="soldOut" variant="soldout">Tükendi</BaseBadge>
    <BaseBadge v-if="discountRate > 0" variant="discount">%{{ discountRate }}</BaseBadge>
    <BaseBadge v-for="b in badges" :key="b.label" :variant="b.variant">{{ b.label }}</BaseBadge>
  </div>
</template>

<style scoped>
.tag-list { display: flex; flex-wrap: wrap; gap: 4px; align-items: flex-start; }
.tag-list--vertical { flex-direction: column; }
</style>
