<script setup lang="ts">
// MOLECULE: listeleme ızgara düzeni seçimi (3'lü / 4'lü) — hedef sitedeki görünüm seçicinin karşılığı.
// İkonlar CSS çubuklarıyla çizilir; yalnızca masaüstünde anlamlıdır (sayfa mobilde gizler).
const columns = defineModel<3 | 4>({ default: 4 })
const OPTIONS = [3, 4] as const
</script>

<template>
  <div class="grid-toggle" role="radiogroup" aria-label="Izgara görünümü">
    <button
      v-for="n in OPTIONS"
      :key="n"
      type="button"
      role="radio"
      class="grid-toggle__btn"
      :class="{ 'is-active': columns === n }"
      :aria-checked="columns === n"
      :aria-label="`${n}'lü görünüm`"
      :title="`${n}'lü`"
      @click="columns = n"
    >
      <span v-for="i in n" :key="i" class="grid-toggle__bar" />
    </button>
  </div>
</template>

<style scoped>
.grid-toggle { display: inline-flex; gap: 4px; }
.grid-toggle__btn {
  display: inline-flex;
  gap: 2px;
  align-items: stretch;
  height: 40px;
  padding: 11px 9px;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  background: #fff;
  cursor: pointer;
}
.grid-toggle__bar { width: 4px; background: var(--c-muted); border-radius: 1px; }
.grid-toggle__btn.is-active { border-color: var(--c-black); }
.grid-toggle__btn.is-active .grid-toggle__bar { background: var(--c-black); }
</style>
