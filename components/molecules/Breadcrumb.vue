<script setup lang="ts">
// MOLECULE: sayfa yolu (Ana Sayfa > Çizgi Romanlar > Süper Kahraman).
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <ol class="breadcrumb__list">
      <li class="breadcrumb__item">
        <BaseLink to="/" class="breadcrumb__home"><BaseIcon name="home" :size="13" /> Anasayfa</BaseLink>
      </li>
      <li v-for="(item, i) in items" :key="i" class="breadcrumb__item">
        <BaseIcon name="chevron-right" :size="11" />
        <BaseLink v-if="item.to && i < items.length - 1" :to="item.to">{{ item.label }}</BaseLink>
        <span v-else aria-current="page" class="breadcrumb__current">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 18px 0 20px;
  list-style: none;
  font-size: 11px;
  font-weight: 300;
}
.breadcrumb__item { display: inline-flex; align-items: center; gap: 8px; color: var(--c-text); }
.breadcrumb__home { display: inline-flex; align-items: center; gap: 4px; }
.breadcrumb__current { color: var(--c-accent); }
</style>
