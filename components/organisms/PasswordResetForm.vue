<script setup lang="ts">
// ORGANISM: şifre sıfırlama bağlantısı isteme formu (/sifre-sifirlama). E-postayı Firebase gönderir.
const { resetPassword } = useAuth()

const form = reactive({ email: '' })
const { errors, validate, validateField } = useFormValidation(form, {
  email: [rules.required('E-posta zorunludur.'), rules.email()],
})
const loading = ref(false)
const serverError = ref('')
const sentTo = ref('')

async function submit(): Promise<void> {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await resetPassword(form.email)
    sentTo.value = form.email.trim()
  } catch (e: unknown) {
    serverError.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <BaseNotice v-if="sentTo" variant="success">
    <p>
      <strong>{{ sentTo }}</strong> adresiyle kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderildi.
      Gelen kutunuzda göremezseniz spam klasörüne bakın.
    </p>
  </BaseNotice>
  <form v-else class="reset" novalidate @submit.prevent="submit">
    <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email" required>
      <BaseInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" @blur="validateField('email')" />
    </FormField>
    <p v-if="serverError" class="reset__error" role="alert">{{ serverError }}</p>
    <BaseButton type="submit" block size="lg" :loading="loading">Sıfırlama Bağlantısı Gönder</BaseButton>
  </form>
</template>

<style scoped>
.reset { display: flex; flex-direction: column; gap: var(--space-4); }
.reset__error { margin: 0; color: var(--c-danger); font-size: var(--fs-sm); }
</style>
