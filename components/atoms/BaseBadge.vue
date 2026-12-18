<script setup lang="ts">
// ATOM: rozet — ürün kartındaki "%33", "Yeni", "İmzalı Kitap", "Tükendi" ve sepet sayacı.
import type { BadgeVariant } from '~/types'

withDefaults(defineProps<{ variant?: BadgeVariant }>(), { variant: 'neutral' })
</script>

<template>
  <span class="badge" :class="`badge--${variant}`"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.2;
  border-radius: var(--radius-sm);
  white-space: nowrap;
}
.badge--discount { background: var(--c-danger); color: #fff; }
.badge--new { background: var(--c-black); color: #fff; }
.badge--signed { background: #6a1b9a; color: #fff; }
.badge--shipping { background: var(--c-accent); color: #fff; }
.badge--special { background: #ff9800; color: #fff; }
.badge--soldout { background: #9e9e9e; color: #fff; }
.badge--neutral { background: var(--c-bg-soft); color: var(--c-text); }
.badge--count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--radius-pill);
  background: var(--c-accent);
  color: #fff;
  font-size: 10px;
}
</style>
