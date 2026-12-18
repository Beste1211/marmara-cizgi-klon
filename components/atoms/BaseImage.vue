<script setup lang="ts">
// ATOM: oranı sabit, tembel yüklenen görsel; hata olursa gri yer tutucu gösterir.
withDefaults(
  defineProps<{ src: string; alt: string; ratio?: string; fit?: 'cover' | 'contain'; eager?: boolean }>(),
  { ratio: '2 / 3', fit: 'cover', eager: false },
)
const failed = ref(false)
</script>

<template>
  <span class="base-image" :style="{ aspectRatio: ratio }">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="base-image__img"
      :style="{ objectFit: fit }"
      @error="failed = true"
    />
    <span v-else class="base-image__fallback" role="img" :aria-label="alt">Görsel yok</span>
  </span>
</template>

<style scoped>
.base-image {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  background: var(--c-bg-soft);
}
.base-image__img { width: 100%; height: 100%; }
.base-image__fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: var(--fs-xs);
  color: var(--c-muted);
}
</style>
