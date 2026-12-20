<script setup lang="ts">
// MOLECULE: açılır-kapanır soru/cevap (SSS sayfası, mobil menü alt kategorileri).
const open = defineModel<boolean>('open', { default: false })
// icon="chevron": mobil menüdeki aşağı/yukarı ok; varsayılan artı/eksi (SSS)
withDefaults(defineProps<{ title: string; icon?: 'plus' | 'chevron' }>(), { icon: 'plus' })
const id = useId()
</script>

<template>
  <div class="accordion" :class="{ 'is-open': open }">
    <button type="button" class="accordion__head" :aria-expanded="open" :aria-controls="id" @click="open = !open">
      <span>{{ title }}</span>
      <BaseIcon v-if="icon === 'chevron'" name="chevron-down" :size="16" class="accordion__chevron" />
      <BaseIcon v-else :name="open ? 'minus' : 'plus'" :size="18" />
    </button>
    <div v-show="open" :id="id" class="accordion__body" role="region">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--c-border); }
.accordion__head {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) 0;
  border: none;
  background: none;
  font: inherit;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}
.accordion__chevron { transition: transform 0.2s; }
.accordion.is-open > .accordion__head .accordion__chevron { transform: rotate(180deg); }
.accordion__body { padding: 0 0 var(--space-4); color: var(--c-muted); line-height: 1.6; font-size: var(--fs-sm); }
</style>
