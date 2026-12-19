<script setup lang="ts">
// ORGANISM: ödeme formu — SİMÜLASYON. Kart bilgisi yalnızca bu bileşende doğrulanır;
// dışarıya sadece ödeme yöntemi ve taksit sayısı bildirilir, hiçbir yere gönderilmez veya kaydedilmez.
import type { PaymentChoice, PaymentForm, PaymentMethod, SelectOption, ValidationRule } from '~/types'

const props = withDefaults(defineProps<{ total: number; loading?: boolean; error?: string }>(), { loading: false, error: '' })
const emit = defineEmits<{ change: [choice: PaymentChoice]; submit: [choice: PaymentChoice] }>()

const METHODS: { id: PaymentMethod; note: string }[] = [
  { id: 'kredi-karti', note: 'Taksit seçenekleriyle' },
  { id: 'havale', note: 'Sipariş sonrası örnek hesap bilgisi gösterilir' },
  { id: 'kapida-odeme', note: 'Teslimatta nakit veya kartla' },
]

const form = reactive<PaymentForm>({
  method: 'kredi-karti',
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
  installments: '1',
  acceptAgreement: false,
})
const isCard = computed(() => form.method === 'kredi-karti')
const ifCard = (rule: ValidationRule): ValidationRule => (v) => (isCard.value ? rule(v) : true)

const { errors, validate, validateField, reset } = useFormValidation(form, {
  cardHolder: [ifCard(rules.required('Kart üzerindeki ad zorunludur.')), ifCard(rules.minLength(5))],
  cardNumber: [ifCard(rules.required('Kart numarası zorunludur.')), ifCard(rules.cardNumber())],
  expiry: [ifCard(rules.required('Son kullanma tarihi zorunludur.')), ifCard(rules.expiry())],
  cvc: [ifCard(rules.required('CVC zorunludur.')), ifCard(rules.digits(3, 'CVC 3 haneli olmalıdır.'))],
  acceptAgreement: [rules.required('Devam etmek için sözleşmeyi onaylayın.')],
})

const installmentChoices = computed<SelectOption[]>(() =>
  installmentOptions(props.total).map((o) => ({
    value: String(o.count),
    label: o.count === 1 ? `Tek çekim — ${formatPrice(o.total)}` : `${o.count} × ${formatPrice(o.monthly)} = ${formatPrice(o.total)}`,
  })),
)

const choice = computed<PaymentChoice>(() => ({ method: form.method, installments: isCard.value ? Number(form.installments) : 1 }))
watch(choice, (c) => emit('change', c), { immediate: true })
watch(() => form.method, reset)

// Yazarken biçimlendir: "4242 4242 4242 4242" ve "12/30"
watch(() => form.cardNumber, (v) => {
  form.cardNumber = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
})
watch(() => form.expiry, (v) => {
  const d = v.replace(/\D/g, '').slice(0, 4)
  form.expiry = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
})

function submit(): void {
  if (validate()) emit('submit', choice.value)
}
</script>

<template>
  <form class="pay" novalidate autocomplete="off" @submit.prevent="submit">
    <BaseNotice variant="warning">
      <p><strong>Ödeme simülasyondur, gerçek kart bilgisi girmeyin.</strong> Deneme kartı: 4242 4242 4242 4242, ileri bir tarih, CVC 123.</p>
    </BaseNotice>

    <fieldset class="pay__methods">
      <legend class="visually-hidden">Ödeme yöntemi</legend>
      <div v-for="m in METHODS" :key="m.id" class="pay__method" :class="{ 'is-selected': form.method === m.id }">
        <BaseRadio v-model="form.method" name="odeme" :value="m.id">
          <strong>{{ PAYMENT_LABELS[m.id] }}</strong><br /><span class="pay__note">{{ m.note }}</span>
        </BaseRadio>
      </div>
    </fieldset>

    <div v-if="isCard" class="pay__card">
      <FormField v-slot="{ id, invalid }" class="pay__wide" label="Kart Üzerindeki Ad" :error="errors.cardHolder" required>
        <BaseInput :id="id" v-model="form.cardHolder" autocomplete="off" :invalid="invalid" @blur="validateField('cardHolder')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" class="pay__wide" label="Kart Numarası" :error="errors.cardNumber" required>
        <BaseInput :id="id" v-model="form.cardNumber" inputmode="numeric" maxlength="19" autocomplete="off" placeholder="4242 4242 4242 4242" :invalid="invalid" @blur="validateField('cardNumber')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="Son Kullanma" :error="errors.expiry" required>
        <BaseInput :id="id" v-model="form.expiry" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12/30" :invalid="invalid" @blur="validateField('expiry')" />
      </FormField>
      <FormField v-slot="{ id, invalid }" label="CVC" :error="errors.cvc" required>
        <BaseInput :id="id" v-model="form.cvc" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="123" :invalid="invalid" @blur="validateField('cvc')" />
      </FormField>
      <FormField v-slot="{ id }" class="pay__wide" label="Taksit" hint="Oranlar örnektir.">
        <BaseSelect :id="id" v-model="form.installments" :options="installmentChoices" />
      </FormField>
    </div>

    <div>
      <BaseCheckbox v-model="form.acceptAgreement" :invalid="!!errors.acceptAgreement" @update:model-value="validateField('acceptAgreement')">
        <BaseLink to="/satis-sozlesmesi" variant="underline" target="_blank">Mesafeli satış sözleşmesini</BaseLink> okudum, onaylıyorum.
      </BaseCheckbox>
      <p v-if="errors.acceptAgreement" class="pay__error" role="alert">{{ errors.acceptAgreement }}</p>
    </div>
    <p v-if="error" class="pay__error" role="alert">{{ error }}</p>
    <BaseButton type="submit" size="lg" block :loading="loading">Siparişi Onayla</BaseButton>
  </form>
</template>

<style scoped>
.pay { display: flex; flex-direction: column; gap: var(--space-4); }
.pay__methods { display: grid; gap: var(--space-2); margin: 0; padding: 0; border: none; }
.pay__method { padding: var(--space-3) var(--space-4); border: 1px solid var(--c-border); border-radius: var(--radius-md); background: #fff; }
.pay__method.is-selected { border-color: var(--c-black); box-shadow: 0 0 0 1px var(--c-black); }
.pay__note { font-size: var(--fs-sm); color: var(--c-muted); }
.pay__card { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4); padding: var(--space-4); border: 1px solid var(--c-border); border-radius: var(--radius-md); background: #fff; }
.pay__wide { grid-column: 1 / -1; }
.pay__error { margin: 4px 0 0; color: var(--c-danger); font-size: var(--fs-sm); }
</style>
