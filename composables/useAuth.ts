// Kimlik doğrulama işlemleri (Firebase Authentication) ve profil (Firestore users/{uid}).
// Tüm hatalar kullanıcıya gösterilebilir Türkçe mesajla fırlatılır.
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { FirebaseError } from 'firebase/app'
import type { LoginCredentials, ProfileInput, RegisterPayload, User } from '~/types'

export function useAuth() {
  const store = useAuthStore()
  const firebase = useFirebase()

  async function login({ email, password }: LoginCredentials): Promise<void> {
    try {
      const { auth, db } = requireFirebase(firebase)
      const { user } = await signInWithEmailAndPassword(auth, email.trim(), password)
      // Dinleyiciyi beklemeden store'u doldur: çağıran hemen korumalı sayfaya yönlendirebilsin
      const profile = await fetchProfile(db, user.uid).catch(() => null)
      store.setUser(profile ?? emptyProfile(user.uid, user.email ?? ''))
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  async function register(payload: RegisterPayload): Promise<void> {
    let created: User
    try {
      const { auth } = requireFirebase(firebase)
      const { user } = await createUserWithEmailAndPassword(auth, payload.email.trim(), payload.password)
      created = {
        ...emptyProfile(user.uid, user.email ?? ''),
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        newsletter: payload.newsletter,
      }
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
    store.setUser(created)
    try {
      await setDoc(doc(requireFirebase(firebase).db, 'users', created.uid), { ...created, createdAt: serverTimestamp() })
    } catch {
      store.setUser(emptyProfile(created.uid, created.email))
      throw new Error('Hesabınız oluşturuldu ancak adınız kaydedilemedi. Profil sayfasından tamamlayabilirsiniz.')
    }
  }

  async function updateProfile(input: ProfileInput): Promise<void> {
    try {
      const { db } = requireFirebase(firebase)
      const current = store.user
      if (!current) throw new Error('Oturumunuz kapanmış. Lütfen tekrar giriş yapın.')
      const changes = { ...input, firstName: input.firstName.trim(), lastName: input.lastName.trim() }
      const ref = doc(db, 'users', current.uid)
      if ((await getDoc(ref)).exists()) await updateDoc(ref, changes)
      else await setDoc(ref, { uid: current.uid, email: current.email, ...changes, createdAt: serverTimestamp() })
      store.setUser({ ...current, ...changes })
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  /** Kayıtlı olmayan e-posta için de sessizce başarılı döner (hangi e-postaların kayıtlı olduğu anlaşılmasın) */
  async function resetPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(requireFirebase(firebase).auth, email.trim())
    } catch (e: unknown) {
      if (e instanceof FirebaseError && e.code === 'auth/user-not-found') return
      throw new Error(firebaseErrorMessage(e))
    }
  }

  async function logout(): Promise<void> {
    // Önce sayfadan ayrıl: hesap sayfası boş kullanıcıyla yeniden çizilmesin
    await navigateTo('/')
    if (firebase) await signOut(firebase.auth)
    store.setUser(null)
    useCheckoutStore().reset() // seçilen adres bellekte kalmasın
  }

  return {
    user: computed(() => store.user),
    isLoggedIn: computed(() => store.isLoggedIn),
    login,
    register,
    updateProfile,
    resetPassword,
    logout,
  }
}
