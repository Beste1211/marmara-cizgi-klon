<script setup lang="ts">
// MOLECULE: sayfa yolu (Ana Sayfa > Çizgi Romanlar > Süper Kahraman).
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <ol class="breadcrumb__list">
      <li class="breadcrumb__item">
        <BaseLink to="/" variant="muted">Ana Sayfa</BaseLink>
      </li>
      <li v-for="(item, i) in items" :key="i" class="breadcrumb__item">
        <BaseIcon name="chevron-right" :size="14" />
        <BaseLink v-if="item.to && i < items.length - 1" :to="item.to" variant="muted">{{ item.label }}</BaseLink>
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
  padding: var(--space-3) 0;
  list-style: none;
  font-size: var(--fs-xs);
}
.breadcrumb__item { display: inline-flex; align-items: center; gap: 6px; color: var(--c-muted); }
.breadcrumb__current { color: var(--c-text); font-weight: 600; }
</style>
