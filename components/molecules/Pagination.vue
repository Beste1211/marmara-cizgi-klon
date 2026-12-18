<script setup lang="ts">
// MOLECULE: sayfalama. Çok sayfada "1 … 4 5 6 … 12" biçiminde kısaltır.
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()

type PageSlot = number | 'gap'

const pages = computed<PageSlot[]>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const out: PageSlot[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)
  if (start > 2) out.push('gap')
  for (let p = start; p <= end; p++) out.push(p)
  if (end < totalPages - 1) out.push('gap')
  out.push(totalPages)
  return out
})

function go(p: number): void {
  if (p >= 1 && p <= props.totalPages && p !== props.page) emit('change', p)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <button type="button" class="pagination__btn" :disabled="page === 1" aria-label="Önceki sayfa" @click="go(page - 1)">
      <BaseIcon name="chevron-left" :size="16" />
    </button>
    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === 'gap'" class="pagination__gap">…</span>
      <button
        v-else
        type="button"
        class="pagination__btn"
        :class="{ 'is-current': p === page }"
        :aria-current="p === page ? 'page' : undefined"
        @click="go(p)"
      >
        {{ p }}
      </button>
    </template>
    <button type="button" class="pagination__btn" :disabled="page === totalPages" aria-label="Sonraki sayfa" @click="go(page + 1)">
      <BaseIcon name="chevron-right" :size="16" />
    </button>
  </nav>
</template>

<style scoped>
.pagination { display: flex; justify-content: center; align-items: center; gap: 6px; margin: var(--space-8) 0; }
.pagination__btn {
  min-width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  background: #fff;
  font: inherit;
  font-weight: 700;
  font-size: var(--fs-sm);
  cursor: pointer;
}
.pagination__btn:hover:not(:disabled) { border-color: var(--c-black); }
.pagination__btn:disabled { opacity: 0.4; cursor: not-allowed; }
.pagination__btn.is-current { background: var(--c-black); color: #fff; border-color: var(--c-black); }
.pagination__gap { padding: 0 4px; color: var(--c-muted); }
</style>
