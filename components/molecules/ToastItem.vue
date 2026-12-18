<script setup lang="ts">
// MOLECULE: tek bildirim kutusu.
import type { IconName, Toast, ToastType } from '~/types'

defineProps<{ toast: Toast }>()
const emit = defineEmits<{ close: [] }>()

const ICON: Record<ToastType, IconName> = { success: 'check', error: 'alert', info: 'info', warning: 'alert' }
</script>

<template>
  <div class="toast" :class="`toast--${toast.type}`" :role="toast.type === 'error' ? 'alert' : 'status'">
    <BaseIcon :name="ICON[toast.type]" :size="20" />
    <p class="toast__msg">{{ toast.message }}</p>
    <button type="button" class="toast__close" aria-label="Bildirimi kapat" @click="emit('close')">
      <BaseIcon name="close" :size="16" />
    </button>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 280px;
  max-width: 380px;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  background: #fff;
  box-shadow: var(--shadow-lg);
  border-left: 4px solid;
}
.toast--success { border-color: var(--c-success); color: var(--c-success); }
.toast--error { border-color: var(--c-danger); color: var(--c-danger); }
.toast--info { border-color: var(--c-accent-dark); color: var(--c-accent-dark); }
.toast--warning { border-color: var(--c-warning); color: #b47800; }
.toast__msg { flex: 1; margin: 0; font-size: var(--fs-sm); color: var(--c-text); }
.toast__close { border: none; background: none; cursor: pointer; color: var(--c-muted); padding: 2px; display: grid; }
</style>
