<script setup lang="ts">
// MOLECULE: erişilebilir sekme grubu (WAI-ARIA tabs). Her sekmenin içeriği aynı adlı slot ile verilir:
//   <TabGroup v-model="tab" :tabs="[{ id: 'aciklama', label: 'Ürün Açıklaması' }]">
//     <template #aciklama>...</template>
//   </TabGroup>
// Paneller v-show ile gizlenir; içerik SSR çıktısında kalır (arama motorları açıklamayı görür).
// Klavye: ←/→ sekmeler arasında gezer, Home/End ilk/son sekme.
interface TabItem {
  id: string
  label: string
  count?: number
}

const props = defineProps<{ tabs: TabItem[] }>()
const active = defineModel<string>({ required: true })

const baseId = useId()
const tabRefs = ref<HTMLButtonElement[]>([])

function select(index: number): void {
  const tab = props.tabs[index]
  if (!tab) return
  active.value = tab.id
  tabRefs.value[index]?.focus()
}

function onKey(e: KeyboardEvent, index: number): void {
  const last = props.tabs.length - 1
  const map: Record<string, number> = {
    ArrowRight: index === last ? 0 : index + 1,
    ArrowLeft: index === 0 ? last : index - 1,
    Home: 0,
    End: last,
  }
  const next = map[e.key]
  if (next === undefined) return
  e.preventDefault()
  select(next)
}
</script>

<template>
  <div class="tabs">
    <div class="tabs__list" role="tablist">
      <button
        v-for="(t, i) in tabs"
        :id="`${baseId}-tab-${t.id}`"
        :key="t.id"
        ref="tabRefs"
        type="button"
        role="tab"
        class="tabs__tab"
        :class="{ 'is-active': active === t.id }"
        :aria-selected="active === t.id"
        :aria-controls="`${baseId}-panel-${t.id}`"
        :tabindex="active === t.id ? 0 : -1"
        @click="active = t.id"
        @keydown="onKey($event, i)"
      >
        {{ t.label }}<span v-if="t.count !== undefined" class="tabs__count">({{ t.count }})</span>
      </button>
    </div>
    <div
      v-for="t in tabs"
      v-show="active === t.id"
      :id="`${baseId}-panel-${t.id}`"
      :key="t.id"
      role="tabpanel"
      class="tabs__panel"
      :aria-labelledby="`${baseId}-tab-${t.id}`"
      tabindex="0"
    >
      <slot :name="t.id" />
    </div>
  </div>
</template>

<style scoped>
.tabs__list {
  display: flex;
  gap: var(--space-1);
  border-bottom: 1px solid var(--c-border);
  overflow-x: auto;
  scrollbar-width: none;
}
.tabs__tab {
  flex-shrink: 0;
  padding: var(--space-3) var(--space-4);
  border: none;
  border-bottom: 3px solid transparent;
  background: none;
  font: inherit;
  font-weight: 700;
  color: var(--c-muted);
  cursor: pointer;
  white-space: nowrap;
}
.tabs__tab:hover { color: var(--c-text); }
.tabs__tab.is-active { color: var(--c-text); border-bottom-color: var(--c-black); }
.tabs__tab:focus-visible { outline: 2px solid var(--c-accent); outline-offset: -2px; }
.tabs__count { margin-left: 4px; font-weight: 600; }
.tabs__panel { padding: var(--space-6) 0; }
.tabs__panel:focus-visible { outline: 2px solid var(--c-accent); outline-offset: 4px; }
@media (max-width: 767px) {
  .tabs__tab { padding: var(--space-3); font-size: var(--fs-sm); }
}
</style>
