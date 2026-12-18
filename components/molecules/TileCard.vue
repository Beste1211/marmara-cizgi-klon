<script setup lang="ts">
// MOLECULE: görselli bağlantı kartı — kategoriler, markalar ve kampanyalar ızgarasında kullanılır.
// Görsel adresi hazır (tam URL) gelir; molecule composable çağırmaz.
withDefaults(
  defineProps<{ to: string; title: string; image?: string; subtitle?: string; ratio?: string; badge?: string }>(),
  { image: undefined, subtitle: undefined, ratio: '4 / 3', badge: undefined },
)
</script>

<template>
  <NuxtLink :to="to" class="tile">
    <span class="tile__media">
      <BaseImage v-if="image" :src="image" :alt="title" :ratio="ratio" />
      <BaseBadge v-if="badge" variant="discount" class="tile__badge">{{ badge }}</BaseBadge>
    </span>
    <span class="tile__body">
      <span class="tile__title">{{ title }}</span>
      <span v-if="subtitle" class="tile__subtitle">{{ subtitle }}</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.tile {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  background: #fff;
  transition: box-shadow 0.15s, transform 0.15s;
}
.tile:hover { box-shadow: 0 6px 18px rgb(0 0 0 / 0.08); transform: translateY(-2px); }
.tile:focus-visible { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.tile__media { position: relative; display: block; }
.tile__badge { position: absolute; top: var(--space-2); left: var(--space-2); }
.tile__body { display: flex; flex-direction: column; gap: 2px; padding: var(--space-3); }
.tile__title { font-weight: 800; }
.tile__subtitle { font-size: var(--fs-xs); color: var(--c-muted); }
</style>
