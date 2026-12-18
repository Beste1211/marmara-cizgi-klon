<script setup lang="ts">
// ATOM: metin girişi. type, placeholder, autocomplete vb. öznitelikler doğrudan <input>'a geçer.
const model = defineModel<string>({ default: '' })

withDefaults(defineProps<{ invalid?: boolean; rounded?: boolean }>(), { invalid: false, rounded: false })
</script>

<template>
  <input
    v-model="model"
    class="base-input"
    :class="{ 'base-input--invalid': invalid, 'base-input--rounded': rounded }"
    :aria-invalid="invalid || undefined"
  />
</template>

<style scoped>
.base-input {
  width: 100%;
  height: 44px;
  padding: 0 var(--space-3);
  font: inherit;
  font-size: var(--fs-sm);
  color: var(--c-text);
  background: #fff;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.base-input::placeholder { color: #9a9a9a; }
.base-input:focus {
  outline: none;
  border-color: var(--c-black);
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
}
.base-input--invalid { border-color: var(--c-danger); }
.base-input--rounded {
  border-radius: var(--radius-pill);
  background: var(--c-bg-soft);
  border-color: transparent;
  padding: 0 var(--space-4);
}
.base-input:disabled { background: var(--c-bg-soft); cursor: not-allowed; }
</style>
