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
  font-size: 13px;
  font-weight: 600;
  height: 36px;
  display: flex;
  align-items: center;
}
.announcement__track {
  display: flex;
  white-space: nowrap;
  animation: marquee 40s linear infinite;
}
.announcement__item { display: inline-flex; align-items: center; }
.announcement__dot { margin: 0 24px; }
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .announcement__track { animation: none; }
}
</style>
