// Firebase'i yalnızca istemcide başlatır ve oturum durumunu auth store'una yansıtır.
// Yapılandırma runtimeConfig'den (.env) gelir; eksikse site çalışmaya devam eder, yalnızca üyelik kapalı kalır.
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, onAuthStateChanged } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'
import type { FirebaseServices, User } from '~/types'

export default defineNuxtPlugin((nuxtApp) => {
  const { useEmulator, ...options } = useRuntimeConfig().public.firebase
  const store = useAuthStore()

  if (!options.apiKey || !options.projectId) {
    store.setUser(null)
    return { provide: { firebase: null as FirebaseServices | null } }
  }

  const app = initializeApp(options)
  const auth = getAuth(app)
  const db = getFirestore(app)
  auth.languageCode = 'tr' // şifre sıfırlama e-postası Türkçe gelsin

  if (useEmulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }

  // SSR/SSG sayfasında oturum, hidrasyon bitmeden yazılırsa sunucu HTML'i ile fark oluşur; o ana kadar beklet.
  const hydrated =
    nuxtApp.isHydrating && nuxtApp.payload.serverRendered
      ? new Promise<void>((resolve) => nuxtApp.hooks.hookOnce('app:suspense:resolve', () => resolve()))
      : Promise.resolve()

  onAuthStateChanged(auth, async (account) => {
    let profile: User | null = null
    if (account) {
      const fallback = emptyProfile(account.uid, account.email ?? '')
      profile = await fetchProfile(db, account.uid).catch(() => null) ?? fallback
    }
    await hydrated
    // Beklerken oturum değiştiyse ya da kayıt akışı profili zaten yazdıysa üstüne yazma
    if (auth.currentUser?.uid !== account?.uid) return
    if (profile && !profile.firstName && store.user?.uid === profile.uid) return
    store.setUser(profile)
  })

  return { provide: { firebase: { auth, db } as FirebaseServices | null } }
})
