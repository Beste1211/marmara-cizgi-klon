// Bilgilendirme sayfalarındaki formların veri tipleri (gönderim simüle edilir, hiçbir yere iletilmez)

export type ContactSubject = 'siparis' | 'iade' | 'urun' | 'oneri' | 'diger'

export interface ContactForm {
  name: string
  email: string
  phone: string
  /** ContactSubject ya da seçilmemişse '' (BaseSelect string döndürür; doğrulama boşluğu yakalar) */
  subject: string
  orderNo: string
  message: string
  consent: boolean
}

export type DealerType = 'kitapci' | 'cizgi-roman-dukkani' | 'online' | 'diger'

export interface DealerApplicationForm {
  companyName: string
  contactName: string
  email: string
  phone: string
  city: string
  taxNo: string
  /** DealerType ya da seçilmemişse '' */
  storeType: string
  website: string
  message: string
  consent: boolean
}
