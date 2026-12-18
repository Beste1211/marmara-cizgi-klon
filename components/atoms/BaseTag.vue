<script setup lang="ts">
// ATOM: seçili filtre çipi; removable ise "×" ile kaldırılabilir.
withDefaults(defineProps<{ removable?: boolean }>(), { removable: false })
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag">
    <slot />
    <button v-if="removable" type="button" class="tag__remove" aria-label="Kaldır" @click="emit('remove')">×</button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  font-size: var(--fs-xs);
  font-weight: 600;
  background: var(--c-bg-soft);
  border-radius: var(--radius-pill);
}
.tag__remove {
  border: none;
  background: none;
  padding: 0;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  color: var(--c-muted);
}
.tag__remove:hover { color: var(--c-danger); }
</style>
