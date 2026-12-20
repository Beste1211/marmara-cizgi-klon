// BaseIcon için SVG yol verisi (24x24, çizgi ikon). Harici ikon paketi kullanılmadı.
import type { IconName } from '~/types'

/** Çemberi path olarak yazar: tüm ikonlar tek tip <path> ile çizilir */
const circle = (cx: number, cy: number, r: number): string =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

export const ICON_PATHS: Record<IconName, string[]> = {
  search: [circle(11, 11, 7), 'M20 20l-4.2-4.2'],
  user: [circle(12, 8, 4), 'M4 21c0-4 3.6-6 8-6s8 2 8 6'],
  bag: ['M6 7h12l1 14H5L6 7z', 'M9 7V5a3 3 0 0 1 6 0v2'],
  heart: ['M12 20s-7.5-4.6-9.3-9.2A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.3 4.2C19.5 15.4 12 20 12 20z'],
  truck: ['M2 6h12v10H2z', 'M14 9h4l3 3v4h-7', circle(6.5, 18, 2), circle(17.5, 18, 2)],
  cart: ['M2 4h3l2.4 11h11l2-8H6.2', circle(9.5, 19.5, 1.5), circle(17, 19.5, 1.5)],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  'chevron-left': ['M15 5l-7 7 7 7'],
  'chevron-right': ['M9 5l7 7-7 7'],
  'chevron-down': ['M5 9l7 7 7-7'],
  'chevron-up': ['M5 15l7-7 7 7'],
  'arrow-up': ['M12 19V5', 'M6 11l6-6 6 6'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  trash: ['M4 7h16', 'M10 11v6', 'M14 11v6', 'M6 7l1 13h10l1-13', 'M9 7V4h6v3'],
  star: ['M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z'],
  eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z', circle(12, 12, 3)],
  check: ['M5 12.5l4.5 4.5L19 7'],
  filter: ['M4 5h16l-6 8v6l-4-2v-4z'],
  'map-pin': ['M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z', circle(12, 9, 2.5)],
  package: ['M3 7.5l9-4.5 9 4.5v9L12 21l-9-4.5z', 'M3 7.5l9 4.5 9-4.5', 'M12 12v9'],
  logout: ['M14 4h5v16h-5', 'M10 8l-4 4 4 4', 'M6 12h10'],
  info: [circle(12, 12, 9), 'M12 11v5', 'M12 8h.01'],
  alert: ['M12 3l10 18H2z', 'M12 10v4', 'M12 17.5h.01'],
  phone: ['M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z'],
  mail: ['M3 5h18v14H3z', 'M3 6l9 7 9-7'],
  lock: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  home: ['M3 11l9-8 9 8', 'M5 10v10h14V10'],
  message: ['M4 4h16v12H9l-5 4z'],
  instagram: ['M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z', circle(12, 12, 4), 'M17.5 6.5h.01'],
  youtube: ['M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z', 'M10 9l5 3-5 3z'],
  facebook: ['M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z'],
  edit: ['M4 20h4L19 9l-4-4L4 16z', 'M13 7l4 4'],
}
