<script setup lang="ts">
// MOLECULE: veri çekme hatası ekranı + "Tekrar Dene".
withDefaults(defineProps<{ message?: string; retryable?: boolean }>(), {
  message: 'Bir şeyler ters gitti.',
  retryable: true,
})
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state" role="alert">
    <BaseIcon name="alert" :size="36" />
    <p class="error-state__msg">{{ message }}</p>
    <BaseButton v-if="retryable" variant="outline" @click="emit('retry')">Tekrar Dene</BaseButton>
  </div>
</template>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-8) var(--space-4);
  text-align: center;
  color: var(--c-danger);
}
.error-state__msg { margin: 0; color: var(--c-text); }
</style>
