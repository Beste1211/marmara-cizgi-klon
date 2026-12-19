<script setup lang="ts">
// PAGE (CSR): ödeme 3/3 — ödeme SİMÜLASYONU ve siparişin Firestore'a yazılması.
import type { CartTotals, PaymentChoice } from '~/types'

definePageMeta({
  layout: 'checkout',
  middleware: [
    'cart-not-empty',
    'auth',
    () => {
      const { shippingAddress, shippingMethod } = useCheckoutStore()
      if (!shippingAddress) return navigateTo('/odeme/adres')
      if (!shippingMethod) return navigateTo('/odeme/kargo')
    },
  ],
})
useSeoMeta({ title: 'Ödeme', robots: 'noindex' })

const cart = useCartStore()
const checkout = useCheckoutStore()
const { create } = useOrders()

const payment = ref<PaymentChoice>({ method: 'kredi-karti', installments: 1 })
const placing = ref(false)
const error = ref('')

const totals = computed<CartTotals>(() => {
  const base = checkout.totals
  const surcharge = installmentSurcharge(base.total, payment.value.installments)
  return surcharge > 0 ? { ...base, surcharge, total: Math.round((base.total + surcharge) * 100) / 100 } : base
})

async function placeOrder(choice: PaymentChoice): Promise<void> {
  const { shippingAddress, billingAddress, shippingMethod } = checkout
  if (placing.value || !shippingAddress || !shippingMethod) return
  placing.value = true
  error.value = ''
  try {
    await new Promise((resolve) => setTimeout(resolve, 1200)) // banka yanıtı simülasyonu
    const id = await create({
      items: cart.items.map((i) => ({ ...i })),
      totals: { ...totals.value },
      shippingAddress: { ...shippingAddress },
      billingAddress: { ...(billingAddress ?? shippingAddress) },
      shippingMethod: shippingMethod.id,
      paymentMethod: choice.method,
      installments: choice.installments,
    })
    // Önce sayfadan ayrıl, sonra temizle: özet kutusu bir an boş görünmesin
    await navigateTo(`/siparis-onay/${id}`, { replace: true })
    cart.clear()
    checkout.reset()
  } catch (e: unknown) {
    error.value = firebaseErrorMessage(e)
  } finally {
    placing.value = false
  }
}
</script>

<template>
  <div class="checkout-grid">
    <section>
      <h1 class="checkout-title">Ödeme</h1>
      <CheckoutPaymentForm :total="checkout.totals.total" :loading="placing" :error="error" @change="payment = $event" @submit="placeOrder" />
    </section>
    <CheckoutSummary show-items :totals="totals">
      <BaseButton block variant="ghost" :disabled="placing" @click="navigateTo('/odeme/kargo')">Kargo Seçimine Dön</BaseButton>
    </CheckoutSummary>
  </div>
</template>
