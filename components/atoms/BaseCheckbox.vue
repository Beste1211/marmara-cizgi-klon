<script setup lang="ts">
// ATOM: onay kutusu + etiket (slot).
const model = defineModel<boolean>({ default: false })

withDefaults(defineProps<{ invalid?: boolean; disabled?: boolean }>(), { invalid: false, disabled: false })
</script>

<template>
  <label class="base-checkbox" :class="{ 'is-invalid': invalid, 'is-disabled': disabled }">
    <input v-model="model" type="checkbox" class="base-checkbox__input" :disabled="disabled" />
    <span class="base-checkbox__box" aria-hidden="true" />
    <span class="base-checkbox__label"><slot /></span>
  </label>
</template>

<style scoped>
.base-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--fs-sm);
  line-height: 1.4;
}
.base-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.base-checkbox__box {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border: 1.5px solid #bdbdbd;
  border-radius: var(--radius-sm);
  background: #fff;
  transition: background 0.15s, border-color 0.15s;
}
.base-checkbox__input:checked + .base-checkbox__box {
  background: var(--c-black)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7'/%3E%3C/svg%3E")
    center / 14px no-repeat;
  border-color: var(--c-black);
}
.base-checkbox__input:focus-visible + .base-checkbox__box { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.is-invalid .base-checkbox__box { border-color: var(--c-danger); }
.is-disabled { opacity: 0.5; cursor: not-allowed; }
</style>
