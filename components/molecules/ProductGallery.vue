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
.gallery { display: flex; flex-direction: column; gap: var(--space-3); }
.gallery__main { position: relative; border-radius: var(--radius-md); overflow: hidden; }
.gallery__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}
.gallery__nav--prev { left: 8px; }
.gallery__nav--next { right: 8px; }
.gallery__thumbs { display: flex; gap: var(--space-2); }
.gallery__thumb {
  width: 64px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  overflow: hidden;
  cursor: pointer;
  background: none;
}
.gallery__thumb.is-active { border-color: var(--c-black); }
</style>
