<script setup lang="ts">
// MOLECULE: açılır-kapanır filtre grubu (çoklu seçim onay kutuları).
import type { FilterOption } from '~/types'

const selected = defineModel<string[]>({ default: () => [] })

const props = withDefaults(defineProps<{ title: string; options: FilterOption[]; initiallyOpen?: boolean }>(), {
  initiallyOpen: true,
})

const open = ref(props.initiallyOpen)
const id = useId()

function toggle(value: string, checked: boolean): void {
  selected.value = checked ? [...selected.value, value] : selected.value.filter((v) => v !== value)
}
</script>

<template>
  <section class="filter-group">
    <button
      type="button"
      class="filter-group__head"
      :aria-expanded="open"
      :aria-controls="id"
      @click="open = !open"
    >
      <span>{{ title }}</span>
      <BaseIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="16" />
    </button>
    <ul v-show="open" :id="id" class="filter-group__list">
      <li v-for="opt in options" :key="opt.value">
        <BaseCheckbox
          :model-value="selected.includes(opt.value)"
          @update:model-value="(v: boolean) => toggle(opt.value, v)"
        >
          {{ opt.label }}
          <span v-if="opt.count !== undefined" class="filter-group__count">({{ opt.count }})</span>
        </BaseCheckbox>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.filter-group { border-bottom: 1px solid var(--c-border); padding: var(--space-3) 0; }
.filter-group__head {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: none;
  background: none;
  padding: var(--space-1) 0;
  font: inherit;
  font-weight: 800;
  font-size: var(--fs-sm);
  text-transform: uppercase;
  cursor: pointer;
}
.filter-group__list {
  list-style: none;
  margin: var(--space-2) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  max-height: 260px;
  overflow-y: auto;
}
.filter-group__count { color: var(--c-muted); font-size: var(--fs-xs); }
</style>
