// Özgün çizgi roman kapağı çizimleri (SVG). Hedef sitenin kapakları kopyalanmaz; her serinin konusuna uygun
// bir sahne (arka plan) ile bir karakter ya da nesne, aşağıdaki parçalar birleştirilerek çizilir.
// Tuval 400×600'dür: ortada çizim, altta seri adı ve yayınevi bandı. Üst kısım boş bırakılır; ürün kartının
// "Yeni", "%33" gibi etiketleri oraya gelir.

const INK = '#12100e'

/** gök üstü, gök altı, koyu siluet, vurgu, kıyafet */
type Colors = readonly [sky1: string, sky2: string, dark: string, accent: string, outfit: string]

type Backdrop = 'city' | 'space' | 'forest' | 'castle' | 'sea' | 'night' | 'burst' | 'blossom' | 'room'
type Head =
  | 'spiky' | 'short' | 'long' | 'bob' | 'cowl' | 'hood' | 'fedora' | 'straw' | 'witch' | 'horned' | 'astronaut' | 'headband' | 'tiara'
type Prop = 'cape' | 'wings' | 'sword' | 'magnifier' | 'gloves' | 'bolt' | 'shield' | 'book'
type ObjectArt =
  | 'dragon' | 'cat' | 'train' | 'house' | 'dice' | 'letter' | 'rune' | 'well' | 'ship' | 'hotel' | 'paper' | 'rocket' | 'ghost' | 'mirror' | 'bridge'

interface Character {
  head: Head
  hair?: string
  skin?: string
  manga?: boolean
  mask?: boolean
  props?: Prop[]
}

interface Scene {
  backdrop: Backdrop
  colors: Colors
  figure: Character | ObjectArt
}

const SKY = {
  dusk: ['#ff9e5e', '#e4405f', '#3b1c4a', '#ffe08a', '#b3202c'],
  night: ['#0f2350', '#3f6fb5', '#0a1330', '#ffd65c', '#27408b'],
  teal: ['#0d5c63', '#7fd1c1', '#08363b', '#fff2b8', '#c8553d'],
  violet: ['#2b1055', '#a45ec9', '#1a0833', '#ffc6f0', '#5b2a9d'],
  green: ['#e9e2a8', '#6fa05b', '#1f4028', '#fdf6cf', '#7a4a24'],
  crimson: ['#5a0c17', '#e2553c', '#25060b', '#ffd9a0', '#1f1f2b'],
  fog: ['#22303c', '#8fa6b2', '#10181f', '#e8f1c9', '#4a3b32'],
  candy: ['#ffd1e3', '#ff8fb8', '#a13d6b', '#fff7d6', '#5a78d1'],
  sun: ['#fff0a8', '#ffb02e', '#9c3d10', '#ffffff', '#1f5fa8'],
  ice: ['#dff4ff', '#7fb9e6', '#214b73', '#ffffff', '#c43b3b'],
} as const satisfies Record<string, Colors>

const SCENES: Record<string, Scene> = {
  // Çizgi romanlar
  'Demir Kanat': { backdrop: 'city', colors: SKY.dusk, figure: { head: 'cowl', props: ['wings'] } },
  'Kızıl Pençe': { backdrop: 'burst', colors: SKY.crimson, figure: { head: 'cowl', hair: '#c1121f', props: ['cape'] } },
  'Bozkır Kartalı': { backdrop: 'forest', colors: SKY.sun, figure: { head: 'long', hair: '#3a2416', props: ['wings', 'sword'] } },
  'Şimşek Muhafızı': { backdrop: 'city', colors: SKY.night, figure: { head: 'short', hair: '#e8b93c', mask: true, props: ['cape', 'bolt'] } },
  'Gece Bekçisi': { backdrop: 'night', colors: SKY.night, figure: { head: 'hood', mask: true, props: ['cape'] } },
  'Cam Kule': { backdrop: 'city', colors: SKY.teal, figure: { head: 'bob', hair: '#7a2f1d', props: ['book'] } },
  'Yörünge 9': { backdrop: 'space', colors: SKY.violet, figure: { head: 'astronaut' } },
  'Kayıp Koloni': { backdrop: 'space', colors: SKY.crimson, figure: 'rocket' },
  'Uzay Kaçakları': { backdrop: 'space', colors: SKY.night, figure: { head: 'spiky', hair: '#e36414', props: ['bolt'] } },
  'Sisli Konak': { backdrop: 'night', colors: SKY.fog, figure: 'house' },
  'Karanlık Kuyu': { backdrop: 'forest', colors: SKY.fog, figure: 'well' },
  'Galata Dedektifi': { backdrop: 'city', colors: SKY.fog, figure: { head: 'fedora', props: ['magnifier'] } },
  'Akıncı Tolga': { backdrop: 'castle', colors: SKY.sun, figure: { head: 'horned', props: ['sword', 'shield'] } },
  'Boğaziçi Bekçileri': { backdrop: 'sea', colors: SKY.dusk, figure: 'bridge' },
  'Son Tren': { backdrop: 'night', colors: SKY.crimson, figure: 'train' },
  'Kâğıt Şehir': { backdrop: 'burst', colors: SKY.ice, figure: 'paper' },
  'Ejderha Vadisi': { backdrop: 'castle', colors: SKY.dusk, figure: 'dragon' },
  'Rün Taşı': { backdrop: 'forest', colors: SKY.violet, figure: 'rune' },
  'Liman Kenti': { backdrop: 'sea', colors: SKY.teal, figure: { head: 'short', hair: '#5b3a21', props: ['book'] } },
  'Kuzey Rüzgârı': { backdrop: 'sea', colors: SKY.ice, figure: 'ship' },
  'Barbar ve Kılıç': { backdrop: 'castle', colors: SKY.crimson, figure: { head: 'long', hair: '#1d1a18', skin: '#d79a6b', props: ['sword'] } },
  'Kara Etiket': { backdrop: 'city', colors: ['#d9d4c7', '#8d877a', '#1a1a1a', '#d62828', '#1a1a1a'], figure: { head: 'fedora' } },
  'Mahalle Çetesi': { backdrop: 'city', colors: SKY.sun, figure: { head: 'headband', hair: '#4a2b18', props: ['bolt'] } },
  // Mangalar
  'Çelik Yaprak': { backdrop: 'blossom', colors: SKY.ice, figure: { head: 'spiky', hair: '#4b5d73', manga: true, props: ['sword'] } },
  'Ruh Avcısı Ren': { backdrop: 'night', colors: SKY.violet, figure: { head: 'spiky', hair: '#1b1b2f', manga: true, props: ['sword', 'bolt'] } },
  'Gökyüzü Kılıcı': { backdrop: 'burst', colors: SKY.ice, figure: { head: 'long', hair: '#e8e6f5', manga: true, props: ['sword', 'wings'] } },
  'Kedi Kafe Günlükleri': { backdrop: 'room', colors: SKY.candy, figure: 'cat' },
  'Gölge Lonca': { backdrop: 'castle', colors: SKY.violet, figure: { head: 'hood', manga: true, props: ['cape', 'sword'] } },
  'Seviye Sıfır': { backdrop: 'burst', colors: SKY.night, figure: { head: 'headband', hair: '#2fb5a8', manga: true, props: ['shield'] } },
  'Ay Sarayı': { backdrop: 'night', colors: SKY.violet, figure: { head: 'tiara', hair: '#f3d27a', manga: true } },
  'Şafak Muhafızları': { backdrop: 'castle', colors: SKY.dusk, figure: { head: 'short', hair: '#a4311f', manga: true, props: ['cape', 'shield'] } },
  'Sıradan Kahraman': { backdrop: 'city', colors: SKY.sun, figure: { head: 'short', hair: '#2b2320', manga: true, props: ['cape'] } },
  'Beş Mevsim': { backdrop: 'blossom', colors: SKY.candy, figure: { head: 'long', hair: '#6b3a2a', manga: true, props: ['book'] } },
  'Kırık Yumruk': { backdrop: 'burst', colors: SKY.crimson, figure: { head: 'spiky', hair: '#f0a92b', manga: true, props: ['gloves'] } },
  'Ring Sınıfı': { backdrop: 'burst', colors: SKY.sun, figure: { head: 'headband', hair: '#23232e', manga: true, props: ['gloves'] } },
  'Cadı Kovucu': { backdrop: 'night', colors: SKY.fog, figure: { head: 'witch', hair: '#b3452c', manga: true, props: ['book'] } },
  'Mercan Çocuklar': { backdrop: 'sea', colors: SKY.teal, figure: { head: 'bob', hair: '#ff7f6b', manga: true } },
  'Gece Kuşu': { backdrop: 'night', colors: SKY.night, figure: { head: 'bob', hair: '#20243f', manga: true, props: ['wings'] } },
  'Kayıp Ruhlar Oteli': { backdrop: 'night', colors: SKY.crimson, figure: 'hotel' },
  'Sessiz Kız Mio': { backdrop: 'blossom', colors: SKY.green, figure: { head: 'long', hair: '#1f1b24', manga: true } },
  'Ayna Ötesi': { backdrop: 'room', colors: SKY.violet, figure: 'mirror' },
  'Yalnız Samuray': { backdrop: 'blossom', colors: SKY.dusk, figure: { head: 'straw', manga: true, props: ['sword'] } },
  'Masal Diyarı': { backdrop: 'castle', colors: SKY.candy, figure: { head: 'tiara', hair: '#c97b3b', manga: true, props: ['book'] } },
  'Zar Oyunu': { backdrop: 'burst', colors: SKY.violet, figure: 'dice' },
  'Zombi Tatili': { backdrop: 'sea', colors: SKY.sun, figure: { head: 'short', hair: '#33402b', skin: '#8fbf6f', manga: true } },
  'İlk Aşk Mektubu': { backdrop: 'blossom', colors: SKY.candy, figure: 'letter' },
}

const FALLBACK: Scene = { backdrop: 'city', colors: SKY.dusk, figure: { head: 'cowl', props: ['cape'] } }

export type CoverKind = 'book' | 'set' | 'blank' | 'signed'

export interface CoverInput {
  uid: string // sayfa içinde benzersiz: gradyan kimlikleri çakışmasın
  title: string
  series: string | null
  publisher: string
  kind: CoverKind
  view: 1 | 2 | 3 // 1: ön kapak · 2: yakın plan · 3: iç sayfa
}

export function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** Metni satırlara böler (SVG'de otomatik satır kaydırma yoktur) */
export function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, 5)
}

const path = (d: string, fill: string, extra = ''): string => `<path d="${d}" fill="${fill}" ${extra}/>`
const ink = (w = 4): string => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i)
/** Tekrarlanabilir sözde rastgele sayı (0..1): aynı kapak her istekte aynı çizilir */
const rnd = (i: number, salt: number): number => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}

// ---------------------------------------------------------------- Arka planlar
function backdropSvg(kind: Backdrop, c: Colors, seed: number): string {
  const [, , dark, accent] = c
  const stars = range(36).map((i) => `<circle cx="${rnd(i, seed) * 400}" cy="${rnd(i, seed + 9) * 420}" r="${1 + rnd(i, 3) * 2}" fill="#fff" opacity=".85"/>`).join('')
  const orb = `<circle cx="${seed % 2 ? 300 : 100}" cy="250" r="72" fill="${accent}" opacity=".95"/>`
  const hills = path('M0,470 C90,400 170,440 240,420 C310,400 360,440 400,410 L400,600 L0,600Z', dark, 'opacity=".55"') + path('M0,520 C110,470 220,520 400,480 L400,600 L0,600Z', dark)

  switch (kind) {
    case 'city': {
      const row = (salt: number, base: number, op: number): string =>
        range(9).map((i) => {
          const h = 90 + rnd(i, seed + salt) * 170
          const x = i * 46 - 6
          const windows = range(8).map((k) => (rnd(k + i * 8, salt) > 0.45 ? `<rect x="${x + 8 + (k % 2) * 16}" y="${base - h + 14 + Math.floor(k / 2) * 26}" width="8" height="12" fill="${accent}"/>` : '')).join('')
          return `<g opacity="${op}"><rect x="${x}" y="${base - h}" width="42" height="${h + 200}" fill="${dark}"/>${windows}</g>`
        }).join('')
      return orb + row(1, 480, 0.45) + row(5, 560, 0.95)
    }
    case 'space':
      return `${stars}<circle cx="310" cy="250" r="70" fill="${accent}"/><path d="M272,190 C300,215 345,215 372,218 M243,262 C290,280 340,275 378,262" stroke="${dark}" stroke-width="7" opacity=".3" fill="none"/><ellipse cx="310" cy="250" rx="118" ry="22" fill="none" stroke="#fff" stroke-width="7" opacity=".8" transform="rotate(-18 310 250)"/><circle cx="70" cy="330" r="26" fill="#fff" opacity=".5"/>`
    case 'forest': {
      const trees = range(9).map((i) => {
        const x = i * 50 + rnd(i, seed) * 16 - 10
        const h = 130 + rnd(i, seed + 2) * 110
        return `<polygon points="${x},${540 - h} ${x - 32},540 ${x + 32},540" fill="${dark}" opacity="${0.6 + rnd(i, 4) * 0.4}"/>`
      }).join('')
      return orb + hills + trees
    }
    case 'castle':
      return `${orb}<polygon points="0,480 90,280 170,430 250,250 330,410 400,310 400,600 0,600" fill="${dark}" opacity=".4"/><g fill="${dark}" opacity=".85"><rect x="24" y="330" width="40" height="230"/><polygon points="16,332 44,270 72,332"/><rect x="336" y="300" width="44" height="260"/><polygon points="328,302 358,232 388,302"/><rect x="60" y="400" width="280" height="160"/></g>${path('M0,520 C110,480 260,530 400,490 L400,600 L0,600Z', dark)}`
    case 'sea':
      return `${orb}${range(5).map((i) => path(`M0,${420 + i * 30} q25,-18 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 L400,600 L0,600Z`, i % 2 ? '#ffffff' : dark, `opacity="${i % 2 ? 0.22 : 0.55}"`)).join('')}`
    case 'night':
      return `${stars}<circle cx="290" cy="250" r="86" fill="${accent}"/><circle cx="265" cy="235" r="14" fill="${dark}" opacity=".12"/><circle cx="315" cy="275" r="20" fill="${dark}" opacity=".12"/>${[[70, 250], [120, 300], [350, 340]].map(([x, y]) => path(`M${x},${y} q10,-14 20,0 q10,-14 20,0 q-10,-3 -20,10 q-10,-13 -20,-10Z`, dark)).join('')}${hills}`
    case 'burst':
      return `<g opacity=".38">${range(18).map((i) => {
        const a = (i / 18) * Math.PI * 2
        const p = (t: number): string => `${200 + Math.cos(t) * 620},${340 + Math.sin(t) * 620}`
        return `<polygon points="200,340 ${p(a)} ${p(a + 0.17)}" fill="${accent}"/>`
      }).join('')}</g>`
    case 'blossom':
      return `${orb}${path('M-10,210 C80,215 120,260 210,232 C260,220 300,190 410,200', 'none', `stroke="${dark}" stroke-width="13"`)}${range(26).map((i) => `<circle cx="${rnd(i, seed + 1) * 400}" cy="${195 + rnd(i, seed + 6) * 80}" r="${6 + rnd(i, 2) * 9}" fill="${i % 3 ? '#ffc2d9' : '#fff'}" opacity=".92"/>`).join('')}${range(16).map((i) => `<ellipse cx="${rnd(i, seed + 11) * 400}" cy="${290 + rnd(i, seed + 12) * 250}" rx="7" ry="4" fill="#ffc2d9" transform="rotate(${i * 37} ${rnd(i, seed + 11) * 400} ${290 + rnd(i, seed + 12) * 250})"/>`).join('')}${hills}`
    case 'room':
      return `<rect x="40" y="210" width="120" height="150" fill="#fff" opacity=".75" ${ink()}/><path d="M100,210 V360 M40,285 H160" ${ink()}/><g>${range(3).map((r) => `<rect x="230" y="${240 + r * 62}" width="150" height="8" fill="${dark}"/>${range(7).map((i) => `<rect x="${236 + i * 20}" y="${240 + r * 62 - 34 - rnd(i, r) * 10}" width="15" height="${34 + rnd(i, r) * 10}" fill="${[c[4], accent, c[1], dark][i % 4]}"/>`).join('')}`).join('')}</g><rect y="480" width="400" height="120" fill="${dark}" opacity=".85"/>`
  }
}

// ---------------------------------------------------------------- Karakter
function characterSvg(ch: Character, c: Colors): string {
  const [, , dark, accent, outfit] = c
  const skin = ch.skin ?? '#f2c49b'
  const hair = ch.hair ?? '#2b2320'
  const props = ch.props ?? []
  const covered = ch.head === 'cowl'
  const suit = covered ? (ch.hair ?? outfit) : outfit
  let back = ''
  let front = ''

  if (props.includes('wings')) {
    const wing = path('M150,420 C90,330 40,270 -40,240 C-30,290 -20,310 0,330 C-25,330 -35,335 -45,335 C-25,375 0,390 20,395 C5,402 -5,405 -15,408 C20,440 80,460 150,450Z', covered ? '#b8c4d2' : '#f4efe2', ink(5)) + path('M140,425 C90,370 40,320 -10,290 M140,435 C90,405 40,380 5,365', 'none', ink(3))
    back += wing + `<g transform="translate(400 0) scale(-1 1)">${wing}</g>`
  }
  if (props.includes('cape')) back += path('M150,395 C80,420 50,480 20,600 L380,600 C350,480 320,420 250,395Z', dark === suit ? accent : covered ? dark : '#c1121f', ink(5))
  if (props.includes('sword')) back += `<g transform="rotate(38 200 400)"><polygon points="190,130 200,105 210,130 210,400 190,400" fill="#e6edf3" ${ink()}/><path d="M200,130 V390" stroke="#9fb0bf" stroke-width="3"/><rect x="164" y="398" width="72" height="13" fill="${accent}" ${ink()}/><rect x="192" y="411" width="16" height="60" fill="#5b3a21" ${ink()}/></g>`
  if (ch.head === 'long' || ch.head === 'tiara' || ch.head === 'witch') back += path('M118,290 C100,175 300,175 282,290 C286,360 300,420 312,480 L88,480 C100,420 114,360 118,290Z', hair, ink(5))
  if (ch.head === 'bob') back += path('M118,290 C105,175 295,175 282,290 C286,340 290,365 296,392 L104,392 C110,365 114,340 118,290Z', hair, ink(5))

  // Gövde, boyun
  let body = path('M62,600 C66,455 115,412 172,398 L228,398 C285,412 334,455 338,600Z', suit, ink(5))
  body += path('M232,400 C285,412 334,455 338,600 L262,600 C268,520 258,450 232,400Z', INK, 'opacity=".22"')
  body += path('M176,350 L176,402 C184,420 216,420 224,402 L224,350Z', skin, ink())
  if (covered || ch.mask) body += `<polygon points="200,440 232,466 200,520 168,466" fill="${accent}" ${ink()}/>`
  else if (ch.head === 'astronaut') body += `<rect x="150" y="450" width="100" height="62" rx="8" fill="#dfe6ee" ${ink()}/><circle cx="175" cy="470" r="8" fill="#e63946"/><circle cx="200" cy="470" r="8" fill="${accent}"/><rect x="164" y="488" width="72" height="10" fill="${dark}"/>`
  else if (ch.manga) body += path('M172,398 L200,455 L228,398 L250,412 L200,500 L150,412Z', '#fff', ink())
  else body += path('M172,398 L200,470 L228,398 L262,420 L212,560 L200,520 L188,560 L138,420Z', dark, ink())

  // Yüz
  let face = `<ellipse cx="137" cy="305" rx="11" ry="18" fill="${skin}" ${ink()}/><ellipse cx="263" cy="305" rx="11" ry="18" fill="${skin}" ${ink()}/>`
  face += path('M138,275 C138,212 262,212 262,275 C264,335 238,372 200,388 C162,372 136,335 138,275Z', skin, ink(5))
  face += path('M225,222 C250,232 262,250 262,275 C264,335 238,372 200,388 C240,350 246,280 225,222Z', INK, 'opacity=".13"')
  if (covered) {
    face += path('M134,300 C122,190 278,190 266,300 L264,338 L228,322 L200,345 L172,322 L136,338Z', suit, ink(5))
    face += path('M150,300 L190,312 L186,326 C170,328 156,318 150,300Z M250,300 L210,312 L214,326 C230,328 244,318 250,300Z', '#fff', ink())
    face += path('M184,362 Q200,368 216,360', 'none', ink())
  } else {
    if (ch.mask) face += path('M142,292 C165,280 185,288 200,298 C215,288 235,280 258,292 C258,325 215,334 200,314 C185,334 142,325 142,292Z', dark, ink())
    if (ch.manga) {
      for (const x of [171, 229]) face += `<ellipse cx="${x}" cy="308" rx="16" ry="21" fill="#fff" ${ink(3)}/><ellipse cx="${x}" cy="311" rx="11" ry="16" fill="${ch.skin ? '#b3202c' : outfit}"/><ellipse cx="${x}" cy="313" rx="5" ry="8" fill="${INK}"/><circle cx="${x + 4}" cy="302" r="5" fill="#fff"/>`
      face += path('M152,293 Q170,280 190,291 M210,291 Q230,280 248,293', 'none', ink(6)) + path('M188,356 Q200,364 212,356', 'none', ink())
    } else {
      for (const x of [172, 228]) face += `<ellipse cx="${x}" cy="306" rx="13" ry="8" fill="#fff" ${ink(3)}/><circle cx="${x}" cy="306" r="5" fill="${INK}"/>`
      face += path('M152,290 L188,296 M248,290 L212,296', 'none', ink(8)) + path('M200,310 L193,336 L204,338', 'none', ink(3)) + path('M180,358 Q202,364 220,354', 'none', ink())
    }
  }

  // Saç / başlık
  const bangs = path('M128,312 C112,190 288,190 272,312 C268,290 262,275 254,262 L238,286 L220,256 L198,286 L176,256 L160,288 L146,264 C136,280 131,294 128,312Z', hair, ink(5))
  const spikes = path('M126,308 L108,258 L130,258 L112,206 L150,220 L152,168 L188,204 L222,160 L236,206 L284,184 L270,234 L298,246 L274,308 C268,284 258,270 248,262 L230,288 L214,258 L194,290 L178,258 L160,288 L148,264 C138,274 130,290 126,308Z', hair, ink(5))
  const cap = path('M130,300 C112,190 288,186 270,300 C264,272 254,256 236,250 C208,268 172,262 152,254 C140,266 134,282 130,300Z', hair, ink(5))
  switch (ch.head) {
    case 'spiky': front += spikes; break
    case 'short': front += cap; break
    case 'long':
    case 'bob': front += bangs; break
    case 'headband': front += spikes + `<rect x="131" y="252" width="138" height="21" fill="${accent}" ${ink()}/>` + path('M268,258 l44,14 l-8,14 l-36,-14Z', accent, ink()); break
    case 'tiara': front += bangs + path('M150,232 L160,190 L180,216 L200,176 L220,216 L240,190 L250,232 Q200,214 150,232Z', '#ffd65c', ink()) + '<circle cx="200" cy="208" r="7" fill="#e63946"/>'; break
    case 'hood': front += path('M100,420 C70,170 330,170 300,420 C286,404 272,396 258,390 C286,236 114,236 142,390 C128,396 114,404 100,420Z', dark, ink(5)); break
    case 'fedora': front += path('M138,246 C134,165 172,178 200,184 C228,178 266,165 262,246Z', suit === dark ? '#3a3a3a' : dark, ink(5)) + path('M137,226 H263 V246 H137Z', accent, ink()) + path('M78,250 C130,226 270,226 322,250 C280,280 120,280 78,250Z', suit === dark ? '#3a3a3a' : dark, ink(5)); break
    case 'straw': front += path('M50,282 L200,168 L350,282 C290,262 110,262 50,282Z', '#d9a856', ink(5)) + path('M200,170 L120,266 M200,170 L170,264 M200,170 L230,264 M200,170 L280,266', 'none', 'stroke="#8a5a1f" stroke-width="3"'); break
    case 'witch': front += bangs + path('M138,240 C160,215 180,190 236,150 C228,185 246,210 262,240Z', dark, ink(5)) + path('M139,230 H261 V246 H139Z', accent, ink()) + path('M70,252 C130,226 270,226 330,252 C280,276 120,276 70,252Z', dark, ink(5)); break
    case 'horned': front += path('M132,240 C90,235 70,205 72,165 C95,200 120,205 142,212Z M268,240 C310,235 330,205 328,165 C305,200 280,205 258,212Z', '#f4ead2', ink(5)) + path('M128,288 C118,185 282,185 272,288 Q200,268 128,288Z', '#9aa7b4', ink(5)) + path('M192,270 H208 V328 H192Z', '#9aa7b4', ink()) + path('M150,352 C165,345 235,345 250,352 C246,400 220,425 200,432 C180,425 154,400 150,352Z', '#5b3a21', ink()); break
    case 'astronaut': front += cap + `<circle cx="200" cy="300" r="118" fill="#bfe6ff" opacity=".22"/><circle cx="200" cy="300" r="118" fill="none" stroke="#eef3f8" stroke-width="20"/><circle cx="200" cy="300" r="129" fill="none" ${ink()}/><circle cx="200" cy="300" r="107" fill="none" ${ink()}/>${path('M118,270 C126,238 146,218 172,208', 'none', 'stroke="#fff" stroke-width="10" stroke-linecap="round"')}`; break
    case 'cowl': break
  }

  if (props.includes('bolt')) front += `<polygon points="330,330 280,440 312,440 288,530 366,410 332,410 356,330" fill="#ffe14d" ${ink(5)}/>`
  if (props.includes('magnifier')) front += `<path d="M300,470 L262,548" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M300,470 L262,548" stroke="#7a4a24" stroke-width="15" stroke-linecap="round"/><circle cx="318" cy="432" r="46" fill="#d8f1ff" fill-opacity=".75" stroke="${accent}" stroke-width="12"/><circle cx="318" cy="432" r="53" fill="none" ${ink()}/>`
  if (props.includes('shield')) front += path('M36,440 Q86,440 104,418 Q122,440 172,440 C172,510 140,560 104,584 C68,560 36,510 36,440Z', '#b9c6d3', ink(5)) + path('M104,436 V566 M50,478 H158', 'none', `stroke="${accent}" stroke-width="14"`)
  if (props.includes('book')) front += `<g transform="rotate(-6 200 500)"><rect x="118" y="462" width="164" height="120" rx="4" fill="${accent}" ${ink(5)}/><path d="M200,462 V582" ${ink()}/><path d="M136,488 H182 M136,506 H182 M218,488 H264 M218,506 H264" stroke="${dark}" stroke-width="5"/></g>`
  if (props.includes('gloves')) {
    const glove = path('M62,470 C50,420 90,392 128,400 C164,404 172,440 160,476 L150,520 L84,520Z', '#d62828', ink(5)) + path('M140,410 C158,420 156,446 138,452', 'none', ink()) + `<rect x="82" y="512" width="72" height="24" fill="#fff" ${ink()}/>`
    front += glove + `<g transform="translate(400 0) scale(-1 1)">${glove}</g>`
  }
  return back + body + face + front
}

// ---------------------------------------------------------------- Nesne ve mekân çizimleri
function objectSvg(kind: ObjectArt, c: Colors): string {
  const [sky1, sky2, dark, accent, outfit] = c
  switch (kind) {
    case 'dragon':
      return path('M205,330 C290,210 370,220 410,250 C375,270 370,300 372,330 C345,318 325,330 318,352 C300,340 270,350 250,385Z', '#2f7d4f', ink(5)) + path('M300,600 C330,520 260,480 200,450 C150,425 140,370 170,330 L150,262 L190,290 L214,240 L230,296 C260,310 262,340 240,356 C230,392 262,410 300,436 C370,480 400,540 390,600Z', '#3fa066', ink(5)) + path('M172,330 C120,318 70,340 48,366 C40,384 62,392 82,390 L98,404 L112,388 L128,402 L142,386 C165,388 190,380 200,366Z', '#3fa066', ink(5)) + `<ellipse cx="172" cy="334" rx="13" ry="9" fill="${accent}" ${ink()}/><path d="M172,327 V341" ${ink()}/><circle cx="66" cy="362" r="4" fill="${INK}"/>` + path('M50,392 C10,400 -10,430 -20,470 C20,450 30,470 28,500 C60,470 70,440 74,400Z', '#ff8c2e', ink()) + path('M52,398 C30,408 18,425 10,440 C36,432 46,440 48,455 C62,436 66,420 68,402Z', '#ffe14d')
    case 'cat':
      return path('M110,560 C90,440 120,370 200,370 C280,370 310,440 290,560Z', '#f2994a', ink(5)) + path('M118,330 L112,215 L172,262 C190,256 210,256 228,262 L288,215 L282,330 C282,390 240,412 200,412 C160,412 118,390 118,330Z', '#f2994a', ink(5)) + path('M124,240 L128,285 L156,264Z M276,240 L272,285 L244,264Z', '#ffc2d9') + [165, 235].map((x) => `<ellipse cx="${x}" cy="325" rx="15" ry="19" fill="#fff" ${ink(3)}/><ellipse cx="${x}" cy="327" rx="8" ry="15" fill="${INK}"/><circle cx="${x + 3}" cy="319" r="4" fill="#fff"/>`).join('') + path('M190,354 H210 L200,366Z', '#e0567b', ink(3)) + path('M200,366 Q188,384 174,374 M200,366 Q212,384 226,374 M140,352 L88,342 M140,364 L90,370 M260,352 L312,342 M260,364 L310,370 M185,272 V292 M200,268 V294 M215,272 V292', 'none', ink()) + `<rect x="148" y="456" width="104" height="80" rx="10" fill="#fff" ${ink(5)}/><path d="M252,472 C290,470 290,520 252,518" fill="none" ${ink(9)}/><path d="M200,510 c-24,-18 -20,-34 -8,-34 c5,0 8,6 8,8 c0,-2 3,-8 8,-8 c12,0 16,16 -8,34Z" fill="#e0567b"/><path d="M175,446 q-8,-14 0,-26 M200,446 q-8,-14 0,-26 M225,446 q-8,-14 0,-26" stroke="#fff" stroke-width="5" fill="none"/>`
    case 'train':
      return `<polygon points="160,470 240,470 360,600 40,600" fill="${dark}" ${ink()}/><path d="M178,470 L100,600 M222,470 L300,600" stroke="#c9ced6" stroke-width="7"/><polygon points="130,410 0,560 0,600 140,470" fill="${accent}" opacity=".35"/><polygon points="270,410 400,560 400,600 260,470" fill="${accent}" opacity=".35"/><path d="M108,490 V290 C108,232 292,232 292,290 V490Z" fill="${outfit}" ${ink(6)}/><rect x="128" y="282" width="66" height="82" rx="6" fill="#ffe9a8" ${ink(5)}/><rect x="206" y="282" width="66" height="82" rx="6" fill="#ffe9a8" ${ink(5)}/>${path('M228,364 V330 C228,312 252,312 252,330 V364Z', dark)}<rect x="108" y="378" width="184" height="16" fill="#d62828" ${ink()}/><circle cx="138" cy="430" r="19" fill="#fff6c9" ${ink(5)}/><circle cx="262" cy="430" r="19" fill="#fff6c9" ${ink(5)}/><rect x="160" y="246" width="80" height="24" fill="${INK}"/><text x="200" y="265" font-size="17" font-weight="700" fill="#ffd65c" text-anchor="middle" font-family="Arial, sans-serif">00:00</text>`
    case 'house':
      return `<g ${ink(5)}><rect x="104" y="350" width="192" height="180" fill="${dark}"/><polygon points="84,356 200,262 316,356" fill="#1b2430"/><rect x="62" y="300" width="62" height="230" fill="${dark}"/><polygon points="50,304 93,226 136,304" fill="#1b2430"/><rect x="250" y="262" width="22" height="50" fill="${dark}"/></g>${[[80, 330], [150, 385], [226, 385], [150, 448], [226, 448]].map(([x, y]) => `<rect x="${x}" y="${y}" width="28" height="38" fill="#ffd65c" ${ink()}/><path d="M${(x ?? 0) + 14},${y} v38" ${ink(3)}/>`).join('')}${path('M186,530 V470 C186,450 214,450 214,470 V530Z', '#3b2415', ink())}${path('M182,530 L120,600 H290 L218,530Z', '#c9b892', 'opacity=".7"')}<path d="M330,540 C334,470 322,440 350,390 M338,460 C355,440 372,436 384,410 M334,480 C318,460 312,450 310,430" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${range(4).map((i) => `<ellipse cx="${i * 120 + 20}" cy="${535 + (i % 2) * 12}" rx="110" ry="15" fill="#fff" opacity=".28"/>`).join('')}`
    case 'dice': {
      const die = (x: number, y: number, r: number, color: string): string => `<g transform="translate(${x} ${y}) rotate(${r})"><g ${ink(5)}><polygon points="0,-78 70,-38 0,2 -70,-38" fill="${color}"/><polygon points="-70,-38 0,2 0,84 -70,44" fill="${color}"/><polygon points="70,-38 0,2 0,84 70,44" fill="${color}"/></g><polygon points="70,-38 0,2 0,84 70,44" fill="${INK}" opacity=".28"/><g fill="#fff"><ellipse cx="0" cy="-38" rx="13" ry="8"/><circle cx="-50" cy="-4" r="7"/><circle cx="-35" cy="23" r="7"/><circle cx="-20" cy="50" r="7"/><circle cx="20" cy="18" r="7"/><circle cx="50" cy="0" r="7"/><circle cx="20" cy="54" r="7"/><circle cx="50" cy="36" r="7"/></g></g>`
      return die(140, 330, -12, '#d62828') + die(262, 440, 16, '#1f5fa8')
    }
    case 'letter':
      return `<g transform="rotate(-8 200 400)" ${ink(5)}><rect x="70" y="310" width="260" height="180" fill="#fffaf0"/><path d="M70,490 L170,395 M330,490 L230,395" fill="none"/><path d="M70,310 L200,420 L330,310Z" fill="#fff"/><path d="M200,440 c-46,-34 -40,-66 -16,-66 c9,0 16,10 16,16 c0,-6 7,-16 16,-16 c24,0 30,32 -16,66Z" fill="#e63964"/></g>${[[90, 270, 0.7], [310, 262, 0.9], [335, 520, 0.6], [60, 530, 0.8]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0,26 c-40,-28 -34,-54 -14,-54 c8,0 14,8 14,14 c0,-6 6,-14 14,-14 c20,0 26,26 -14,54Z" fill="#e63964" ${ink()}/>`).join('')}`
    case 'rune':
      return path('M120,560 L108,330 C120,262 180,232 220,240 C270,250 296,300 294,350 L284,560Z', '#7d8791', ink(6)) + path('M230,244 C270,250 296,300 294,350 L284,560 L240,560 C256,450 262,330 230,244Z', INK, 'opacity=".25"') + `<g fill="none" stroke="${accent}" stroke-width="9" stroke-linecap="round"><path d="M165,300 V370 M165,300 L195,320 L165,340"/><path d="M220,300 V370 M220,330 L245,305 M220,330 L245,360"/><path d="M165,400 L190,435 L165,470 M205,400 V470"/><path d="M232,400 L250,435 L232,470"/><path d="M175,500 L200,530 L225,500 M200,500 V545"/></g>` + `<ellipse cx="200" cy="566" rx="130" ry="20" fill="${dark}"/>${range(12).map((i) => `<circle cx="${60 + rnd(i, 5) * 280}" cy="${230 + rnd(i, 8) * 300}" r="${2 + rnd(i, 1) * 4}" fill="${accent}"/>`).join('')}`
    case 'well':
      return `<g ${ink(5)}><rect x="94" y="280" width="16" height="180" fill="#5b3a21"/><rect x="290" y="280" width="16" height="180" fill="#5b3a21"/><polygon points="64,292 200,226 336,292" fill="#7a2f1d"/><path d="M110,318 H290" stroke-width="12"/><path d="M200,318 V400"/><ellipse cx="200" cy="448" rx="122" ry="34" fill="#8a949c"/><ellipse cx="200" cy="448" rx="94" ry="23" fill="#05080b"/><path d="M78,448 V540 C110,580 290,580 322,540 V448 C300,492 100,492 78,448Z" fill="#6f7a83"/></g><path d="M100,500 H150 M170,512 H230 M250,502 H300 M110,532 H180 M210,540 H280" ${ink(3)}/>${path('M158,446 q14,-14 28,0 q-14,9 -28,0Z M214,446 q14,-14 28,0 q-14,9 -28,0Z', '#ffe14d')}<circle cx="172" cy="446" r="4" fill="${INK}"/><circle cx="228" cy="446" r="4" fill="${INK}"/>`
    case 'ship':
      return `<g ${ink(5)}><rect x="194" y="226" width="12" height="240" fill="#5b3a21"/>${path('M206,240 C300,270 310,360 296,420 L206,420Z', '#fff')}${path('M194,262 C120,290 106,370 110,420 L194,420Z', outfit)}${path('M206,226 l56,14 l-56,16Z', '#d62828')}${path('M64,452 H336 C326,520 290,548 250,552 H150 C110,548 76,520 64,452Z', '#7a4a24')}</g>${path('M72,476 H330', 'none', `stroke="${accent}" stroke-width="7"`)}${[130, 200, 270].map((x) => `<circle cx="${x}" cy="508" r="10" fill="${accent}" ${ink()}/>`).join('')}${path('M0,540 q25,-22 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 V600 H0Z', sky2, ink())}`
    case 'hotel':
      return `<g ${ink(5)}><rect x="96" y="262" width="208" height="300" fill="${dark}"/><rect x="82" y="248" width="236" height="22" fill="#d9a441"/></g>${range(12).map((i) => `<rect x="${116 + (i % 3) * 62}" y="${322 + Math.floor(i / 3) * 46}" width="42" height="30" fill="${i === 4 || i === 9 ? '#ffd65c' : '#46212a'}" ${ink(3)}/>`).join('')}<rect x="128" y="280" width="144" height="32" fill="${INK}"/><text x="200" y="304" font-size="24" font-weight="900" fill="#ff5d73" text-anchor="middle" font-family="Arial Black, Arial, sans-serif">OTEL</text>${objectSvg('ghost', c)}`
    case 'ghost':
      return path('M236,560 C228,470 236,410 290,410 C344,410 352,470 344,560 L326,542 L308,562 L290,542 L272,562 L254,542Z', '#f4f8ff', `${ink(5)} opacity=".94"`) + `<ellipse cx="274" cy="462" rx="8" ry="12" fill="${INK}"/><ellipse cx="306" cy="462" rx="8" ry="12" fill="${INK}"/><ellipse cx="290" cy="492" rx="9" ry="12" fill="${INK}"/>`
    case 'paper':
      return `<g ${ink()}>${[[30, 340, 70], [104, 290, 76], [226, 310, 70], [300, 360, 74]].map(([x = 0, y = 0, w = 0]) => `<polygon points="${x},${y} ${x + w / 2},${y - 22} ${x + w / 2},600 ${x},600" fill="#fff"/><polygon points="${x + w / 2},${y - 22} ${x + w},${y} ${x + w},600 ${x + w / 2},600" fill="#cfdbe6"/>`).join('')}</g>${range(16).map((i) => `<rect x="${[40, 114, 236, 310][i % 4]}" y="${385 + Math.floor(i / 4) * 40}" width="16" height="20" fill="${dark}" opacity=".7"/>`).join('')}<g transform="translate(0 40)" ${ink(5)}><polygon points="200,330 90,240 190,290" fill="#e4572e"/><polygon points="200,330 320,225 215,290" fill="#f28c5e"/><polygon points="150,320 260,320 205,390" fill="#e4572e"/><polygon points="150,320 95,372 128,322" fill="#c43b1d"/><polygon points="260,320 330,350 270,300" fill="#f28c5e"/></g>`
    case 'rocket':
      return `<g transform="rotate(14 200 400)">${path('M160,520 C160,570 185,600 200,640 C215,600 240,570 240,520Z', '#ff8c2e', ink())}${path('M178,520 C180,555 192,575 200,600 C208,575 220,555 222,520Z', '#ffe14d')}<g ${ink(6)}>${path('M150,430 L100,520 L156,506Z M250,430 L300,520 L244,506Z', '#d62828')}${path('M200,215 C262,290 262,430 244,524 H156 C138,430 138,290 200,215Z', '#eef3f8')}${path('M200,215 C225,245 240,280 246,315 H154 C160,280 175,245 200,215Z', '#d62828')}<circle cx="200" cy="370" r="30" fill="#8fd3ff"/></g>${path('M222,260 C254,340 250,440 236,522 H244 C262,430 262,310 222,260Z', INK, 'opacity=".25"')}</g><circle cx="70" cy="560" r="90" fill="${dark}" opacity=".8"/><circle cx="50" cy="520" r="14" fill="${accent}" opacity=".4"/>`
    case 'mirror':
      return `<ellipse cx="200" cy="385" rx="118" ry="165" fill="#d9a441" ${ink(6)}/><ellipse cx="200" cy="385" rx="96" ry="142" fill="${sky1}" ${ink(5)}/><svg x="92" y="238" width="216" height="296" viewBox="60 170 280 384" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="mirror-oval"><ellipse cx="200" cy="361" rx="122" ry="182"/></clipPath></defs><g clip-path="url(#mirror-oval)">${characterSvg({ head: 'long', hair: '#efe9ff', manga: true }, c)}</g></svg>${path('M130,330 C138,290 156,268 180,256', 'none', 'stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"')}<path d="M268,300 L240,345 L262,372 L236,420" fill="none" stroke="#fff" stroke-width="4"/>`
    case 'bridge':
      return `<g ${ink(5)}><rect x="84" y="270" width="24" height="230" fill="${outfit}"/><rect x="292" y="270" width="24" height="230" fill="${outfit}"/><rect x="-10" y="424" width="420" height="20" fill="${outfit}"/></g><path d="M-10,350 Q50,400 96,276 Q200,500 304,276 Q350,400 410,350" fill="none" ${ink(6)}/>${range(19).map((i) => `<path d="M${20 + i * 20},${i < 4 || i > 14 ? 380 : 350 + 55 * Math.sin(((i - 4) / 10) * Math.PI)} V424" ${ink(2)}/>`).join('')}<g ${ink()}>${path('M130,512 H290 L270,546 H150Z', '#fff')}<rect x="164" y="486" width="86" height="26" fill="#ffe9a8"/><rect x="196" y="456" width="22" height="30" fill="#d62828"/></g>${[[60, 330], [180, 300], [245, 330]].map(([x, y]) => `<path d="M${x},${y} q12,-14 22,0 q10,-14 22,0" fill="none" stroke="#fff" stroke-width="5"/>`).join('')}`
  }
}

// ---------------------------------------------------------------- Birleştirme
function hash(text: string): number {
  let h = 0
  for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0
  return Math.abs(h)
}

const defs = (uid: string, c: Colors): string =>
  `<defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><pattern id="${uid}-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.7" fill="${c[2]}" opacity=".22"/></pattern></defs>`

/** Seri adının altında kalmasın diye daha yukarı alınan çizimler */
const LIFT: Partial<Record<ObjectArt, number>> = { ship: 90, cat: 85, hotel: 95, well: 85, letter: 70 }

/** Sahne: gök + noktalı baskı dokusu + arka plan + karakter/nesne. Ciltler birbirinden ışık yönüyle ayrılır */
function artSvg(uid: string, scene: Scene, seed: number): string {
  const c = scene.colors
  const figure = typeof scene.figure === 'string' ? `<g transform="translate(0 ${-(LIFT[scene.figure] ?? 45)})">${objectSvg(scene.figure, c)}</g>` : `<g transform="translate(0 -42)">${characterSvg(scene.figure, c)}</g>`
  const flip = seed % 2 ? 'transform="translate(400 0) scale(-1 1)"' : ''
  // Üzerinde yazı olan çizimler ters çevrilmez
  const canFlip = scene.figure !== 'train' && scene.figure !== 'hotel'
  return `<rect width="400" height="600" fill="url(#${uid}-sky)"/><rect width="400" height="600" fill="url(#${uid}-dots)"/>${backdropSvg(scene.backdrop, c, seed)}<g ${canFlip ? flip : ''}>${figure}</g>`
}

function logoSvg(series: string, sub: string, fill: string, stroke: string): string {
  const lines = wrap(series.toLocaleUpperCase('tr'), 11)
  const longest = Math.max(...lines.map((l) => l.length))
  const size = Math.min(62, Math.floor(364 / (longest * 0.8)))
  // Son satır yayınevi bandının hemen üstüne oturur
  const lastY = sub ? 504 : 530
  const text = lines.map((l, i) => `<text x="200" y="${lastY - (lines.length - 1 - i) * size * 0.96}" font-size="${size}">${esc(l)}</text>`).join('')
  return `<g font-family="Arial Black, Arial, sans-serif" font-weight="900" text-anchor="middle" fill="${fill}" stroke="${stroke}" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${text}${sub ? `<text x="200" y="532" font-size="17" stroke-width="6">${esc(sub)}</text>` : ''}</g>`
}

function footerSvg(publisher: string): string {
  return `<rect y="544" width="400" height="56" fill="#000"/><text x="20" y="580" font-size="20" font-weight="700" fill="#fff" font-family="Arial, sans-serif">${esc(publisher.toLocaleUpperCase('tr'))}</text><rect x="326" y="552" width="62" height="40" fill="#fff"/><text x="357" y="579" font-size="18" font-weight="900" text-anchor="middle" font-family="Arial, sans-serif">MÇ</text>`
}

// İçteki svg taşan çizimi kapağın kenarında keser
const wrapSvg = (inner: string): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600"><svg width="400" height="600">${inner}</svg></svg>`

const SIGNATURE = 'M40,520 C60,470 78,470 72,512 C92,476 104,490 102,514 C122,486 132,500 134,512 C160,480 176,520 214,492 M52,530 C110,520 160,524 206,516'

export function coverArt(input: CoverInput): string {
  const { uid, title, publisher, kind, view } = input
  const series = input.series ?? title
  const scene = SCENES[series] ?? FALLBACK
  const c = scene.colors
  // "Demir Kanat Cilt 1 - Sessiz Tanık" → logo: seri adı, altında: "Cilt 1 - Sessiz Tanık"
  const at = title.indexOf(series)
  const rest = (at >= 0 ? title.slice(at + series.length) : title).replace(/^[\s\-–:]+/, '').trim()
  const sub = rest.length > 34 ? `${rest.slice(0, 32)}…` : rest
  const seed = hash(title) % 97
  const head = defs(uid, c)

  // İç sayfa: aynı sahnenin farklı kadrajlarından oluşan paneller
  if (view === 3) {
    const art = artSvg(uid, scene, seed)
    const panel = (x: number, y: number, w: number, h: number, box: string): string => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${box}" preserveAspectRatio="xMidYMid slice">${art}</svg><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="4"/>`
    return wrapSvg(`${head}<rect width="400" height="600" fill="#fdfbf5"/>${panel(20, 20, 360, 190, '0 120 400 210')}${panel(20, 222, 174, 170, '120 190 160 156')}${panel(206, 222, 174, 170, '0 320 200 190')}${panel(20, 404, 360, 176, '40 170 320 156')}`)
  }

  if (kind === 'blank') {
    // Boş kapak: çizer üzerine çizim yapsın diye yalnızca logo ve ince kalem eskizi
    return wrapSvg(`<rect width="400" height="600" fill="#fbfaf6"/><g opacity=".1">${head}${artSvg(uid, scene, seed)}</g>${logoSvg(series, sub, '#fff', INK)}<rect x="26" y="26" width="348" height="336" fill="none" stroke="#b9b4a6" stroke-width="3" stroke-dasharray="10 9"/>${footerSvg(publisher)}`)
  }

  if (kind === 'set') {
    // Kutulu set: önde kutu, yanında cilt sırtları
    const spines = range(5).map((i) => `<g><rect x="${262 + i * 23}" y="${112 + i * 7}" width="23" height="${398 - i * 14}" fill="${[c[4], c[1], c[2], c[3], c[4]][i]}" ${ink()}/><circle cx="${273.5 + i * 23}" cy="${470 - i * 7}" r="8" fill="#fff"/><text x="${273.5 + i * 23}" y="${474 - i * 7}" font-size="11" font-weight="700" text-anchor="middle" font-family="Arial, sans-serif">${i + 1}</text></g>`).join('')
    return wrapSvg(`${head}<rect width="400" height="600" fill="#ece9e1"/><ellipse cx="205" cy="530" rx="185" ry="16" fill="#000" opacity=".18"/>${spines}<svg x="20" y="100" width="248" height="424" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice">${artSvg(uid, scene, seed)}${logoSvg(series, sub, '#fff', INK)}</svg><rect x="20" y="100" width="248" height="424" fill="none" ${ink(5)}/>${footerSvg(publisher)}`)
  }

  if (view === 2) {
    return wrapSvg(`${head}<svg width="400" height="600" viewBox="90 120 220 330" preserveAspectRatio="xMidYMid slice">${artSvg(uid, scene, seed)}</svg>`)
  }

  const signature = kind === 'signed' ? `<g transform="translate(-14 -410)" fill="none" stroke-linecap="round"><path d="${SIGNATURE}" stroke="${INK}" stroke-width="11"/><path d="${SIGNATURE}" stroke="#ffd65c" stroke-width="5"/></g>` : ''
  return wrapSvg(`${head}${artSvg(uid, scene, seed)}${logoSvg(series, sub, '#fff', INK)}${signature}${footerSvg(publisher)}`)
}

/** Kapağı başka bir SVG'nin içine yerleştirir (banner ve kategori görselleri) */
export function placeCover(input: CoverInput, x: number, y: number, width: number, rotate: number): string {
  const h = width * 1.5
  const inner = coverArt(input).replace(/^<svg [^>]*>/, `<svg x="${x}" y="${y}" width="${width}" height="${h}" viewBox="0 0 400 600">`)
  return `<g transform="rotate(${rotate} ${x + width / 2} ${y + h / 2})"><rect x="${x + 10}" y="${y + 12}" width="${width}" height="${h}" fill="#000" opacity=".3"/>${inner}<rect x="${x}" y="${y}" width="${width}" height="${h}" fill="none" stroke="${INK}" stroke-width="3"/></g>`
}
