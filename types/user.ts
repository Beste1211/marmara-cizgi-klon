// Kullanıcıya özel tipler — Firebase (Auth + Firestore) verisi.

/** Firestore: users/{uid} */
export interface User {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
  birthDate: string | null
  newsletter: boolean
  createdAt: string
}

/** Firestore: users/{uid}/addresses/{id} */
export interface Address {
  id: string
  title: string // "Ev", "İş"
  firstName: string
  lastName: string
  phone: string
  city: string
  district: string
  neighborhood: string
  addressLine: string
  postalCode: string
  isDefault: boolean
}

/** Firestore: reviews/{productId_uid} — API'deki örnek yorumlar da aynı biçimdedir */
export interface Review {
  id: string
  productId: string
  productTitle: string
  userId: string
  userName: string
  rating: number // 1–5
  comment: string
  createdAt: string
}

/** Profil formunda düzenlenebilen alanlar */
export type ProfileInput = Pick<User, 'firstName' | 'lastName' | 'phone' | 'birthDate' | 'newsletter'>

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload extends LoginCredentials {
  firstName: string
  lastName: string
  acceptTerms: boolean
  newsletter: boolean
}
