// Ödeme sihirbazının seçimleri (adres → kargo → ödeme). Yalnızca bellekte tutulur:
// sayfa yenilenirse adres adımına dönülür. Kart bilgisi bu store'a hiç girmez.
import type { Address, CartTotals, ShippingMethod } from '~/types'

export const useCheckoutStore = defineStore('checkout', () => {
  const cart = useCartStore()

  const shippingAddress = ref<Address | null>(null)
  /** null: fatura adresi teslimat adresiyle aynı */
  const billingAddress = ref<Address | null>(null)
  const shippingMethod = ref<ShippingMethod | null>(null)

  /** Ücretsiz kargo koşulu yalnızca standart kargoda geçerlidir */
  function priceOf(method: ShippingMethod): number {
    return method.id === 'standart' ? cart.totals.shipping : method.price
  }

  const totals = computed<CartTotals>(() => {
    const base = cart.totals
    const shipping = shippingMethod.value ? priceOf(shippingMethod.value) : base.shipping
    return { ...base, shipping, total: Math.round((base.subtotal - base.discount + shipping) * 100) / 100 }
  })

  function reset(): void {
    shippingAddress.value = null
    billingAddress.value = null
    shippingMethod.value = null
  }

  return { shippingAddress, billingAddress, shippingMethod, totals, priceOf, reset }
})
