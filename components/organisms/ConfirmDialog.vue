<script setup lang="ts">
// ORGANISM: geri alınamayan işlemler için onay penceresi.
withDefaults(defineProps<{ open: boolean; title: string; confirmLabel?: string; loading?: boolean }>(), {
  confirmLabel: 'Sil',
  loading: false,
})
const emit = defineEmits<{ close: []; confirm: [] }>()
</script>

<template>
  <ModalDialog :open="open" :title="title" size="sm" @close="emit('close')">
    <div class="confirm__text"><slot /></div>
    <div class="confirm__actions">
      <BaseButton variant="outline" @click="emit('close')">Vazgeç</BaseButton>
      <BaseButton variant="danger" :loading="loading" @click="emit('confirm')">{{ confirmLabel }}</BaseButton>
    </div>
  </ModalDialog>
</template>

<style scoped>
.confirm__text { margin-bottom: var(--space-6); }
.confirm__actions { display: flex; justify-content: flex-end; gap: var(--space-2); }
</style>
