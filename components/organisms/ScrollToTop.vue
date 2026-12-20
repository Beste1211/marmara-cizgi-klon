<script setup lang="ts">
// ORGANISM: sağ altta "yukarı çık" düğmesi (hedefte 40×40 turkuaz kare, beyaz çerçeve).
// Sayfa biraz kaydırılınca görünür; window olayını dinlediği için organism katmanında.
const visible = ref(false)

function onScroll(): void {
  visible.value = window.scrollY > 300
}
function toTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition name="fade">
    <button v-if="visible" type="button" class="to-top" aria-label="Sayfanın başına dön" @click="toTop">
      <BaseIcon name="arrow-up" :size="18" />
    </button>
  </Transition>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: 29px;
  bottom: 29px;
  z-index: var(--z-header);
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid #fff;
  background: var(--c-accent);
  color: #fff;
  cursor: pointer;
}
.to-top:hover { background: var(--c-accent-dark); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
