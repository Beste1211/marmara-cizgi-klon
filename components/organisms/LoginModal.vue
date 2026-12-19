<script setup lang="ts">
// ORGANISM: giriş modalı (header'daki üye ikonu, yorum yazma gibi giriş gerektiren eylemler).
// Form, pencere her açıldığında sıfırdan kurulur; girilen bilgiler pencere kapanınca silinir.
const ui = useUiStore()
const route = useRoute()

const open = computed(() => ui.activeModal === 'login')

// Form içindeki bağlantılarla (üye ol, şifremi unuttum) sayfa değişirse pencere kapansın
watch(() => route.path, () => open.value && ui.closeModal())
</script>

<template>
  <ModalDialog :open="open" title="Giriş Yap" size="sm" @close="ui.closeModal()">
    <LoginForm @success="ui.closeModal()" />
  </ModalDialog>
</template>
