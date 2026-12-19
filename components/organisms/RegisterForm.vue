<script setup lang="ts">
// ORGANISM: üye olma formu (/kayit).
const emit = defineEmits<{ success: [] }>()

const { register, isLoggedIn } = useAuth()
const toast = useToast()

const form = reactive({ firstName: '', lastName: '', email: '', password: '', passwordRepeat: '', acceptTerms: false, newsletter: false })
const { errors, validate, validateField } = useFormValidation(form, {
  firstName: [rules.required('Ad zorunludur.'), rules.minLength(2), rules.maxLength(50)],
  lastName: [rules.required('Soyad zorunludur.'), rules.minLength(2), rules.maxLength(50)],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  password: [rules.required('Şifre zorunludur.'), rules.password()],
  passwordRepeat: [rules.required('Şifreyi tekrar girin.'), rules.sameAs(() => form.password, 'Şifreler eşleşmiyor.')],
  acceptTerms: [rules.required('Üye olmak için koşulları kabul etmelisiniz.')],
})
const loading = ref(false)
const serverError = ref('')

async function submit(): Promise<void> {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    const { passwordRepeat: _repeat, ...payload } = form
    await register(payload)
    toast.success(`Hoş geldiniz, ${form.firstName.trim()}!`)
    emit('success')
  } catch (e: unknown) {
    // Hesap açıldı ama profil yazılamadıysa üye giriş yapmıştır: profil sayfasında tamamlasın
    if (isLoggedIn.value) {
      toast.warning(firebaseErrorMessage(e))
      emit('success')
    } else serverError.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="register" novalidate @submit.prevent="submit">
    <div class="register__names">
      <FormField v-slot="{ id, invalid }" label="Ad" :error="errors.firstName" required>
        <BaseInput :id="id" v-model="form.firstName" autocomplete="given-name" :invalid="invalid" @blur="validateField('firstName')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Soyad" :error="errors.lastName" required>
        <BaseInput :id="id" v-model="form.lastName" autocomplete="family-name" :invalid="invalid" @blur="validateField('lastName')" />
      </FormField>
    </div>
    <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email" required>
      <BaseInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" @blur="validateField('email')" />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Şifre" :error="errors.password" hint="En az 8 karakter, bir harf ve bir rakam" required>
      <BaseInput :id="id" v-model="form.password" type="password" autocomplete="new-password" :invalid="invalid" @blur="validateField('password')" />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Şifre (tekrar)" :error="errors.passwordRepeat" required>
      <BaseInput :id="id" v-model="form.passwordRepeat" type="password" autocomplete="new-password" :invalid="invalid" @blur="validateField('passwordRepeat')" />
    </FormField>
    <div>
      <BaseCheckbox v-model="form.acceptTerms" :invalid="!!errors.acceptTerms" @update:model-value="validateField('acceptTerms')">
        <BaseLink to="/kullanim-kosullari" variant="underline" target="_blank">Kullanım koşullarını</BaseLink> ve
        <BaseLink to="/kvkk" variant="underline" target="_blank">aydınlatma metnini</BaseLink> okudum, kabul ediyorum.
      </BaseCheckbox>
      <p v-if="errors.acceptTerms" class="register__error" role="alert">{{ errors.acceptTerms }}</p>
    </div>
    <BaseCheckbox v-model="form.newsletter">Yeniliklerden e-posta ile haberdar olmak istiyorum (isteğe bağlı).</BaseCheckbox>
    <p v-if="serverError" class="register__error" role="alert">{{ serverError }}</p>
    <BaseButton type="submit" block size="lg" :loading="loading">Üye Ol</BaseButton>
  </form>
</template>

<style scoped>
.register { display: flex; flex-direction: column; gap: var(--space-4); }
.register__names { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.register__error { margin: 4px 0 0; color: var(--c-danger); font-size: var(--fs-sm); }
@media (max-width: 479px) { .register__names { grid-template-columns: 1fr; } }
</style>
