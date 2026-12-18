<script setup lang="ts">
// ATOM: yıldız puanı. interactive ise tıklanarak puan verilir (yorum formu).
const props = withDefaults(
  defineProps<{ value: number; max?: number; size?: number; interactive?: boolean }>(),
  { max: 5, size: 16, interactive: false },
)
const emit = defineEmits<{ 'update:value': [value: number] }>()

const hovered = ref(0)
const shown = computed(() => (props.interactive && hovered.value > 0 ? hovered.value : props.value))

/** Her yıldızın doluluk oranı (0–100) — yarım yıldızları da gösterir */
function fill(index: number): number {
  return Math.max(0, Math.min(1, shown.value - (index - 1))) * 100
}

const STAR = 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z'
const uid = useId()
</script>

<template>
  <span
    class="rating"
    :class="{ 'rating--interactive': interactive }"
    :role="interactive ? 'radiogroup' : 'img'"
    :aria-label="interactive ? 'Puan verin' : `${value.toFixed(1)} / ${max} puan`"
    @mouseleave="hovered = 0"
  >
    <component
      :is="interactive ? 'button' : 'span'"
      v-for="i in max"
      :key="i"
      class="rating__star"
      :type="interactive ? 'button' : undefined"
      :aria-label="interactive ? `${i} yıldız` : undefined"
      @mouseenter="interactive && (hovered = i)"
      @click="interactive && emit('update:value', i)"
    >
      <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient :id="`${uid}-${i}`">
            <stop :offset="`${fill(i)}%`" stop-color="#ffb400" />
            <stop :offset="`${fill(i)}%`" stop-color="#e0e0e0" />
          </linearGradient>
        </defs>
        <path :d="STAR" :fill="`url(#${uid}-${i})`" />
      </svg>
    </component>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; gap: 1px; }
.rating__star {
  display: inline-flex;
  padding: 0;
  border: none;
  background: none;
}
.rating--interactive .rating__star { cursor: pointer; }
</style>
