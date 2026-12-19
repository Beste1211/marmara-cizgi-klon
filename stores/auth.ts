// Kimlik durumu. Store yalnızca durumu tutar; oturumu plugins/firebase.client.ts dinler,
// giriş/kayıt/çıkış çağrılarını useAuth composable'ı yapar.
import type { User } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  /** Firebase oturum durumu ilk kez öğrenildi mi? (middleware bunu bekler) */
  const ready = ref(false)

  const isLoggedIn = computed(() => user.value !== null)
  const displayName = computed(() => (user.value ? `${user.value.firstName} ${user.value.lastName}`.trim() : ''))

  function setUser(next: User | null): void {
    user.value = next
    ready.value = true
  }

  return { user, ready, isLoggedIn, displayName, setUser }
})
