<script setup lang="ts">
// MOLECULE: yandan açılan çekmece kabuğu (mini sepet: sağ, mobil menü ve filtre: sol).
// variant="accent": hedef sitedeki mobil menü gibi turkuaz başlık şeridi
const props = withDefaults(
  defineProps<{ open: boolean; title: string; side?: 'left' | 'right'; variant?: 'default' | 'accent' }>(),
  { side: 'right', variant: 'default' },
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
    <Transition :name="`drawer-${side}`">
      <div v-if="open" class="drawer" :class="[`drawer--${side}`, `drawer--${variant}`]" @click.self="emit('close')">
        <aside ref="panel" class="drawer__panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" tabindex="-1">
          <header class="drawer__head">
            <h2 :id="titleId" class="drawer__title">{{ title }}</h2>
            <button type="button" class="drawer__close" aria-label="Kapat" @click="emit('close')">
              <BaseIcon name="close" />
            </button>
          </header>
          <div class="drawer__body"><slot /></div>
          <footer v-if="$slots.footer" class="drawer__footer"><slot name="footer" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
  display: flex;
  background: rgba(0, 0, 0, 0.45);
}
.drawer--right { justify-content: flex-end; }
.drawer__panel {
  width: min(420px, 92vw);
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  box-shadow: var(--shadow-lg);
}
.drawer__panel:focus { outline: none; }
.drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4);
  border-bottom: 1px solid var(--c-border);
}
.drawer__title { margin: 0; font-size: var(--fs-md); font-weight: 800; text-transform: uppercase; }
.drawer__close { border: none; background: none; cursor: pointer; padding: 4px; display: grid; color: inherit; }
.drawer--accent .drawer__head { background: var(--c-accent); color: #fff; border-bottom: none; padding: 14px var(--space-4); }
.drawer--accent .drawer__title { font-size: 13px; font-weight: 700; }
.drawer--accent .drawer__panel { width: min(375px, 85vw); }
.drawer--accent .drawer__body { padding: 0 10px; display: flex; flex-direction: column; }
.drawer__body { flex: 1; overflow-y: auto; padding: 0 var(--space-4); }
.drawer__footer { padding: var(--space-4); border-top: 1px solid var(--c-border); background: #fff; }

.drawer-right-enter-active,
.drawer-right-leave-active,
.drawer-left-enter-active,
.drawer-left-leave-active { transition: background 0.25s; }
.drawer-right-enter-active .drawer__panel,
.drawer-right-leave-active .drawer__panel,
.drawer-left-enter-active .drawer__panel,
.drawer-left-leave-active .drawer__panel { transition: transform 0.25s ease; }
.drawer-right-enter-from,
.drawer-right-leave-to,
.drawer-left-enter-from,
.drawer-left-leave-to { background: transparent; }
.drawer-right-enter-from .drawer__panel,
.drawer-right-leave-to .drawer__panel { transform: translateX(100%); }
.drawer-left-enter-from .drawer__panel,
.drawer-left-leave-to .drawer__panel { transform: translateX(-100%); }
</style>
