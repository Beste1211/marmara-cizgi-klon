<script setup lang="ts">
// MOLECULE: arama kutusu + öneri listesi. Öneriler prop ile gelir; veri çekmez.
// Klavye: ↑/↓ öneri seçer, Enter arar/seçer, Esc listeyi kapatır.
import type { SearchSuggestion } from '~/types'

const query = defineModel<string>({ default: '' })

const props = withDefaults(
  defineProps<{ suggestions?: SearchSuggestion[]; placeholder?: string; loading?: boolean }>(),
  { suggestions: () => [], placeholder: 'Kitap adı, karakter ya da yazar', loading: false },
)
const emit = defineEmits<{ submit: [query: string]; select: [suggestion: SearchSuggestion] }>()

const focused = ref(false)
const highlighted = ref(-1)
const listId = useId()

const open = computed(() => focused.value && query.value.trim().length >= 2 && props.suggestions.length > 0)

const TYPE_LABEL: Record<SearchSuggestion['type'], string> = {
  product: 'Ürün',
  category: 'Kategori',
  brand: 'Marka',
}

watch(() => props.suggestions, () => (highlighted.value = -1))

function onKeydown(e: KeyboardEvent): void {
  if (e.key === 'ArrowDown' && open.value) {
    e.preventDefault()
    highlighted.value = (highlighted.value + 1) % props.suggestions.length
  } else if (e.key === 'ArrowUp' && open.value) {
    e.preventDefault()
    highlighted.value = highlighted.value <= 0 ? props.suggestions.length - 1 : highlighted.value - 1
  } else if (e.key === 'Escape') {
    focused.value = false
  }
}

function onSubmit(): void {
  const chosen = props.suggestions[highlighted.value]
  if (open.value && chosen) {
    choose(chosen)
    return
  }
  const q = query.value.trim()
  if (q.length >= 2) {
    focused.value = false
    emit('submit', q)
  }
}

function choose(s: SearchSuggestion): void {
  focused.value = false
  emit('select', s)
}

function onBlur(): void {
  // Öneriye tıklamanın yakalanabilmesi için kapanmayı biraz geciktir
  setTimeout(() => (focused.value = false), 150)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="onSubmit">
    <label :for="`${listId}-input`" class="visually-hidden">Ürün ara</label>
    <BaseInput
      :id="`${listId}-input`"
      v-model="query"
      rounded
      type="search"
      autocomplete="off"
      :placeholder="placeholder"
      role="combobox"
      :aria-expanded="open"
      :aria-controls="listId"
      aria-autocomplete="list"
      @focus="focused = true"
      @blur="onBlur"
      @keydown="onKeydown"
    />
    <button type="submit" class="search-bar__btn" aria-label="Ara">
      <BaseIcon name="search" :size="20" />
    </button>

    <ul v-show="open" :id="listId" class="search-bar__list" role="listbox">
      <li
        v-for="(s, i) in suggestions"
        :key="`${s.type}-${s.slug}`"
        role="option"
        :aria-selected="i === highlighted"
        class="search-bar__item"
        :class="{ 'is-active': i === highlighted }"
        @mousedown.prevent="choose(s)"
      >
        <BaseIcon :name="s.type === 'product' ? 'search' : 'chevron-right'" :size="16" />
        <span class="search-bar__label">{{ s.label }}</span>
        <small class="search-bar__type">{{ TYPE_LABEL[s.type] }}</small>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.search-bar { position: relative; width: 100%; }
.search-bar :deep(.base-input) { padding-right: 44px; height: 42px; }
.search-bar__btn {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  padding: 6px;
  cursor: pointer;
  color: var(--c-text);
  display: grid;
}
.search-bar__list {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: var(--z-header);
  margin: 0;
  padding: var(--space-2) 0;
  list-style: none;
  background: #fff;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  max-height: 360px;
  overflow-y: auto;
}
.search-bar__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 9px var(--space-4);
  font-size: var(--fs-sm);
  cursor: pointer;
}
.search-bar__item.is-active,
.search-bar__item:hover { background: var(--c-bg-soft); }
.search-bar__label { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.search-bar__type { color: var(--c-muted); font-size: 11px; }
</style>
