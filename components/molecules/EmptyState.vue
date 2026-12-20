<script setup lang="ts">
// MOLECULE: boş durum ekranı (sepet boş, sonuç yok, favori yok...). Eylem düğmeleri slot ile.
import type { IconName } from '~/types'

withDefaults(defineProps<{ title: string; description?: string; icon?: IconName }>(), {
  description: undefined,
  icon: 'info',
})
</script>

<template>
  <div class="empty-state">
    <span class="empty-state__icon"><BaseIcon :name="icon" :size="40" /></span>
    <h2 class="empty-state__title">{{ title }}</h2>
    <p v-if="description" class="empty-state__desc">{{ description }}</p>
    <div v-if="$slots.default" class="empty-state__actions"><slot /></div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-3);
  padding: var(--space-8) var(--space-4);
}
/* Hedef: çerçevesiz simge, 24px yarı kalın başlık, 14px açıklama */
.empty-state__icon { display: grid; place-items: center; color: var(--c-text); }
.empty-state__title { margin: 0; font-size: 24px; font-weight: 600; }
.empty-state__desc { margin: 0 0 var(--space-2); font-size: 14px; color: var(--c-text); max-width: 520px; }
.empty-state__actions { display: flex; gap: var(--space-2); flex-wrap: wrap; justify-content: center; }
</style>
