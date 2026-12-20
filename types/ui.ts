// Arayüz durumu tipleri — ui store (modal / çekmece / toast).

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
  id: number
  type: ToastType
  message: string
  duration: number // ms
}

export type ModalName = 'login' | 'quick-view' | 'address' | 'added-to-cart' | null

/** Sepete ekleme onayında gösterilecek satır (sepet satırı bu anahtarla bulunur) */
export interface AddedToCartInfo {
  productId: string
  variantId: string | null
  brandId: string
}

export type DrawerName = 'mini-cart' | 'mobile-menu' | 'mobile-filter' | null

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface SelectOption<T extends string | number = string> {
  label: string
  value: T
}

/** Form doğrulama: alan adı -> hata mesajı */
export type FormErrors<T> = Partial<Record<keyof T, string>>

export type ValidationRule = (value: unknown) => string | true

export type IconName =
  | 'search' | 'user' | 'bag' | 'cart' | 'heart' | 'truck' | 'close' | 'menu'
  | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'chevron-up' | 'arrow-up'
  | 'plus' | 'minus' | 'trash' | 'star' | 'eye' | 'check' | 'filter'
  | 'map-pin' | 'package' | 'logout' | 'info' | 'alert' | 'phone' | 'mail'
  | 'lock' | 'home' | 'message' | 'instagram' | 'youtube' | 'facebook' | 'edit'

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger'
export type Size = 'sm' | 'md' | 'lg'
export type BadgeVariant = 'discount' | 'new' | 'signed' | 'shipping' | 'special' | 'soldout' | 'neutral' | 'count'

/** Filtre panelindeki seçenek (kategori, marka, etiket) */
export interface FilterOption {
  label: string
  value: string
  count?: number
}

/** Listeleme sayfalarındaki filtre durumu (URL sorgusuyla eşlenir) */
export interface ListingFilters {
  brands: string[] // marka slug'ları
  minPrice?: number
  maxPrice?: number
  tag?: string
  inStock: boolean
}

export interface NavLink {
  label: string
  to: string
  children?: NavLink[]
}
