<script setup lang="ts">
// ORGANISM: bildirim yığını (masaüstü sağ üst, mobilde alt orta).
const ui = useUiStore()
</script>

<template>
  <Teleport to="#teleports">
    <div class="toasts" aria-live="polite">
      <TransitionGroup name="toast">
        <ToastItem v-for="t in ui.toasts" :key="t.id" :toast="t" @close="ui.removeToast(t.id)" />
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toasts {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  pointer-events: none;
}
.toasts > * { pointer-events: auto; }
.toast-enter-active,
.toast-leave-active { transition: opacity 0.2s, transform 0.2s; }
.toast-enter-from,
.toast-leave-to { opacity: 0; transform: translateX(24px); }
@media (max-width: 767px) {
  .toasts { top: auto; bottom: 16px; left: 16px; right: 16px; align-items: stretch; }
}
</style>
