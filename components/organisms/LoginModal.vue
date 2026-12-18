<script setup lang="ts">
// ORGANISM: giriş modalı (header'daki üye ikonu, favori/sepet gibi giriş gerektiren eylemler).
import type { LoginCredentials } from '~/types'

const ui = useUiStore()
const { login } = useAuth()
const toast = useToast()

const open = computed(() => ui.activeModal === 'login')
const form = reactive<LoginCredentials>({ email: '', password: '' })
const { errors, validate, validateField, reset } = useFormValidation(form, {
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  password: [rules.required('Şifre zorunludur.')],
})
const loading = ref(false)
const serverError = ref('')

watch(open, (v) => {
  if (!v) {
    form.email = ''
    form.password = ''
    serverError.value = ''
    reset()
  }
})

async function submit(): Promise<void> {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await login({ ...form })
    toast.success('Hoş geldiniz!')
    ui.closeModal()
  } catch (e: unknown) {
    serverError.value = e instanceof Error ? e.message : 'Giriş yapılamadı.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <ModalDialog :open="open" title="Giriş Yap" size="sm" @close="ui.closeModal()">
    <form class="login" novalidate @submit.prevent="submit">
      <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email" required>
        <BaseInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" @blur="validateField('email')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Şifre" :error="errors.password" required>
        <BaseInput :id="id" v-model="form.password" type="password" autocomplete="current-password" :invalid="invalid" @blur="validateField('password')" />
      </FormField>
      <p v-if="serverError" class="login__error" role="alert">{{ serverError }}</p>
      <div class="login__row">
        <BaseLink to="/sifre-sifirlama" variant="underline" @click="ui.closeModal()">Şifremi Unuttum</BaseLink>
      </div>
      <BaseButton type="submit" block size="lg" :loading="loading">Giriş Yap</BaseButton>
      <BaseDivider>veya</BaseDivider>
      <NuxtLink to="/kayit" @click="ui.closeModal()"><BaseButton variant="outline" block>Üye Ol</BaseButton></NuxtLink>
    </form>
  </ModalDialog>
</template>

<style scoped>
.login { display: flex; flex-direction: column; gap: var(--space-4); }
.login__row { display: flex; justify-content: flex-end; font-size: var(--fs-sm); }
.login__error { margin: 0; padding: var(--space-3); border-radius: var(--radius-md); background: #fdecea; color: var(--c-danger); font-size: var(--fs-sm); }
</style>
