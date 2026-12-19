<script setup lang="ts">
// MOLECULE: sipariş durumu çizelgesi (Hazırlanıyor → Kargoda → Teslim Edildi ya da İptal).
import type { IconName, OrderStatus } from '~/types'

const props = defineProps<{ status: OrderStatus; trackingCode?: string | null }>()

const STEPS: { key: OrderStatus; icon: IconName }[] = [
  { key: 'hazirlaniyor', icon: 'package' },
  { key: 'kargoda', icon: 'truck' },
  { key: 'teslim-edildi', icon: 'home' },
]
const current = computed(() => STEPS.findIndex((s) => s.key === props.status))
</script>

<template>
  <BaseNotice v-if="status === 'iptal'" variant="warning"><p>Bu sipariş iptal edildi.</p></BaseNotice>
  <div v-else>
    <ol class="timeline" aria-label="Sipariş durumu">
      <li
        v-for="(s, i) in STEPS"
        :key="s.key"
        class="timeline__item"
        :class="{ 'is-done': i <= current }"
        :aria-current="i === current ? 'step' : undefined"
      >
        <span class="timeline__icon"><BaseIcon :name="s.icon" :size="20" /></span>
        {{ ORDER_STATUS[s.key].label }}
      </li>
    </ol>
    <p v-if="trackingCode" class="timeline__code">Kargo takip no: <strong>{{ trackingCode }}</strong></p>
  </div>
</template>

<style scoped>
.timeline { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0; padding: 0; list-style: none; }
.timeline__item { position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: var(--fs-sm); text-align: center; color: var(--c-muted); }
.timeline__item + .timeline__item::before { content: ''; position: absolute; top: 21px; right: 50%; width: 100%; height: 2px; background: var(--c-border); }
.timeline__item.is-done { color: var(--c-text); font-weight: 800; }
.timeline__item.is-done + .timeline__item.is-done::before { background: var(--c-accent); }
.timeline__icon { position: relative; z-index: 1; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--c-border); background: #fff; }
.is-done .timeline__icon { background: var(--c-accent); border-color: var(--c-accent); }
.timeline__code { margin: var(--space-4) 0 0; text-align: center; font-size: var(--fs-sm); }
</style>
