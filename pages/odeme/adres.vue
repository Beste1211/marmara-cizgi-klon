<script setup lang="ts">
// PAGE (CSR): ödeme 1/3 — teslimat ve fatura adresi.
import type { Address, SelectOption } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty', 'auth'] })
useSeoMeta({ title: 'Teslimat Adresi', robots: 'noindex' })

const checkout = useCheckoutStore()

const addresses = ref<Address[]>([])
const sameBilling = ref(checkout.billingAddress === null)
const billingId = ref(checkout.billingAddress?.id ?? '')
const billingOptions = computed<SelectOption[]>(() =>
  addresses.value.map((a) => ({ value: a.id, label: `${a.title} — ${a.district} / ${a.city}` })),
)
const billing = computed(() => addresses.value.find((a) => a.id === billingId.value) ?? null)
const billingError = ref('')

function next(): void {
  if (!sameBilling.value && !billing.value) {
    billingError.value = 'Fatura adresini seçin.'
    return
  }
  checkout.billingAddress = sameBilling.value ? null : billing.value
  navigateTo('/odeme/kargo')
}
</script>

<template>
  <div class="checkout-grid">
    <section>
      <h1 class="checkout-title">Teslimat Adresi</h1>
      <AddressBook v-model:selected="checkout.shippingAddress" selectable @loaded="addresses = $event" />
      <div v-if="addresses.length" class="billing">
        <BaseCheckbox v-model="sameBilling">Fatura adresim teslimat adresimle aynı</BaseCheckbox>
        <FormField v-if="!sameBilling" v-slot="{ id, invalid }" label="Fatura Adresi" :error="billingError" required>
          <BaseSelect :id="id" v-model="billingId" :options="billingOptions" placeholder="Adres seçin" :invalid="invalid" @change="billingError = ''" />
        </FormField>
      </div>
    </section>
    <CheckoutSummary show-items :totals="checkout.totals">
      <BaseButton block size="lg" :disabled="!checkout.shippingAddress || !addresses.length" @click="next">Kargo Seçimine Geç</BaseButton>
      <BaseButton block variant="ghost" @click="navigateTo('/sepet')">Sepete Dön</BaseButton>
    </CheckoutSummary>
  </div>
</template>

<style scoped>
.billing { display: flex; flex-direction: column; gap: var(--space-4); margin-top: var(--space-6); max-width: 480px; }
</style>
