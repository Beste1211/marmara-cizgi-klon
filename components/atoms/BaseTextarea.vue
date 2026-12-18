<script setup lang="ts">
// ATOM: çok satırlı metin girişi (yorum, adres satırı, iletişim mesajı).
const model = defineModel<string>({ default: '' })

withDefaults(defineProps<{ invalid?: boolean; rows?: number }>(), { invalid: false, rows: 4 })
</script>

<template>
  <textarea
    v-model="model"
    :rows="rows"
    class="base-textarea"
    :class="{ 'base-textarea--invalid': invalid }"
    :aria-invalid="invalid || undefined"
  />
</template>

<style scoped>
.base-textarea {
  width: 100%;
  padding: var(--space-3);
  font: inherit;
  font-size: var(--fs-sm);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  resize: vertical;
}
.base-textarea:focus { outline: none; border-color: var(--c-black); }
.base-textarea--invalid { border-color: var(--c-danger); }
</style>
