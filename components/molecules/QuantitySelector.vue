<script setup lang="ts">
// MOLECULE: adet seçici (− sayı +). Sınırları prop ile alır.
const quantity = defineModel<number>({ default: 1 })

const props = withDefaults(defineProps<{ min?: number; max?: number; size?: 'sm' | 'md' }>(), {
  min: 1,
  max: 99,
  size: 'md',
})

function change(delta: number): void {
  quantity.value = Math.min(props.max, Math.max(props.min, quantity.value + delta))
}

function onInput(e: Event): void {
  const n = Number((e.target as HTMLInputElement).value)
  if (Number.isFinite(n)) quantity.value = Math.min(props.max, Math.max(props.min, Math.round(n)))
}
</script>

<template>
  <div class="qty" :class="`qty--${size}`" role="group" aria-label="Adet">
    <button type="button" class="qty__btn" :disabled="quantity <= min" aria-label="Azalt" @click="change(-1)">
      <BaseIcon name="minus" :size="16" />
    </button>
    <input
      class="qty__input"
      type="number"
      inputmode="numeric"
      :min="min"
      :max="max"
      :value="quantity"
      aria-label="Adet"
      @change="onInput"
    />
    <button type="button" class="qty__btn" :disabled="quantity >= max" aria-label="Artır" @click="change(1)">
      <BaseIcon name="plus" :size="16" />
    </button>
  </div>
</template>

<style scoped>
.qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #fff;
}
.qty__btn {
  display: grid;
  place-items: center;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--c-text);
}
.qty__btn:disabled { color: #c4c4c4; cursor: not-allowed; }
.qty__btn:hover:not(:disabled) { background: var(--c-bg-soft); }
.qty__input {
  width: 40px;
  border: none;
  text-align: center;
  font: inherit;
  font-weight: 700;
  -moz-appearance: textfield;
}
.qty__input::-webkit-inner-spin-button,
.qty__input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.qty--md .qty__btn { width: 40px; height: 44px; }
.qty--sm .qty__btn { width: 30px; height: 32px; }
.qty--sm .qty__input { width: 32px; font-size: var(--fs-sm); }
</style>
