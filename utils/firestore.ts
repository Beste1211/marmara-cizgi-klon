// Firestore belgelerini uygulama tiplerine çeviren yardımcılar (her composable aynı dönüşümü kullanır).
import { doc, getDoc, Timestamp, type Firestore } from 'firebase/firestore'
import type { User } from '~/types'

/** Firestore Timestamp -> ISO metin. Sunucu saati henüz yazılmadıysa şu an kullanılır. */
export function toIso(value: unknown): string {
  return value instanceof Timestamp ? value.toDate().toISOString() : new Date().toISOString()
}

/** users/{uid} profilini okur; belge yoksa null */
export async function fetchProfile(db: Firestore, uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null
  const data = snap.data() as Omit<User, 'createdAt'> & { createdAt: unknown }
  return { ...data, createdAt: toIso(data.createdAt) }
}

/** Profil belgesi yoksa (ör. kayıt yarıda kaldıysa) kullanılan boş profil */
export function emptyProfile(uid: string, email: string): User {
  return { uid, email, firstName: '', lastName: '', phone: '', birthDate: null, newsletter: false, createdAt: new Date().toISOString() }
}

/** Yorumlarda herkese görünen ad: "Ayşe Yılmaz" -> "Ayşe Y." (firestore.rules aynı biçimi zorunlu kılar) */
export function publicName(user: Pick<User, 'firstName' | 'lastName'>): string {
  return `${user.firstName} ${user.lastName.slice(0, 1)}.`
}
