<script setup lang="ts">
// TEMPLATE (layout): ödeme adımları — sade header + adım göstergesi. Hangi adımda olunduğu
// yalnızca URL'den (route) çıkarılır; layout veri çekmez.
import type { CheckoutStep } from '~/types'

const STEPS: { key: CheckoutStep; label: string }[] = [
  { key: 'adres', label: 'Adres' },
  { key: 'kargo', label: 'Kargo' },
  { key: 'odeme', label: 'Ödeme' },
]

const route = useRoute()
const current = computed(() => route.path.split('/')[2] ?? 'adres')
</script>

<template>
  <div class="checkout-layout">
    <header class="checkout-layout__head">
      <div class="container checkout-layout__bar">
        <NuxtLink to="/" aria-label="Ana sayfa"><BaseLogo size="sm" /></NuxtLink>
        <StepIndicator class="checkout-layout__steps" :steps="STEPS" :current="current" />
        <span class="checkout-layout__secure"><BaseIcon name="lock" :size="16" /> Güvenli Alışveriş</span>
      </div>
    </header>
    <main id="main" class="container checkout-layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.checkout-layout { min-height: 100vh; background: #fafafa; }
.checkout-layout__head { background: #fff; border-bottom: 1px solid var(--c-border); }
.checkout-layout__bar { display: flex; align-items: center; gap: var(--space-8); height: 76px; }
.checkout-layout__steps { flex: 1; max-width: 560px; margin: 0 auto; }
.checkout-layout__secure { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-sm); font-weight: 700; color: var(--c-success); }
.checkout-layout__main { padding-top: var(--space-6); padding-bottom: var(--space-8); }
@media (max-width: 767px) {
  .checkout-layout__bar { flex-wrap: wrap; height: auto; padding-top: var(--space-3); padding-bottom: var(--space-3); gap: var(--space-3); }
  .checkout-layout__secure { margin-left: auto; font-size: var(--fs-xs); }
  .checkout-layout__steps { order: 3; flex-basis: 100%; }
}
</style>
