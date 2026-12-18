// Saf biçimlendirme yardımcıları (store / API bağımlılığı yok; atomlar da kullanabilir).

const priceFormatter = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** 1100 -> "1.100,00 TL" (hedef sitedeki biçim) */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} TL`
}

/** "2026-12-18" -> "18 Aralık 2026" */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Ücretsiz kargo eşiği (hedef site: 2000 TL ve üzeri) */
export const FREE_SHIPPING_THRESHOLD = 2000
export const STANDARD_SHIPPING_PRICE = 89.9
