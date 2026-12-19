<script setup lang="ts">
// ORGANISM: ürüne yorum yazma formu (yalnızca giriş yapmış üye görür) — Firestore reviews/{productId_uid}.
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ created: []; cancel: [] }>()

const auth = useAuthStore()
const toast = useToast()
const { create } = useReviews()

const form = reactive({ rating: 0, comment: '' })
const { errors, validate, validateField } = useFormValidation(form, {
  rating: [(v) => (typeof v === 'number' && v >= 1) || 'Yıldızlara tıklayarak puan verin.'],
  comment: [
    rules.required('Yorum zorunludur.'),
    rules.minLength(10, 'Yorumunuz en az 10 karakter olmalıdır.'),
    rules.maxLength(1000),
  ],
})
const saving = ref(false)
const serverError = ref('')

async function submit(): Promise<void> {
  serverError.value = ''
  if (!validate()) return
  saving.value = true
  try {
    await create(props.product, form)
    toast.success('Yorumunuz yayımlandı. Teşekkürler!')
    emit('created')
  } catch (e: unknown) {
    serverError.value = firebaseErrorMessage(e)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="review-form" novalidate @submit.prevent="submit">
    <h3 class="review-form__title">Yorumunuz</h3>
    <div>
      <BaseRating :value="form.rating" :size="28" interactive @update:value="(v) => { form.rating = v; validateField('rating') }" />
      <p v-if="errors.rating" class="review-form__error" role="alert">{{ errors.rating }}</p>
    </div>
    <FormField v-slot="{ id, invalid }" label="Yorum" :error="errors.comment" :hint="`${form.comment.length}/1000`" required>
      <BaseTextarea :id="id" v-model="form.comment" :rows="4" :invalid="invalid" @blur="validateField('comment')" />
    </FormField>
    <p v-if="auth.user?.firstName" class="review-form__note">
      Yorumunuz <strong>{{ publicName(auth.user) }}</strong> adıyla herkese açık yayımlanır.
    </p>
    <p v-if="serverError" class="review-form__error" role="alert">{{ serverError }}</p>
    <div class="review-form__actions">
      <BaseButton type="submit" :loading="saving">Yorumu Gönder</BaseButton>
      <BaseButton variant="ghost" @click="emit('cancel')">Vazgeç</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.review-form { display: flex; flex-direction: column; gap: var(--space-3); padding: var(--space-4); background: var(--c-bg-soft); border-radius: var(--radius-md); }
.review-form__title { margin: 0; font-size: var(--fs-md); font-weight: 800; }
.review-form__note { margin: 0; font-size: var(--fs-xs); color: var(--c-muted); }
.review-form__error { margin: 0; color: var(--c-danger); font-size: var(--fs-sm); }
.review-form__actions { display: flex; gap: var(--space-2); }
</style>
