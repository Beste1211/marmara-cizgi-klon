<script setup lang="ts">
// MOLECULE: ürün rozetleri (indirim, Yeni, İmzalı Kitap, Kargo Sıfırlayan, Dükkan Özel, Tükendi).
import type { BadgeVariant, ProductTag } from '~/types'

const props = withDefaults(
  // split: hedef sitedeki kart düzeni — indirim/tükendi solda, etiketler sağda
  defineProps<{ tags: ProductTag[]; discountRate?: number; soldOut?: boolean; vertical?: boolean; split?: boolean }>(),
  { discountRate: 0, soldOut: false, vertical: true, split: false },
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
  <div class="tag-list" :class="{ 'tag-list--vertical': vertical && !split, 'tag-list--split': split }">
    <div class="tag-list__group">
      <BaseBadge v-if="soldOut" variant="soldout">Tükendi</BaseBadge>
      <BaseBadge v-if="discountRate > 0" variant="discount">%{{ discountRate }}</BaseBadge>
      <template v-if="!split">
        <BaseBadge v-for="b in badges" :key="b.label" :variant="b.variant">{{ b.label }}</BaseBadge>
      </template>
    </div>
    <div v-if="split && badges.length" class="tag-list__group tag-list__group--end">
      <BaseBadge v-for="b in badges" :key="b.label" :variant="b.variant">{{ b.label }}</BaseBadge>
    </div>
  </div>
</template>

<style scoped>
.tag-list,
.tag-list__group { display: flex; flex-wrap: wrap; gap: 4px; align-items: flex-start; }
.tag-list--vertical,
.tag-list--vertical .tag-list__group { flex-direction: column; }
.tag-list--split { flex-wrap: nowrap; justify-content: space-between; }
.tag-list--split .tag-list__group { flex-direction: column; }
.tag-list__group--end { align-items: flex-end; }
</style>
