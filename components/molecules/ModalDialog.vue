<script setup lang="ts">
// MOLECULE: modal pencere kabuğu. Teleport ile body'ye taşınır; Esc ve arka plan tıklaması kapatır;
// açıkken sayfa kaydırması kilitlenir ve odak pencereye taşınır. İçerik slot ile gelir.
// variant="plain": hedef sitedeki sepet onayı gibi çizgisiz başlık, köşeli panel, küçük başlık yazısı
const props = withDefaults(
  defineProps<{ open: boolean; title: string; size?: 'sm' | 'md' | 'lg'; variant?: 'default' | 'plain' }>(),
  { size: 'md', variant: 'default' },
)
const emit = defineEmits<{ close: [] }>()

const panel = ref<HTMLElement | null>(null)
const titleId = useId()

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return
    document.body.classList.toggle('no-scroll', isOpen)
    if (isOpen) {
      window.addEventListener('keydown', onKey)
      await nextTick()
      panel.value?.focus()
    } else {
      window.removeEventListener('keydown', onKey)
    }
  },
)

onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('no-scroll')
})
</script>

<template>
  <Teleport to="#teleports">
    <Transition name="modal">
      <div v-if="open" class="modal" @click.self="emit('close')">
        <div
          ref="panel"
          class="modal__panel"
          :class="[`modal__panel--${size}`, `modal__panel--${variant}`]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
        >
          <header class="modal__head">
            <h2 :id="titleId" class="modal__title">{{ title }} <slot name="title-extra" /></h2>
            <button type="button" class="modal__close" aria-label="Kapat" @click="emit('close')">
              <BaseIcon name="close" />
            </button>
          </header>
          <div class="modal__body"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: grid;
  place-items: center;
  padding: var(--space-4);
  background: rgba(0, 0, 0, 0.5);
}
.modal__panel {
  width: 100%;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  background: #fff;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}
.modal__panel:focus { outline: none; }
.modal__panel--sm { max-width: 420px; }
.modal__panel--md { max-width: 640px; }
.modal__panel--lg { max-width: 960px; }
.modal__head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  background: #fff;
  border-bottom: 1px solid var(--c-border);
}
.modal__title { margin: 0; font-size: var(--fs-lg); }
.modal__close { border: none; background: none; cursor: pointer; padding: 4px; display: grid; }
.modal__body { padding: var(--space-6); }
.modal__panel--plain { max-width: 510px; border-radius: 0; }
.modal__panel--plain .modal__head { border-bottom: none; padding: 15px 15px 0; }
.modal__panel--plain .modal__title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; }
.modal__panel--plain .modal__body { padding: 15px; }

.modal-enter-active,
.modal-leave-active { transition: opacity 0.2s; }
.modal-enter-active .modal__panel,
.modal-leave-active .modal__panel { transition: transform 0.2s; }
.modal-enter-from,
.modal-leave-to { opacity: 0; }
.modal-enter-from .modal__panel,
.modal-leave-to .modal__panel { transform: translateY(16px); }

@media (max-width: 767px) {
  .modal { padding: 0; place-items: end center; }
  .modal:has(.modal__panel--plain) { padding: var(--space-4); place-items: center; }
  .modal__panel { border-radius: var(--radius-md) var(--radius-md) 0 0; max-height: 92vh; }
  .modal__body { padding: var(--space-4); }
  .modal__head { padding: var(--space-3) var(--space-4); }
}
</style>
