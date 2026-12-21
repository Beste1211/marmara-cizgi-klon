<script setup lang="ts">
// ORGANISM: en üstte kayan siyah duyuru şeridi (hedef sitedeki "kargo ücretsiz" bandı).
withDefaults(defineProps<{ message?: string }>(), {
  message: '2000 TL ve üzeri alışverişlerde kargo ücretsiz!',
})
const REPEAT = 8
</script>

<template>
  <div class="announcement" role="note" :aria-label="message">
    <div class="announcement__track" aria-hidden="true">
      <span v-for="i in REPEAT * 2" :key="i" class="announcement__item">{{ message }}<span class="announcement__dot">•</span></span>
    </div>
  </div>
</template>

<style scoped>
.announcement {
  overflow: hidden;
  background: var(--c-black);
  color: #fff;
  /* Hedef: masaüstünde 50px yükseklik, 14px normal kalınlık; mobilde 40px, 12px */
  font-size: 14px;
  font-weight: 400;
  height: 50px;
  display: flex;
  align-items: center;
}
.announcement__track {
  display: flex;
  white-space: nowrap;
  /* Hedef: 3 duyuru 25 sn'de bir tur (≈35–40 px/sn). Bizde yarım tur 8 duyuru → 25 × 8 / 3 ≈ 66,7 sn */
  animation: marquee 66.7s linear infinite;
}
.announcement__item { display: inline-flex; align-items: center; }
.announcement__dot { margin: 0 24px; }
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@media (max-width: 767px) {
  .announcement { height: 40px; font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .announcement__track { animation: none; }
}
</style>
