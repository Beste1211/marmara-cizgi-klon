<script setup lang="ts">
// MOLECULE: ürün görsel galerisi (büyük görsel + küçük resimler, ok tuşlarıyla gezinme).
const props = defineProps<{ images: string[]; alt: string }>()

const active = ref(0)
const current = computed(() => props.images[active.value] ?? '')

function go(delta: number): void {
  const n = props.images.length
  if (n > 0) active.value = (active.value + delta + n) % n
}
</script>

<template>
  <div class="gallery" @keydown.left="go(-1)" @keydown.right="go(1)">
    <div class="gallery__main">
      <BaseImage :src="current" :alt="`${alt} — görsel ${active + 1}`" eager />
      <template v-if="images.length > 1">
        <button type="button" class="gallery__nav gallery__nav--prev" aria-label="Önceki görsel" @click="go(-1)">
          <BaseIcon name="chevron-left" />
        </button>
        <button type="button" class="gallery__nav gallery__nav--next" aria-label="Sonraki görsel" @click="go(1)">
          <BaseIcon name="chevron-right" />
        </button>
      </template>
    </div>
    <div v-if="images.length > 1" class="gallery__thumbs" role="tablist" aria-label="Ürün görselleri">
      <button
        v-for="(img, i) in images"
        :key="img"
        type="button"
        role="tab"
        class="gallery__thumb"
        :class="{ 'is-active': i === active }"
        :aria-selected="i === active"
        :aria-label="`Görsel ${i + 1}`"
        @click="active = i"
      >
        <BaseImage :src="img" :alt="''" />
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Hedef sitedeki düzen: küçük resimler solda dikey sütun, büyük görsel ortada */
.gallery { display: flex; flex-direction: row-reverse; gap: var(--space-6); align-items: flex-start; }
.gallery__main { position: relative; flex: 1; max-width: 340px; margin: 0 auto; }
.gallery__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}
.gallery__nav--prev { left: -12px; }
.gallery__nav--next { right: -12px; }
.gallery__thumbs { display: flex; flex-direction: column; gap: 10px; }
.gallery__thumb {
  width: 60px;
  padding: 0;
  border: 1px solid transparent;
  cursor: pointer;
  background: none;
  opacity: 0.6;
}
.gallery__thumb.is-active { border-color: var(--c-border); opacity: 1; }
@media (max-width: 767px) {
  .gallery { flex-direction: column; align-items: stretch; }
  .gallery__main { max-width: 280px; }
  .gallery__thumbs { flex-direction: row; justify-content: center; }
  .gallery__thumb { width: 52px; }
  .gallery__nav--prev { left: 0; }
  .gallery__nav--next { right: 0; }
}
</style>
