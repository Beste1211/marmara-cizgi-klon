// Firebase servislerine erişim. Sunucuda ve yapılandırma eksikken null döner.
import type { FirebaseServices } from '~/types'

export function useFirebase(): FirebaseServices | null {
  if (import.meta.server) return null
  return useNuxtApp().$firebase ?? null
}

/** Servis gerektiren işlemler için: yoksa kullanıcıya gösterilebilir bir hata fırlatır */
export function requireFirebase(services: FirebaseServices | null): FirebaseServices {
  if (!services) throw new Error('Üyelik sistemi yapılandırılmadı (.env içindeki Firebase değerleri eksik).')
  return services
}
