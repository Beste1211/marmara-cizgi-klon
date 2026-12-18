<script setup lang="ts">
// ORGANISM: iletişim formu (/iletisim). Doğrulama useFormValidation ile yapılır.
// Gönderim SİMÜLE EDİLİR: veri hiçbir sunucuya gönderilmez, saklanmaz; başarı mesajı gösterilip form temizlenir.
import type { ContactForm, ContactSubject, SelectOption } from '~/types'

const toast = useToast()

const SUBJECTS: SelectOption<ContactSubject>[] = [
  { label: 'Siparişim hakkında', value: 'siparis' },
  { label: 'İade / değişim', value: 'iade' },
  { label: 'Ürün bilgisi', value: 'urun' },
  { label: 'Öneri / şikâyet', value: 'oneri' },
  { label: 'Diğer', value: 'diger' },
]

const empty = (): ContactForm => ({ name: '', email: '', phone: '', subject: '', orderNo: '', message: '', consent: false })
const form = reactive<ContactForm>(empty())

const needsOrderNo = computed(() => form.subject === 'siparis' || form.subject === 'iade')

const { errors, validate, validateField, reset } = useFormValidation(form, {
  name: [rules.required('Ad soyad zorunludur.'), rules.minLength(3, 'Ad soyad en az 3 karakter olmalıdır.')],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  // Telefon isteğe bağlı; yazıldıysa biçimi doğru olmalı
  phone: [(v) => (typeof v === 'string' && v.trim() === '') || rules.phone()(v)],
  subject: [rules.required('Lütfen bir konu seçin.')],
  // Sipariş/iade konularında sipariş numarası zorunlu (MC + 6 rakam, ör. MC123456)
  orderNo: [
    (v) => {
      const s = typeof v === 'string' ? v.trim().toUpperCase() : ''
      if (!needsOrderNo.value && s === '') return true
      return /^MC\d{6}$/.test(s) || 'Sipariş numarası MC ve 6 rakamdan oluşmalıdır (ör. MC123456).'
    },
  ],
  message: [rules.required('Mesaj zorunludur.'), rules.minLength(20, 'Mesajınız en az 20 karakter olmalıdır.'), rules.maxLength(1000)],
  consent: [rules.required('Devam etmek için aydınlatma metnini onaylamalısınız.')],
})

// Konu değişince sipariş no. kuralı değişir: hata mesajı varsa yeniden değerlendir
watch(needsOrderNo, () => {
  if (errors.value.orderNo) validateField('orderNo')
})

const sending = ref(false)
const doneEl = ref<HTMLElement | null>(null)
const sentTo = ref<string | null>(null)

async function submit(): Promise<void> {
  sentTo.value = null
  if (!validate()) {
    toast.error('Lütfen işaretli alanları düzeltin.')
    return
  }
  sending.value = true
  await new Promise((r) => setTimeout(r, 700)) // ağ gecikmesi simülasyonu
  sending.value = false
  sentTo.value = form.email
  Object.assign(form, empty())
  reset()
  // Başarı mesajı formun üstünde: düğmeye basan kullanıcı görsün diye oraya kaydır
  await nextTick()
  doneEl.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  toast.success('Mesajınız alındı (simülasyon).')
}
</script>

<template>
  <form class="contact-form" novalidate @submit.prevent="submit">
    <div v-if="sentTo" ref="doneEl"><BaseNotice variant="success">
      <p>
        Teşekkürler! Mesajınız alınmış gibi işlendi. <strong>Bu bir eğitim projesidir:</strong> mesaj hiçbir yere
        gönderilmedi ve kaydedilmedi; {{ sentTo }} adresine yanıt gelmeyecektir.
      </p>
    </BaseNotice></div>

    <div class="contact-form__grid">
      <FormField v-slot="{ id, invalid }" label="Ad Soyad" :error="errors.name" required>
        <BaseInput :id="id" v-model="form.name" autocomplete="name" :invalid="invalid" @blur="validateField('name')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email" required>
        <BaseInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" @blur="validateField('email')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Telefon" :error="errors.phone" hint="İsteğe bağlı · 05XX XXX XX XX">
        <BaseInput :id="id" v-model="form.phone" type="tel" autocomplete="tel" :invalid="invalid" @blur="validateField('phone')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Konu" :error="errors.subject" required>
        <BaseSelect :id="id" v-model="form.subject" :options="SUBJECTS" placeholder="Konu seçin" :invalid="invalid" @change="validateField('subject')" />
      </FormField>
    </div>

    <FormField
      v-if="needsOrderNo"
      v-slot="{ id, invalid }"
      label="Sipariş Numarası"
      :error="errors.orderNo"
      hint="Ör. MC123456"
      required
    >
      <BaseInput :id="id" v-model="form.orderNo" :invalid="invalid" @blur="validateField('orderNo')" />
    </FormField>

    <FormField v-slot="{ id, invalid }" label="Mesajınız" :error="errors.message" :hint="`${form.message.length}/1000`" required>
      <BaseTextarea :id="id" v-model="form.message" :rows="6" :invalid="invalid" @blur="validateField('message')" />
    </FormField>

    <div>
      <BaseCheckbox v-model="form.consent" :invalid="!!errors.consent" @update:model-value="validateField('consent')">
        <BaseLink to="/kvkk" variant="underline" target="_blank">Aydınlatma metnini</BaseLink> okudum, iletişim için bilgilerimin kullanılmasını kabul ediyorum.
      </BaseCheckbox>
      <p v-if="errors.consent" class="contact-form__error" role="alert">{{ errors.consent }}</p>
    </div>

    <BaseButton type="submit" size="lg" :loading="sending">Gönder</BaseButton>
  </form>
</template>

<style scoped>
.contact-form { display: flex; flex-direction: column; gap: var(--space-4); max-width: 720px; }
.contact-form__grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.contact-form__error { margin: 4px 0 0; color: var(--c-danger); font-size: var(--fs-xs); }
.contact-form > button { align-self: flex-start; min-width: 180px; }
@media (max-width: 767px) {
  .contact-form__grid { grid-template-columns: 1fr; }
  .contact-form > button { align-self: stretch; }
}
</style>
