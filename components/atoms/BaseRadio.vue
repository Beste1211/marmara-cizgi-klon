<script setup lang="ts">
// ATOM: radyo düğmesi (kargo / ödeme yöntemi seçimi).
const model = defineModel<string>({ default: '' })

defineProps<{ value: string; name: string; disabled?: boolean }>()
</script>

<template>
  <label class="base-radio" :class="{ 'is-checked': model === value }">
    <input v-model="model" type="radio" class="base-radio__input" :name="name" :value="value" :disabled="disabled" />
    <span class="base-radio__dot" aria-hidden="true" />
    <span class="base-radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.base-radio {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--fs-sm);
}
.base-radio__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.base-radio__dot {
  width: 18px;
  height: 18px;
  border: 1.5px solid #bdbdbd;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.base-radio__dot::after {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--c-black);
  transform: scale(0);
  transition: transform 0.15s;
}
.base-radio__input:checked + .base-radio__dot { border-color: var(--c-black); }
.base-radio__input:checked + .base-radio__dot::after { transform: scale(1); }
.base-radio__input:focus-visible + .base-radio__dot { outline: 2px solid var(--c-accent); outline-offset: 2px; }
</style>
