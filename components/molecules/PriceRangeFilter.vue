<script setup lang="ts">
// MOLECULE: fiyat aralığı filtresi (min – max + Uygula).
const props = defineProps<{ min?: number; max?: number }>()
const emit = defineEmits<{ apply: [range: { min?: number; max?: number }] }>()

const minText = ref(props.min?.toString() ?? '')
const maxText = ref(props.max?.toString() ?? '')
const error = ref('')

watch(
  () => [props.min, props.max],
  () => {
    minText.value = props.min?.toString() ?? ''
    maxText.value = props.max?.toString() ?? ''
  },
)

function parse(text: string): number | undefined {
  const n = Number(text.replace(',', '.'))
  return text.trim() === '' || !Number.isFinite(n) ? undefined : n
}

function apply(): void {
  const min = parse(minText.value)
  const max = parse(maxText.value)
  if (min !== undefined && max !== undefined && min > max) {
    error.value = 'En düşük fiyat, en yüksekten büyük olamaz.'
    return
  }
  error.value = ''
  emit('apply', { min, max })
}
</script>

<template>
  <section class="price-range">
    <h3 class="price-range__title">Fiyat</h3>
    <form class="price-range__row" @submit.prevent="apply">
      <BaseInput v-model="minText" inputmode="decimal" placeholder="En az" aria-label="En düşük fiyat" />
      <span aria-hidden="true">–</span>
      <BaseInput v-model="maxText" inputmode="decimal" placeholder="En çok" aria-label="En yüksek fiyat" />
      <BaseButton type="submit" variant="secondary" size="sm" icon-only aria-label="Fiyat filtresini uygula">
        <BaseIcon name="chevron-right" :size="16" />
      </BaseButton>
    </form>
    <p v-if="error" class="price-range__error" role="alert">{{ error }}</p>
  </section>
</template>

<style scoped>
.price-range { padding: var(--space-3) 0; border-bottom: 1px solid var(--c-border); }
.price-range__title { margin: 0 0 var(--space-2); font-size: var(--fs-sm); font-weight: 800; }
.price-range__row { display: flex; align-items: center; gap: 6px; }
.price-range__row :deep(.base-input) { height: 36px; }
.price-range__error { margin: 6px 0 0; font-size: var(--fs-xs); color: var(--c-danger); }
</style>
