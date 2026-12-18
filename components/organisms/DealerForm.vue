<script setup lang="ts">
// ORGANISM: bayi başvuru formu (/bayi-basvuru). Doğrulama useFormValidation ile.
// Gönderim SİMÜLE EDİLİR: başvuru hiçbir yere iletilmez/saklanmaz; ekranda örnek başvuru numarası gösterilir.
import type { DealerApplicationForm, DealerType, SelectOption } from '~/types'

const toast = useToast()

const STORE_TYPES: SelectOption<DealerType>[] = [
  { label: 'Kitapçı', value: 'kitapci' },
  { label: 'Çizgi roman dükkânı', value: 'cizgi-roman-dukkani' },
  { label: 'Online mağaza', value: 'online' },
  { label: 'Diğer', value: 'diger' },
]
const CITY_OPTIONS: SelectOption[] = CITIES.map((c) => ({ label: c, value: c }))

const empty = (): DealerApplicationForm => ({
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  city: '',
  taxNo: '',
  storeType: '',
  website: '',
  message: '',
  consent: false,
})
const form = reactive<DealerApplicationForm>(empty())

const { errors, validate, validateField, reset } = useFormValidation(form, {
  companyName: [rules.required('Firma unvanı zorunludur.'), rules.minLength(2)],
  contactName: [rules.required('Yetkili adı zorunludur.'), rules.minLength(3)],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  phone: [rules.required('Telefon zorunludur.'), rules.phone()],
  city: [rules.required('İl seçin.')],
  // Vergi numarası 10, T.C. kimlik no (şahıs şirketi) 11 hane
  taxNo: [
    rules.required('Vergi numarası zorunludur.'),
    (v) => /^(\d{10}|\d{11})$/.test(typeof v === 'string' ? v.replace(/\s/g, '') : '') || 'Vergi numarası 10 (şahıs şirketinde 11) haneli olmalıdır.',
  ],
  storeType: [rules.required('İşletme türünü seçin.')],
  website: [
    (v) => {
      const s = typeof v === 'string' ? v.trim() : ''
      return s === '' || /^https?:\/\/[^\s.]+\.[^\s]{2,}$/.test(s) || 'Web adresi http:// veya https:// ile başlamalıdır.'
    },
  ],
  message: [rules.maxLength(500)],
  consent: [rules.required('Başvuru için onay vermelisiniz.')],
})

const sending = ref(false)
const doneEl = ref<HTMLElement | null>(null)
const applicationNo = ref<string | null>(null)

async function submit(): Promise<void> {
  if (!validate()) {
    toast.error('Lütfen işaretli alanları düzeltin.')
    return
  }
  sending.value = true
  await new Promise((r) => setTimeout(r, 700)) // ağ gecikmesi simülasyonu
  sending.value = false
  applicationNo.value = `BB-${Date.now().toString().slice(-6)}`
  Object.assign(form, empty())
  reset()
  // Başarı mesajı formun üstünde: düğmeye basan kullanıcı görsün diye oraya kaydır
  await nextTick()
  doneEl.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  toast.success('Başvurunuz alındı (simülasyon).')
}
</script>

<template>
  <div>
    <div v-if="applicationNo" ref="doneEl" class="dealer-form__done"><BaseNotice variant="success">
      <p>
        Başvurunuz alınmış gibi işlendi. Örnek başvuru numarası: <strong>{{ applicationNo }}</strong>.
        Bu bir eğitim projesidir; başvuru hiçbir yere gönderilmedi ve kaydedilmedi.
      </p>
    </BaseNotice></div>

    <form class="dealer-form" novalidate @submit.prevent="submit">
      <fieldset class="dealer-form__set">
        <legend>Firma Bilgileri</legend>
        <div class="dealer-form__grid">
          <FormField v-slot="{ id, invalid }" label="Firma Unvanı" :error="errors.companyName" required>
            <BaseInput :id="id" v-model="form.companyName" autocomplete="organization" :invalid="invalid" @blur="validateField('companyName')" />
          </FormField>
          <FormField v-slot="{ id, invalid }" label="Vergi Numarası" :error="errors.taxNo" required>
            <BaseInput :id="id" v-model="form.taxNo" inputmode="numeric" maxlength="11" :invalid="invalid" @blur="validateField('taxNo')" />
          </FormField>
          <FormField v-slot="{ id, invalid }" label="İşletme Türü" :error="errors.storeType" required>
            <BaseSelect :id="id" v-model="form.storeType" :options="STORE_TYPES" placeholder="Seçin" :invalid="invalid" @change="validateField('storeType')" />
          </FormField>
          <FormField v-slot="{ id, invalid }" label="İl" :error="errors.city" required>
            <BaseSelect :id="id" v-model="form.city" :options="CITY_OPTIONS" placeholder="İl seçin" :invalid="invalid" @change="validateField('city')" />
          </FormField>
          <FormField v-slot="{ id, invalid }" label="Web Sitesi" :error="errors.website" hint="İsteğe bağlı" class="dealer-form__wide">
            <BaseInput :id="id" v-model="form.website" type="url" placeholder="https://" :invalid="invalid" @blur="validateField('website')" />
          </FormField>
        </div>
      </fieldset>

      <fieldset class="dealer-form__set">
        <legend>Yetkili Kişi</legend>
        <div class="dealer-form__grid">
          <FormField v-slot="{ id, invalid }" label="Ad Soyad" :error="errors.contactName" required>
            <BaseInput :id="id" v-model="form.contactName" autocomplete="name" :invalid="invalid" @blur="validateField('contactName')" />
          </FormField>
          <FormField v-slot="{ id, invalid }" label="Telefon" :error="errors.phone" hint="05XX XXX XX XX" required>
            <BaseInput :id="id" v-model="form.phone" type="tel" autocomplete="tel" :invalid="invalid" @blur="validateField('phone')" />
          </FormField>
          <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email" required class="dealer-form__wide">
            <BaseInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" @blur="validateField('email')" />
          </FormField>
        </div>
      </fieldset>

      <FormField v-slot="{ id, invalid }" label="Eklemek istedikleriniz" :error="errors.message" :hint="`İsteğe bağlı · ${form.message.length}/500`">
        <BaseTextarea :id="id" v-model="form.message" :rows="4" :invalid="invalid" @blur="validateField('message')" />
      </FormField>

      <div>
        <BaseCheckbox v-model="form.consent" :invalid="!!errors.consent" @update:model-value="validateField('consent')">
          Başvurum kapsamında bilgilerimin <BaseLink to="/kvkk" variant="underline" target="_blank">aydınlatma metni</BaseLink> doğrultusunda işlenmesini kabul ediyorum.
        </BaseCheckbox>
        <p v-if="errors.consent" class="dealer-form__error" role="alert">{{ errors.consent }}</p>
      </div>

      <BaseButton type="submit" size="lg" :loading="sending">Başvuruyu Gönder</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.dealer-form { display: flex; flex-direction: column; gap: var(--space-5, 20px); max-width: 760px; }
.dealer-form__done { margin-bottom: var(--space-4); max-width: 760px; }
.dealer-form__set { margin: 0; padding: 0; border: none; }
.dealer-form__set legend { padding: 0; margin-bottom: var(--space-3); font-weight: 900; text-transform: uppercase; font-size: var(--fs-sm); }
.dealer-form__grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.dealer-form__wide { grid-column: 1 / -1; }
.dealer-form__error { margin: 4px 0 0; color: var(--c-danger); font-size: var(--fs-xs); }
.dealer-form > button { align-self: flex-start; min-width: 200px; }
@media (max-width: 767px) {
  .dealer-form__grid { grid-template-columns: 1fr; }
  .dealer-form > button { align-self: stretch; }
}
</style>
