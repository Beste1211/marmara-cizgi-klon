// Sepet ve sipariş tipleri. Ödeme ve kargo SİMÜLE edilir (gerçek entegrasyon yok).
import type { Address } from './user'

/** Sepet satırı — tarayıcıda (localStorage) tutulur; sipariş verilince orders/{id}.items'a yazılır */
export interface CartItem {
  productId: string
  slug: string
  title: string
  image: string
  unitPrice: number
  oldPrice: number | null
  quantity: number
  variantId: string | null
  variantName: string | null
  maxStock: number
  freeShipping: boolean // "Kargo Sıfırlayan Ürün" etiketi
}

/** Firestore: users/{uid}/favorites/{productId} (liste sayfası için ürün özeti saklanır) */
export interface FavoriteItem {
  productId: string
  slug: string
  title: string
  image: string
  price: number
  oldPrice: number | null
  addedAt: string
}

export interface CartTotals {
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export type ShippingMethodId = 'standart' | 'hizli' | 'magazadan-teslim'

export interface ShippingMethod {
  id: ShippingMethodId
  name: string
  description: string
  price: number
  estimatedDays: string
}

export type PaymentMethod = 'kredi-karti' | 'havale' | 'kapida-odeme'

/** Ödeme formu (simülasyon) — kart verisi hiçbir yere kaydedilmez */
export interface PaymentForm {
  method: PaymentMethod
  cardHolder: string
  cardNumber: string
  expiry: string // AA/YY
  cvc: string
  installments: number
  acceptAgreement: boolean
}

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal'

/** Firestore: orders/{id} */
export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: CartItem[]
  totals: CartTotals
  shippingAddress: Address
  billingAddress: Address
  shippingMethod: ShippingMethodId
  paymentMethod: PaymentMethod
  status: OrderStatus
  trackingCode: string | null
  createdAt: string
}

/** Ödeme sihirbazının adımları */
export type CheckoutStep = 'adres' | 'kargo' | 'odeme'
