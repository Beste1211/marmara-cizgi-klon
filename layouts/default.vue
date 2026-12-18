<script setup lang="ts">
// Template katmanı: veri içermez, yalnızca yerleşim ve slot sağlar.
// Header/Footer organism'leri 3. adımda eklenecek.
</script>

<template>
  <div class="layout-default">
    <main class="layout-default__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout-default__main {
  min-height: 60vh;
}
</style>
