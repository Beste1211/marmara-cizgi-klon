// Sipariş ekranlarında kullanılan Türkçe etiketler.
import type { BadgeVariant, OrderStatus, PaymentMethod, ShippingMethodId } from '~/types'

export const ORDER_STATUS: Record<OrderStatus, { label: string; badge: BadgeVariant }> = {
  hazirlaniyor: { label: 'Hazırlanıyor', badge: 'new' },
  kargoda: { label: 'Kargoda', badge: 'shipping' },
  'teslim-edildi': { label: 'Teslim Edildi', badge: 'neutral' },
  iptal: { label: 'İptal Edildi', badge: 'soldout' },
}

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  'kredi-karti': 'Kredi / Banka Kartı',
  havale: 'Havale / EFT',
  'kapida-odeme': 'Kapıda Ödeme',
}

export const SHIPPING_LABELS: Record<ShippingMethodId, string> = {
  standart: 'Standart Kargo',
  hizli: 'Hızlı Kargo',
  'magazadan-teslim': 'Mağazadan Teslim Al',
}
