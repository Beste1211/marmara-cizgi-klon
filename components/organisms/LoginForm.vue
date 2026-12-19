<script setup lang="ts">
// ORGANISM: giriş formu. Hem giriş penceresinde (LoginModal) hem /giris sayfasında kullanılır.
import type { LoginCredentials } from '~/types'

const props = withDefaults(defineProps<{ redirect?: string }>(), { redirect: undefined })
const emit = defineEmits<{ success: [] }>()

const { login } = useAuth()
const toast = useToast()

const form = reactive<LoginCredentials>({ email: '', password: '' })
const { errors, validate, validateField } = useFormValidation(form, {
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  password: [rules.required('Şifre zorunludur.')],
})
const loading = ref(false)
const serverError = ref('')

const registerLink = computed(() =>
  props.redirect ? `/kayit?redirect=${encodeURIComponent(props.redirect)}` : '/kayit',
)

async function submit(): Promise<void> {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await login({ ...form })
    toast.success('Hoş geldiniz!')
    emit('success')
  } catch (e: unknown) {
    serverError.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="login" novalidate @submit.prevent="submit">
    <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email" required>
      <BaseInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" @blur="validateField('email')" />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Şifre" :error="errors.password" required>
      <BaseInput :id="id" v-model="form.password" type="password" autocomplete="current-password" :invalid="invalid" @blur="validateField('password')" />
    </FormField>
    <p v-if="serverError" class="login__error" role="alert">{{ serverError }}</p>
    <div class="login__row">
      <BaseLink to="/sifre-sifirlama" variant="underline">Şifremi Unuttum</BaseLink>
    </div>
    <BaseButton type="submit" block size="lg" :loading="loading">Giriş Yap</BaseButton>
    <BaseDivider>veya</BaseDivider>
    <BaseButton variant="outline" block @click="navigateTo(registerLink)">Üye Ol</BaseButton>
  </form>
</template>

<style scoped>
.login { display: flex; flex-direction: column; gap: var(--space-4); }
.login__row { display: flex; justify-content: flex-end; font-size: var(--fs-sm); }
.login__error { margin: 0; padding: var(--space-3); border-radius: var(--radius-md); background: #fdecea; color: var(--c-danger); font-size: var(--fs-sm); }
</style>
