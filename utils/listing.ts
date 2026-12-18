// Listeleme sayfalarında kullanılan sabit etiket adları (filtre çipleri ve panel).
import type { ProductTag } from '~/types'

export const TAG_LABELS: Record<ProductTag, string> = {
  yeni: 'Yeni',
  imzali: 'İmzalı Kitap',
  'kargo-bedava': 'Kargo Sıfırlayan',
  'dukkan-ozel': 'Dükkan Özel',
  limitli: 'Limitli',
}

export function tagLabel(tag: string): string {
  return tag in TAG_LABELS ? TAG_LABELS[tag as ProductTag] : tag
}
