<script setup lang="ts">
// ATOM: içerik yüklenirken gösterilen gri, parlayan yer tutucu blok.
withDefaults(
  defineProps<{ width?: string; height?: string; radius?: string; ratio?: string }>(),
  { width: '100%', height: '16px', radius: 'var(--radius-sm)', ratio: undefined },
)
</script>

<template>
  <span
    class="skeleton"
    aria-hidden="true"
    :style="{ width, height: ratio ? 'auto' : height, borderRadius: radius, aspectRatio: ratio }"
  />
</template>

<style scoped>
.skeleton {
  display: block;
  background: linear-gradient(90deg, #eee 25%, #f6f6f6 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s ease-in-out infinite;
}
@keyframes shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}
</style>
