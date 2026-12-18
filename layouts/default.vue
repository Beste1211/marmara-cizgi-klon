<script setup lang="ts">
// TEMPLATE (layout): duyuru şeridi + header + içerik + footer. Veri çekmez, yalnızca yerleşim.
</script>

<template>
  <div class="layout">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <AnnouncementBar />
    <SiteHeader />
    <main id="main" class="layout__main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__main { flex: 1; }
</style>
