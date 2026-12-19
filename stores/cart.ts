// Sepet durumu. localStorage'da tutulur; giriş yapılınca plugins/sync-cart.client.ts
// Firestore carts/{uid} ile eşitler.
// Hidrasyon uyuşmazlığı olmaması için localStorage yalnızca sayfa monte edildikten sonra okunur (app.vue).
import type { CartItem, CartTotals, Product, ProductVariant } from '~/types'
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_PRICE } from '~/utils/format'

const STORAGE_KEY = 'mc-cart'
const round2 = (n: number): number => Math.round(n * 100) / 100

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const restored = ref(false)

  const count = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))

  /** İndirimsiz (liste fiyatı) toplam */
  const subtotal = computed(() =>
    round2(items.value.reduce((sum, i) => sum + (i.oldPrice ?? i.unitPrice) * i.quantity, 0)),
  )
  /** Toplam indirim tutarı */
  const discount = computed(() =>
    round2(items.value.reduce((sum, i) => sum + ((i.oldPrice ?? i.unitPrice) - i.unitPrice) * i.quantity, 0)),
  )
  const merchandiseTotal = computed(() => round2(subtotal.value - discount.value))

  /** "Kargo Sıfırlayan Ürün" varsa ya da eşik aşıldıysa kargo bedava */
  const hasFreeShipping = computed(
    () => items.value.some((i) => i.freeShipping) || merchandiseTotal.value >= FREE_SHIPPING_THRESHOLD,
  )
  const remainingForFreeShipping = computed(() =>
    hasFreeShipping.value ? 0 : round2(FREE_SHIPPING_THRESHOLD - merchandiseTotal.value),
  )
  const shipping = computed(() => (items.value.length === 0 || hasFreeShipping.value ? 0 : STANDARD_SHIPPING_PRICE))

  const totals = computed<CartTotals>(() => ({
    subtotal: subtotal.value,
    discount: discount.value,
    shipping: shipping.value,
    total: round2(merchandiseTotal.value + shipping.value),
  }))

  function find(productId: string, variantId: string | null): CartItem | undefined {
    return items.value.find((i) => i.productId === productId && i.variantId === variantId)
  }

  /** Sepete ekler; stok yoksa false döner */
  function add(product: Product, quantity = 1, variant: ProductVariant | null = null): boolean {
    const maxStock = variant ? variant.stock : product.stock
    if (maxStock <= 0) return false
    const existing = find(product.id, variant?.id ?? null)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, maxStock)
      return true
    }
    const diff = variant?.priceDiff ?? 0
    items.value.push({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      image: product.images[0] ?? '',
      unitPrice: round2(product.price + diff),
      oldPrice: product.oldPrice === null ? null : round2(product.oldPrice + diff),
      quantity: Math.min(quantity, maxStock),
      variantId: variant?.id ?? null,
      variantName: variant?.name ?? null,
      maxStock,
      freeShipping: product.tags.includes('kargo-bedava'),
    })
    return true
  }

  function setQuantity(productId: string, variantId: string | null, quantity: number): void {
    const item = find(productId, variantId)
    if (!item) return
    if (quantity <= 0) remove(productId, variantId)
    else item.quantity = Math.min(quantity, item.maxStock)
  }

  function remove(productId: string, variantId: string | null): void {
    items.value = items.value.filter((i) => !(i.productId === productId && i.variantId === variantId))
  }

  function clear(): void {
    items.value = []
  }

  function replaceAll(next: CartItem[]): void {
    items.value = next
  }

  /** Tarayıcıda kayıtlı sepeti geri yükler (yalnızca istemcide, mount sonrası) */
  function restore(): void {
    if (!import.meta.client || restored.value) return
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      if (Array.isArray(raw)) items.value = raw as CartItem[]
    } catch {
      items.value = []
    }
    restored.value = true
  }

  watch(
    items,
    (value) => {
      if (import.meta.client && restored.value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true },
  )

  return {
    items,
    restored,
    count,
    totals,
    hasFreeShipping,
    remainingForFreeShipping,
    add,
    setQuantity,
    remove,
    clear,
    replaceAll,
    restore,
  }
})
