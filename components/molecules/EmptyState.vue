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
.empty-state__icon {
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--c-bg-soft);
}
.empty-state__title { margin: 0; font-size: var(--fs-lg); }
.empty-state__desc { margin: 0; color: var(--c-muted); max-width: 420px; }
.empty-state__actions { display: flex; gap: var(--space-2); flex-wrap: wrap; justify-content: center; }
</style>
