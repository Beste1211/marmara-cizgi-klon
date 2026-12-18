<script setup lang="ts">
// TEMPLATE (layout): giriş / kayıt / şifre sıfırlama için sade yerleşim — yalnızca logo ve ortalanmış kart.
</script>

<template>
  <div class="auth-layout">
    <header class="auth-layout__head">
      <NuxtLink to="/" aria-label="Ana sayfa"><BaseLogo /></NuxtLink>
      <BaseLink to="/" variant="muted" class="auth-layout__back">
        <BaseIcon name="chevron-left" :size="16" /> Alışverişe dön
      </BaseLink>
    </header>
    <main id="main" class="auth-layout__main">
      <div class="auth-layout__card"><slot /></div>
    </main>
    <footer class="auth-layout__foot">© 2026 Marmara Çizgi Dükkan klonu — eğitim amaçlı</footer>
  </div>
</template>

<style scoped>
.auth-layout { min-height: 100vh; display: flex; flex-direction: column; background: var(--c-bg-soft); }
.auth-layout__head { display: flex; justify-content: space-between; align-items: center; padding: var(--space-4) var(--space-6); background: #fff; border-bottom: 1px solid var(--c-border); }
.auth-layout__back { display: inline-flex; align-items: center; gap: 4px; font-size: var(--fs-sm); }
.auth-layout__main { flex: 1; display: flex; justify-content: center; align-items: flex-start; padding: var(--space-8) var(--space-4); }
.auth-layout__card { width: 100%; max-width: 460px; padding: var(--space-8); background: #fff; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
.auth-layout__foot { padding: var(--space-4); text-align: center; font-size: var(--fs-xs); color: var(--c-muted); }
@media (max-width: 767px) {
  .auth-layout__head { padding: var(--space-3) var(--space-4); }
  .auth-layout__card { padding: var(--space-6) var(--space-4); }
  .auth-layout__main { padding: var(--space-4) var(--space-3); }
}
</style>
