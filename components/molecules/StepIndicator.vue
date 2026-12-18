<script setup lang="ts">
// MOLECULE: ödeme adım göstergesi (Adres → Kargo → Ödeme).
const props = defineProps<{ steps: { key: string; label: string }[]; current: string }>()

const currentIndex = computed(() => props.steps.findIndex((s) => s.key === props.current))
</script>

<template>
  <ol class="steps" aria-label="Ödeme adımları">
    <li
      v-for="(step, i) in steps"
      :key="step.key"
      class="steps__item"
      :class="{ 'is-done': i < currentIndex, 'is-current': i === currentIndex }"
      :aria-current="i === currentIndex ? 'step' : undefined"
    >
      <span class="steps__dot">
        <BaseIcon v-if="i < currentIndex" name="check" :size="14" :stroke-width="3" />
        <template v-else>{{ i + 1 }}</template>
      </span>
      <span class="steps__label">{{ step.label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps { display: flex; gap: var(--space-2); margin: 0; padding: 0; list-style: none; }
.steps__item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--c-muted);
  font-size: var(--fs-sm);
  font-weight: 700;
}
.steps__item:not(:last-child)::after {
  content: '';
  flex: 1;
  height: 2px;
  background: var(--c-border);
}
.steps__item.is-done:not(:last-child)::after { background: var(--c-accent); }
.steps__dot {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 2px solid var(--c-border);
  font-size: var(--fs-xs);
}
.is-current { color: var(--c-text); }
.is-current .steps__dot { border-color: var(--c-black); background: var(--c-black); color: #fff; }
.is-done { color: var(--c-text); }
.is-done .steps__dot { border-color: var(--c-accent); background: var(--c-accent); color: #fff; }
@media (max-width: 767px) {
  .steps__label { display: none; }
  .is-current .steps__label { display: inline; }
}
</style>
