<script setup lang="ts">
// ATOM: bilgi / uyarı kutusu. Hukuki metinlerdeki "eğitim amaçlı örnek" notu, form başarı mesajı vb.
// İkon, BaseIcon'u import etmemek için (atom → atom bağımlılığı yok) CSS ile çizilir.
withDefaults(defineProps<{ variant?: 'info' | 'warning' | 'success' }>(), { variant: 'info' })
</script>

<template>
  <div class="notice" :class="`notice--${variant}`" :role="variant === 'success' ? 'status' : 'note'">
    <span class="notice__mark" aria-hidden="true">{{ variant === 'success' ? '✓' : variant === 'warning' ? '!' : 'i' }}</span>
    <div class="notice__body"><slot /></div>
  </div>
</template>

<style scoped>
.notice {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
  padding: var(--space-3) var(--space-4);
  border: 1px solid;
  border-radius: var(--radius-md);
  font-size: var(--fs-sm);
  line-height: 1.5;
}
.notice__mark {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  color: #fff;
  font-weight: 900;
  font-size: 13px;
}
.notice__body { min-width: 0; }
.notice__body :deep(p) { margin: 0; }
.notice--info { background: #eef4ff; border-color: #c9dafc; }
.notice--info .notice__mark { background: #3563c9; }
.notice--warning { background: #fff7e6; border-color: #f5d79a; }
.notice--warning .notice__mark { background: var(--c-warning); }
.notice--success { background: #ecf8f0; border-color: #b8e2c6; }
.notice--success .notice__mark { background: var(--c-success); }
</style>
