<script setup lang="ts">
// ATOM: yatay ayraç; slot verilirse ortasında metin gösterir ("veya").
</script>

<template>
  <div class="divider" role="separator">
    <span v-if="$slots.default" class="divider__text"><slot /></span>
  </div>
</template>

<style scoped>
.divider {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: var(--space-4) 0;
  color: var(--c-muted);
  font-size: var(--fs-xs);
}
.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--c-border);
}
</style>
