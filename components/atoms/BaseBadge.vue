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
  padding: 4px 7px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  /* Hedef sitedeki ürün rozetleri: beyaz zemin, ince koyu çerçeve */
  background: #fff;
  color: var(--c-text);
  border: 1px solid var(--c-text);
}
.badge--soldout { color: var(--c-muted); border-color: var(--c-muted); }
.badge--neutral { background: var(--c-bg-soft); border-color: var(--c-bg-soft); }
.badge--count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border: none;
  border-radius: var(--radius-pill);
  background: var(--c-accent);
  color: #fff;
  font-size: 10px;
}
</style>
