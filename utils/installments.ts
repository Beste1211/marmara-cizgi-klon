// Taksit planları (ürün sayfasındaki tablo ve ödeme formu aynı oranları kullanır).
// Örnek değerlerdir; gerçek banka vade oranı içermez.
const PLANS: ReadonlyArray<{ count: number; rate: number }> = [
  { count: 1, rate: 0 },
  { count: 2, rate: 0 },
  { count: 3, rate: 0 },
  { count: 6, rate: 0.065 },
  { count: 9, rate: 0.105 },
]

const round2 = (n: number): number => Math.round(n * 100) / 100

export function installmentOptions(price: number) {
  return PLANS.map(({ count, rate }) => {
    const total = round2(price * (1 + rate))
    return { count, rate, total, monthly: round2(total / count) }
  })
}

/** Seçilen taksit sayısının vade farkı tutarı */
export function installmentSurcharge(price: number, count: number): number {
  const option = installmentOptions(price).find((o) => o.count === count)
  return option ? round2(option.total - price) : 0
}
