<script setup lang="ts">
// MOLECULE: tek ürün yorumu. showProduct ise (Yorumlarım sayfası) ürün adını da gösterir.
import type { Review } from '~/types'
import { formatDate } from '~/utils/format'

withDefaults(defineProps<{ review: Review; showProduct?: boolean; deletable?: boolean }>(), {
  showProduct: false,
  deletable: false,
})
const emit = defineEmits<{ delete: [] }>()
</script>

<template>
  <article class="review">
    <header class="review__head">
      <BaseRating :value="review.rating" :size="14" />
      <strong class="review__name">{{ review.userName }}</strong>
      <time class="review__date" :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
    </header>
    <p v-if="showProduct" class="review__product">{{ review.productTitle }}</p>
    <p class="review__text">{{ review.comment }}</p>
    <BaseButton v-if="deletable" variant="ghost" size="sm" @click="emit('delete')">
      <BaseIcon name="trash" :size="14" /> Sil
    </BaseButton>
  </article>
</template>

<style scoped>
.review { padding: var(--space-4) 0; border-bottom: 1px solid var(--c-border); }
.review__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); font-size: var(--fs-sm); }
.review__date { color: var(--c-muted); font-size: var(--fs-xs); margin-left: auto; }
.review__product { margin: var(--space-2) 0 0; font-weight: 700; font-size: var(--fs-sm); }
.review__text { margin: var(--space-2) 0; font-size: var(--fs-sm); line-height: 1.6; }
</style>
