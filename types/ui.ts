// Arayüz durumu tipleri — ui store (modal / çekmece / toast).

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
  id: number
  type: ToastType
  message: string
  duration: number // ms
}

export type ModalName = 'login' | 'quick-view' | 'address' | null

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

export interface NavLink {
  label: string
  to: string
  children?: NavLink[]
}
