<script setup lang="ts">
// MOLECULE: favori ürün kartı (kayıtlı ürün özetiyle çizilir).
import type { FavoriteItem } from '~/types'

defineProps<{ item: FavoriteItem; imageSrc: string }>()
const emit = defineEmits<{ view: []; remove: [] }>()
</script>

<template>
  <article class="fav">
    <BaseLink :to="`/urun/${item.slug}`" class="fav__image"><BaseImage :src="imageSrc" :alt="item.title" /></BaseLink>
    <BaseLink :to="`/urun/${item.slug}`" class="fav__title">{{ item.title }}</BaseLink>
    <p class="fav__price">
      <BasePrice v-if="item.oldPrice" :amount="item.oldPrice" variant="old" />
      <BasePrice :amount="item.price" />
    </p>
    <BaseButton size="sm" block @click="emit('view')">İncele ve Sepete Ekle</BaseButton>
    <BaseButton size="sm" block variant="ghost" :aria-label="`${item.title} ürününü favorilerden çıkar`" @click="emit('remove')">
      <BaseIcon name="trash" :size="14" /> Çıkar
    </BaseButton>
  </article>
</template>

<style scoped>
.fav { display: flex; flex-direction: column; gap: var(--space-2); min-width: 0; }
.fav__image { display: block; }
.fav__title { flex: 1; font-weight: 700; font-size: var(--fs-sm); }
.fav__price { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; }
</style>
