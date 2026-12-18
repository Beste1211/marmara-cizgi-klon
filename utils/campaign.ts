// Kampanya durumu (aktif / yakında / sona erdi) ve kalan gün.
// Gün bazında (YYYY-MM-DD) hesaplanır; sunucu ve istemci aynı gün içinde aynı sonucu verir (hidrasyon uyumu).
import type { Campaign } from '~/types'

export type CampaignStatus = 'aktif' | 'yakinda' | 'bitti'

const DAY = 86_400_000

function dayValue(iso: string): number {
  return Date.parse(`${iso.slice(0, 10)}T00:00:00Z`)
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

export function campaignStatus(c: Campaign, today = todayIso()): CampaignStatus {
  if (today < c.startsAt) return 'yakinda'
  if (today > c.endsAt) return 'bitti'
  return 'aktif'
}

/** Aktif kampanyada bitişe kalan gün (bugün dahil değil) */
export function daysLeft(c: Campaign, today = todayIso()): number {
  return Math.max(0, Math.round((dayValue(c.endsAt) - dayValue(today)) / DAY))
}

export function campaignBadge(c: Campaign, today = todayIso()): string {
  const s = campaignStatus(c, today)
  if (s === 'yakinda') return `${formatDate(c.startsAt)} başlıyor`
  if (s === 'bitti') return 'Sona erdi'
  const d = daysLeft(c, today)
  return d === 0 ? 'Bugün son gün' : `Son ${d} gün`
}
