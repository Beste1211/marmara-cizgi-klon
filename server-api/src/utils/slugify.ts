// Türkçe karakterleri URL dostu biçime çevirir: "Çelik Yaprak" -> "celik-yaprak"
const TR_MAP: Record<string, string> = {
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u',
  â: 'a',
  î: 'i',
  û: 'u',
}

export function slugify(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (ch) => TR_MAP[ch] ?? ch)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Aramada büyük/küçük harf ve Türkçe karakter farkını yok sayar */
export function normalizeForSearch(text: string): string {
  return slugify(text).replace(/-/g, ' ')
}
