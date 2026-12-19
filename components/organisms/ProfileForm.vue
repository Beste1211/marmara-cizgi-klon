<script setup lang="ts">
// ORGANISM: profil bilgileri formu (/hesabim/profil) — Firestore users/{uid}.
import type { User } from '~/types'

const props = defineProps<{ user: User }>()

const { updateProfile } = useAuth()
const toast = useToast()

const today = new Date().toISOString().slice(0, 10)
const form = reactive({
  firstName: props.user.firstName,
  lastName: props.user.lastName,
  phone: props.user.phone,
  birthDate: props.user.birthDate ?? '',
  newsletter: props.user.newsletter,
})
const { errors, validate, validateField } = useFormValidation(form, {
  firstName: [rules.required('Ad zorunludur.'), rules.minLength(2), rules.maxLength(50)],
  lastName: [rules.required('Soyad zorunludur.'), rules.minLength(2), rules.maxLength(50)],
  phone: [(v) => v === '' || rules.phone()(v)],
  birthDate: [(v) => v === '' || (typeof v === 'string' && v <= today && v >= '1900-01-01') || 'Geçerli bir doğum tarihi girin.'],
})
const saving = ref(false)
const serverError = ref('')

async function submit(): Promise<void> {
  serverError.value = ''
  if (!validate()) return
  saving.value = true
  try {
    await updateProfile({ ...form, birthDate: form.birthDate || null })
    toast.success('Profiliniz güncellendi.')
  } catch (e: unknown) {
    serverError.value = firebaseErrorMessage(e)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="profile" novalidate @submit.prevent="submit">
    <FormField v-slot="{ id }" class="profile__wide" label="E-posta" hint="E-posta adresi giriş bilginizdir, buradan değiştirilemez.">
      <BaseInput :id="id" :model-value="user.email" type="email" disabled />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Ad" :error="errors.firstName" required>
      <BaseInput :id="id" v-model="form.firstName" autocomplete="given-name" :invalid="invalid" @blur="validateField('firstName')" />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Soyad" :error="errors.lastName" required>
      <BaseInput :id="id" v-model="form.lastName" autocomplete="family-name" :invalid="invalid" @blur="validateField('lastName')" />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Telefon" :error="errors.phone" hint="İsteğe bağlı · 05XX XXX XX XX">
      <BaseInput :id="id" v-model="form.phone" type="tel" autocomplete="tel" :invalid="invalid" @blur="validateField('phone')" />
    </FormField>
    <FormField v-slot="{ id, invalid }" label="Doğum Tarihi" :error="errors.birthDate" hint="İsteğe bağlı">
      <BaseInput :id="id" v-model="form.birthDate" type="date" :max="today" autocomplete="bday" :invalid="invalid" @blur="validateField('birthDate')" />
    </FormField>
    <BaseCheckbox v-model="form.newsletter" class="profile__wide">Yeniliklerden e-posta ile haberdar olmak istiyorum.</BaseCheckbox>
    <p v-if="serverError" class="profile__error profile__wide" role="alert">{{ serverError }}</p>
    <BaseButton type="submit" size="lg" class="profile__submit" :loading="saving">Kaydet</BaseButton>
  </form>
</template>

<style scoped>
.profile { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); max-width: 720px; }
.profile__wide { grid-column: 1 / -1; }
.profile__submit { justify-self: start; min-width: 180px; }
.profile__error { margin: 0; color: var(--c-danger); font-size: var(--fs-sm); }
@media (max-width: 767px) {
  .profile { grid-template-columns: minmax(0, 1fr); }
  .profile__submit { justify-self: stretch; }
}
</style>
