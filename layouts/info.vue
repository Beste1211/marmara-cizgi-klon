<script setup lang="ts">
// TEMPLATE (layout): statik bilgilendirme sayfaları — solda sayfa menüsü, sağda metin.
</script>

<template>
  <div class="layout">
    <AnnouncementBar />
    <SiteHeader />
    <main id="main" class="container info-layout">
      <InfoSidebar class="info-layout__nav" />
      <article class="info-layout__content"><slot /></article>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.info-layout { flex: 1; display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: var(--space-8); padding-top: var(--space-8); align-items: start; }
.info-layout__content { min-width: 0; line-height: 1.7; }
.info-layout__content :deep(h1) { margin-top: 0; font-size: var(--fs-xl); font-weight: 900; }
.info-layout__content :deep(h2) { font-size: var(--fs-lg); margin-top: var(--space-6); }
@media (max-width: 1023px) {
  /* minmax(0, …): yatay kayan menü şeridi sütunu genişletip sayfayı taşırmasın */
  .info-layout { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); padding-top: var(--space-4); }
}
</style>
