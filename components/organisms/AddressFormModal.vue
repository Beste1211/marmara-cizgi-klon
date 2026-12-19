<script setup lang="ts">
// ORGANISM: adres ekle/düzenle penceresi. Adreslerim ve ödeme sayfaları kullanır.
// Kaydetme işini sayfa yapar (Firestore); bu bileşen doğrulanmış adresi "save" ile bildirir.
import type { Address, SelectOption } from '~/types'
import { CITIES } from '~/utils/cities'

const props = withDefaults(defineProps<{ open: boolean; address?: Address | null; saving?: boolean }>(), {
  address: null,
  saving: false,
})
const emit = defineEmits<{ close: []; save: [address: Address] }>()

type AddressForm = Omit<Address, 'id'>

function empty(): AddressForm {
  return {
    title: '',
    firstName: '',
    lastName: '',
    phone: '',
    city: '',
    district: '',
    neighborhood: '',
    addressLine: '',
    postalCode: '',
    isDefault: false,
  }
}

const form = reactive<AddressForm>(empty())
const { errors, validate, validateField, reset } = useFormValidation(form, {
  title: [rules.required('Adres başlığı zorunludur.'), rules.maxLength(20)],
  firstName: [rules.required('Ad zorunludur.'), rules.minLength(2), rules.maxLength(50)],
  lastName: [rules.required('Soyad zorunludur.'), rules.minLength(2), rules.maxLength(50)],
  phone: [rules.required('Telefon zorunludur.'), rules.phone()],
  city: [rules.required('İl seçin.')],
  district: [rules.required('İlçe zorunludur.'), rules.maxLength(50)],
  neighborhood: [rules.required('Mahalle zorunludur.'), rules.maxLength(80)],
  addressLine: [rules.required('Adres zorunludur.'), rules.minLength(10, 'Adresi en az 10 karakter olarak girin.'), rules.maxLength(300)],
  postalCode: [rules.required('Posta kodu zorunludur.'), rules.digits(5, 'Posta kodu 5 haneli olmalıdır.')],
})

const cityOptions: SelectOption[] = CITIES.map((c) => ({ label: c, value: c }))
const title = computed(() => (props.address ? 'Adresi Düzenle' : 'Yeni Adres Ekle'))

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return
    reset()
    const source = props.address ?? empty()
    Object.assign(form, { ...source })
  },
)

function submit(): void {
  if (!validate()) return
  // Kimlik en sonda: form, daha önce düzenlenen adresin kimliğini taşıyor olabilir
  emit('save', { ...form, id: props.address?.id ?? `adr-${Date.now()}` })
}
</script>

<template>
  <ModalDialog :open="open" :title="title" size="md" @close="emit('close')">
    <form class="address-form" novalidate @submit.prevent="submit">
      <FormField v-slot="{ id, invalid }" class="span-2" label="Adres Başlığı (Ev, İş...)" :error="errors.title" required>
        <BaseInput :id="id" v-model="form.title" :invalid="invalid" maxlength="20" @blur="validateField('title')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Ad" :error="errors.firstName" required>
        <BaseInput :id="id" v-model="form.firstName" autocomplete="given-name" :invalid="invalid" @blur="validateField('firstName')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Soyad" :error="errors.lastName" required>
        <BaseInput :id="id" v-model="form.lastName" autocomplete="family-name" :invalid="invalid" @blur="validateField('lastName')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Telefon" :error="errors.phone" hint="05XX XXX XX XX" required>
        <BaseInput :id="id" v-model="form.phone" type="tel" autocomplete="tel" :invalid="invalid" @blur="validateField('phone')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="İl" :error="errors.city" required>
        <BaseSelect :id="id" v-model="form.city" :options="cityOptions" placeholder="İl seçin" :invalid="invalid" @change="validateField('city')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="İlçe" :error="errors.district" required>
        <BaseInput :id="id" v-model="form.district" :invalid="invalid" @blur="validateField('district')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Mahalle" :error="errors.neighborhood" required>
        <BaseInput :id="id" v-model="form.neighborhood" :invalid="invalid" @blur="validateField('neighborhood')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" class="span-2" label="Adres" :error="errors.addressLine" required>
        <BaseTextarea :id="id" v-model="form.addressLine" :rows="3" autocomplete="street-address" :invalid="invalid" @blur="validateField('addressLine')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Posta Kodu" :error="errors.postalCode" required>
        <BaseInput :id="id" v-model="form.postalCode" inputmode="numeric" maxlength="5" autocomplete="postal-code" :invalid="invalid" @blur="validateField('postalCode')" />
      </FormField>
      <div class="address-form__default">
        <BaseCheckbox v-model="form.isDefault">Varsayılan adresim olsun</BaseCheckbox>
      </div>
      <div class="span-2 address-form__actions">
        <BaseButton variant="outline" @click="emit('close')">Vazgeç</BaseButton>
        <BaseButton type="submit" :loading="saving">Kaydet</BaseButton>
      </div>
    </form>
  </ModalDialog>
</template>

<style scoped>
.address-form { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.span-2 { grid-column: span 2; }
.address-form__default { display: flex; align-items: flex-end; padding-bottom: 12px; }
.address-form__actions { display: flex; justify-content: flex-end; gap: var(--space-2); }
@media (max-width: 767px) {
  .address-form { grid-template-columns: 1fr; }
  .span-2 { grid-column: auto; }
}
</style>
