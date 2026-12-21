<script setup lang="ts">
// ORGANISM: ana sayfa slider'ı. Otomatik geçiş yalnızca istemcide (onMounted) başlar,
// böylece SSR çıktısı ile hidrasyon uyumlu kalır. Fare üzerindeyken durur.
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const imageUrl = useImageUrl()

const index = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function go(i: number): void {
  const n = props.banners.length
  if (n > 0) index.value = (i + n) % n
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduce) timer = setInterval(() => !paused.value && go(index.value + 1), 5000)
})
onBeforeUnmount(() => timer && clearInterval(timer))
</script>

<template>
  <section
    class="hero"
    aria-roledescription="carousel"
    aria-label="Öne çıkanlar"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="hero__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <NuxtLink
        v-for="(b, i) in banners"
        :key="b.id"
        :to="b.link"
        class="hero__slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} / ${banners.length}: ${b.title}`"
        :tabindex="i === index ? 0 : -1"
      >
        <picture>
          <source media="(max-width: 575px)" :srcset="imageUrl(b.mobileImage)" />
          <img :src="imageUrl(b.image)" :alt="b.title" class="hero__img" :loading="i === 0 ? 'eager' : 'lazy'" />
        </picture>
      </NuxtLink>
    </div>

    <template v-if="banners.length > 1">
      <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Önceki slayt" @click="go(index - 1)">
        <BaseIcon name="chevron-left" />
      </button>
      <button type="button" class="hero__arrow hero__arrow--next" aria-label="Sonraki slayt" @click="go(index + 1)">
        <BaseIcon name="chevron-right" />
      </button>
      <div class="hero__dots">
        <button
          v-for="(b, i) in banners"
          :key="b.id"
          type="button"
          class="hero__dot"
          :class="{ 'is-active': i === index }"
          :aria-label="`${i + 1}. slayta git`"
          :aria-current="i === index"
          @click="go(i)"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; background: var(--c-bg-soft); }
.hero__track { display: flex; transition: transform 0.5s ease; }
.hero__slide { flex: 0 0 100%; display: block; overflow: hidden; }
/* Hedefteki oranlar: masaüstü/tablet yaklaşık 1920×817, telefonda dikey (≈ 375×530) */
.hero__img { width: 100%; aspect-ratio: 1920 / 817; object-fit: cover; transition: transform 0.5s; }
/* Hedef: fareyle üzerine gelince banner 0,5 sn'de %5 büyür */
@media (hover: hover) {
  .hero__slide:hover .hero__img { transform: scale(1.05); }
}
.hero__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: none;
  background: #fff;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.hero__arrow--prev { left: 20px; }
.hero__arrow--next { right: 20px; }
.hero__dots { position: absolute; bottom: 16px; left: 0; right: 0; display: flex; justify-content: center; gap: 8px; }
.hero__dot {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 2px solid #fff;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
}
.hero__dot.is-active { background: #fff; }
/* Hedefte tablet ve telefonda oklar yoktur; yalnızca noktalar kalır */
@media (max-width: 1023px) {
  .hero__arrow { display: none; }
}
@media (max-width: 575px) {
  .hero__img { aspect-ratio: 375 / 530; }
  .hero__arrow { width: 36px; height: 36px; }
  .hero__arrow--prev { left: 8px; }
  .hero__arrow--next { right: 8px; }
}
</style>
