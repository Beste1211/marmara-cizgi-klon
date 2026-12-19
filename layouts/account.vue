<script setup lang="ts">
// TEMPLATE (layout): hesap alanı — header/footer + solda hesap menüsü, sağda alt sayfa.
</script>

<template>
  <div class="layout">
    <AnnouncementBar />
    <SiteHeader />
    <main id="main" class="container account-layout">
      <AccountSidebar class="account-layout__nav" />
      <section class="account-layout__content"><slot /></section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.account-layout { flex: 1; display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: var(--space-8); padding-top: var(--space-8); align-items: start; }
.account-layout__content { min-width: 0; }
@media (max-width: 1023px) {
  .account-layout { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); padding-top: var(--space-4); }
}
</style>
