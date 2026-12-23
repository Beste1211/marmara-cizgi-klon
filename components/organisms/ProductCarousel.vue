<script setup lang="ts">
// ORGANISM: başlıklı yatay ürün şeridi (ana sayfa "Yeni Ürünler", ürün detay "Benzer Ürünler").
// CSS scroll-snap ile kayar; oklar bir ekran genişliği kaydırır.
import type { Product } from '~/types'

// large: hedefte ana sayfanın ortadaki şeritleri büyük kartlıdır (1200px altında 3, 768px altında 2 ürün)
// tabletColumns: hedefte ana sayfa şeritleri tablette 3, sepet sayfasındaki öneri şeridi 2 ürün gösterir
const props = withDefaults(
  defineProps<{ title: string; products: Product[]; moreLink?: string; loading?: boolean; tabletColumns?: 2 | 3; large?: boolean }>(),
  { moreLink: undefined, loading: false, tabletColumns: 3, large: false },
)

const track = ref<HTMLElement | null>(null)
const headingId = useId()

function scroll(direction: 1 | -1): void {
  const el = track.value
  if (el) el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
}

// Tablet ve telefonda hedefteki gibi oklar yerine sayfa noktaları gösterilir
const pageCount = ref(0)
const activePage = ref(0)
function measure(): void {
  const el = track.value
  if (!el || !el.clientWidth) return
  pageCount.value = Math.ceil((el.scrollWidth - 2) / el.clientWidth)
  activePage.value = Math.min(pageCount.value - 1, Math.round(el.scrollLeft / el.clientWidth))
}
function goPage(i: number): void {
  const el = track.value
  if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
}
// Hedefteki gibi şerit 5 sn'de bir, bir ürün kadar kendiliğinden kayar; sona gelince başa döner.
// Fare üzerindeyken, klavye odağı içerideyken veya sekme gizliyken durur; "hareketi azalt" ayarında hiç çalışmaz.
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
let startDelay: ReturnType<typeof setTimeout> | undefined
function step(): void {
  const el = track.value
  if (!el || paused.value || document.hidden) return
  if (el.scrollWidth - el.clientWidth < 4) return
  const slide = el.querySelector<HTMLElement>('.carousel__slide')
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0
  const width = (slide?.offsetWidth ?? el.clientWidth) + gap
  if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' })
  else el.scrollBy({ left: width, behavior: 'smooth' })
}

onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  // Şeritler hep birlikte kaymasın diye her biri 0–2 sn arası farklı zamanda başlar
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    startDelay = setTimeout(() => { timer = setInterval(step, 5000) }, Math.random() * 2000)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  clearTimeout(startDelay)
  clearInterval(timer)
})
watch(() => props.products, () => nextTick(measure))
</script>

<template>
  <section
    class="carousel"
    :class="{ 'carousel--tablet-2': tabletColumns === 2, 'carousel--large': large }"
    :aria-labelledby="headingId"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <header class="carousel__head">
      <h2 :id="headingId" class="carousel__title">{{ title }}</h2>
      <BaseLink v-if="moreLink" :to="moreLink" variant="underline" class="carousel__more">Tümünü Gör</BaseLink>
    </header>
    <div class="carousel__viewport">
      <button type="button" class="carousel__arrow carousel__arrow--prev" aria-label="Önceki ürünler" @click="scroll(-1)">
        <BaseIcon name="chevron-left" />
      </button>
      <div ref="track" class="carousel__track" @scroll.passive="measure">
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
    <div v-if="pageCount > 1" class="carousel__dots">
      <button
        v-for="i in pageCount"
        :key="i"
        type="button"
        class="carousel__dot"
        :class="{ 'is-active': i - 1 === activePage }"
        :aria-label="`${i}. sayfa`"
        :aria-current="i - 1 === activePage ? 'true' : undefined"
        @click="goPage(i - 1)"
      />
    </div>
  </section>
</template>

<style scoped>
.carousel { margin: var(--space-8) 0; }
.carousel__head { position: relative; display: flex; justify-content: center; align-items: center; margin-bottom: var(--space-6); }
.carousel__title { margin: 0; font-size: 30px; font-weight: 700; text-align: center; }
.carousel__more { position: absolute; right: 0; font-size: var(--fs-sm); font-weight: 700; }
.carousel__viewport { position: relative; }
.carousel__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 3 * 20px) / 4);
  gap: 20px;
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
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border: 1px solid var(--c-border);
  background: #fff;
  cursor: pointer;
}
.carousel__arrow--prev { left: -40px; }
.carousel__arrow--next { right: -40px; }
@media (max-width: 1300px) {
  .carousel__arrow--prev { left: -6px; }
  .carousel__arrow--next { right: -6px; }
}

.carousel__dots { display: none; justify-content: center; gap: 6px; margin-top: var(--space-3); }
.carousel__dot { width: 7px; height: 7px; padding: 0; border: none; background: #d6d6d6; cursor: pointer; transition: width 0.2s; }
.carousel__dot.is-active { width: 22px; height: 3px; margin-top: 2px; background: var(--c-text); }

/* .98: %125 ekran ölçeğinde pencere genişliği küsuratlı olur (ör. 767,2px) */
@media (max-width: 1199.98px) {
  .carousel--large .carousel__track { grid-auto-columns: calc((100% - 2 * 20px) / 3); }
}
/* Hedef: tablette 3, telefonda 2 ürün; başlık her boyutta ortalı; oklar yerine noktalar */
@media (max-width: 1023.98px) {
  .carousel__track,
  .carousel--large .carousel__track { grid-auto-columns: calc((100% - 2 * 30px) / 3); gap: 30px; }
  .carousel__arrow { display: none; }
  .carousel__dots { display: flex; }
}
@media (max-width: 1023.98px) {
  .carousel__title { font-size: 21px; }
  .carousel--tablet-2 .carousel__track { grid-auto-columns: calc((100% - 30px) / 2); gap: 30px; }
}
@media (max-width: 767.98px) {
  .carousel__title { font-size: 18px; }
  .carousel__head { margin-bottom: var(--space-4); }
  .carousel--large .carousel__track { grid-auto-columns: calc((100% - 30px) / 2); }
}
@media (max-width: 575.98px) {
  .carousel__track,
  .carousel--large .carousel__track { grid-auto-columns: calc((100% - 10px) / 2); gap: 10px; }
}
</style>
