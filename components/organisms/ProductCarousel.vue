<script setup lang="ts">
// ORGANISM: başlıklı yatay ürün şeridi (ana sayfa "Yeni Ürünler", ürün detay "Benzer Ürünler").
// CSS scroll-snap ile kayar; oklar bir ekran genişliği kaydırır.
import type { Product } from '~/types'

withDefaults(defineProps<{ title: string; products: Product[]; moreLink?: string; loading?: boolean }>(), {
  moreLink: undefined,
  loading: false,
})

const track = ref<HTMLElement | null>(null)
const headingId = useId()

function scroll(direction: 1 | -1): void {
  const el = track.value
  if (el) el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
}
</script>

<template>
  <section class="carousel" :aria-labelledby="headingId">
    <header class="carousel__head">
      <h2 :id="headingId" class="carousel__title">{{ title }}</h2>
      <BaseLink v-if="moreLink" :to="moreLink" variant="underline" class="carousel__more">Tümünü Gör</BaseLink>
    </header>
    <div class="carousel__viewport">
      <button type="button" class="carousel__arrow carousel__arrow--prev" aria-label="Önceki ürünler" @click="scroll(-1)">
        <BaseIcon name="chevron-left" />
      </button>
      <div ref="track" class="carousel__track">
        <template v-if="loading">
          <div v-for="i in 5" :key="i" class="carousel__slide"><BaseSkeleton ratio="2 / 3" /></div>
        </template>
        <div v-for="p in products" v-else :key="p.id" class="carousel__slide">
          <ProductCard :product="p" />
        </div>
      </div>
      <button type="button" class="carousel__arrow carousel__arrow--next" aria-label="Sonraki ürünler" @click="scroll(1)">
        <BaseIcon name="chevron-right" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.carousel { margin: var(--space-8) 0; }
.carousel__head { position: relative; display: flex; justify-content: center; align-items: center; margin-bottom: var(--space-6); }
.carousel__title { margin: 0; font-size: var(--fs-xl); font-weight: 900; text-align: center; }
.carousel__more { position: absolute; right: 0; font-size: var(--fs-sm); font-weight: 700; }
.carousel__viewport { position: relative; }
.carousel__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 4 * var(--space-4)) / 5);
  gap: var(--space-4);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-bottom: var(--space-2);
}
.carousel__track::-webkit-scrollbar { display: none; }
.carousel__slide { scroll-snap-align: start; }
.carousel__arrow {
  position: absolute;
  top: 35%;
  z-index: 2;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: none;
  background: #fff;
  box-shadow: var(--shadow-lg);
  cursor: pointer;
}
.carousel__arrow--prev { left: -20px; }
.carousel__arrow--next { right: -20px; }

@media (max-width: 1023px) {
  .carousel__track { grid-auto-columns: calc((100% - 2 * var(--space-4)) / 3); }
  .carousel__arrow--prev { left: 0; }
  .carousel__arrow--next { right: 0; }
}
@media (max-width: 767px) {
  .carousel__track { grid-auto-columns: 46%; gap: var(--space-3); }
  .carousel__title { font-size: var(--fs-lg); }
  .carousel__more { position: static; margin-left: auto; }
  .carousel__head { justify-content: space-between; }
  .carousel__arrow { display: none; }
}
</style>
