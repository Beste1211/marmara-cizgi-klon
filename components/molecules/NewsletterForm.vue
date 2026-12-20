<script setup lang="ts">
// MOLECULE: e-bülten kayıt formu. Yalnızca e-postayı doğrular ve "subscribe" yayar.
const emit = defineEmits<{ subscribe: [email: string] }>()

const email = ref('')
const error = ref('')
const id = useId()

function submit(): void {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
    error.value = 'Geçerli bir e-posta adresi girin.'
    return
  }
  error.value = ''
  emit('subscribe', email.value.trim())
  email.value = ''
}
</script>

<template>
  <form class="newsletter" novalidate @submit.prevent="submit">
    <label :for="id" class="visually-hidden">E-posta adresiniz</label>
    <div class="newsletter__row">
      <BaseInput :id="id" v-model="email" type="email" placeholder="E-posta adresiniz" :invalid="!!error" autocomplete="email" />
      <BaseButton type="submit" variant="secondary">KAYIT OL</BaseButton>
    </div>
    <p v-if="error" class="newsletter__error" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
/* Hedef sitedeki düzen: alt çizgili e-posta kutusu, altında tam genişlikte siyah düğme */
.newsletter { width: 100%; max-width: 300px; }
.newsletter__row { display: flex; flex-direction: column; gap: 12px; }
.newsletter__row :deep(.base-input) { height: 34px; border: none; border-bottom: 1px solid var(--c-border); border-radius: 0; text-align: center; font-size: 12px; background: transparent; }
.newsletter__row :deep(.btn) { height: 34px; border-radius: 0; font-size: 11px; }
.newsletter__error { margin: 6px 0 0; font-size: var(--fs-xs); color: var(--c-danger); }
</style>
