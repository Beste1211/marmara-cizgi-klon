<script setup lang="ts">
// MOLECULE: adres kartı. selectable ise ödeme adımında seçim kartı olarak çalışır.
import type { Address } from '~/types'

withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; editable?: boolean }>(), {
  selectable: false,
  selected: false,
  editable: true,
})
const emit = defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <article
    class="address-card"
    :class="{ 'is-selected': selected, 'is-selectable': selectable }"
    :tabindex="selectable ? 0 : undefined"
    :role="selectable ? 'radio' : undefined"
    :aria-checked="selectable ? selected : undefined"
    @click="selectable && emit('select')"
    @keydown.enter.space.prevent="selectable && emit('select')"
  >
    <header class="address-card__head">
      <BaseIcon name="map-pin" :size="18" />
      <strong>{{ address.title }}</strong>
      <BaseBadge v-if="address.isDefault" variant="neutral">Varsayılan</BaseBadge>
    </header>
    <p class="address-card__name">{{ address.firstName }} {{ address.lastName }} · {{ address.phone }}</p>
    <p class="address-card__line">
      {{ address.addressLine }}, {{ address.neighborhood }}<br />
      {{ address.district }} / {{ address.city }} {{ address.postalCode }}
    </p>
    <footer v-if="editable" class="address-card__actions">
      <BaseButton variant="ghost" size="sm" @click.stop="emit('edit')"><BaseIcon name="edit" :size="14" /> Düzenle</BaseButton>
      <BaseButton variant="ghost" size="sm" @click.stop="emit('remove')"><BaseIcon name="trash" :size="14" /> Sil</BaseButton>
    </footer>
  </article>
</template>

<style scoped>
.address-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-4);
  border: 1.5px solid var(--c-border);
  border-radius: var(--radius-md);
  background: #fff;
  font-size: var(--fs-sm);
}
.is-selectable { cursor: pointer; }
.is-selectable:hover { border-color: #999; }
.is-selected { border-color: var(--c-black); box-shadow: 0 0 0 1px var(--c-black); }
.address-card__head { display: flex; align-items: center; gap: var(--space-2); }
.address-card__name,
.address-card__line { margin: 0; color: var(--c-muted); line-height: 1.5; }
.address-card__actions { display: flex; gap: var(--space-1); margin-top: auto; }
</style>
