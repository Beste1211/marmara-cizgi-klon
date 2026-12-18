// Kimlik doğrulama işlemleri. Arayüz şimdiden sabit; Firebase Authentication bağlantısı 5. adımda
// bu fonksiyonların içine yazılacak. O zamana kadar her çağrı açıklayıcı bir hata fırlatır.
import type { LoginCredentials, RegisterPayload } from '~/types'

const NOT_READY = 'Giriş sistemi henüz bağlanmadı (Firebase 5. adımda eklenecek).'

export function useAuth() {
  const store = useAuthStore()

  async function login(_credentials: LoginCredentials): Promise<void> {
    throw new Error(NOT_READY)
  }

  async function register(_payload: RegisterPayload): Promise<void> {
    throw new Error(NOT_READY)
  }

  async function resetPassword(_email: string): Promise<void> {
    throw new Error(NOT_READY)
  }

  async function logout(): Promise<void> {
    store.setUser(null)
    await navigateTo('/')
  }

  return {
    user: computed(() => store.user),
    isLoggedIn: computed(() => store.isLoggedIn),
    login,
    register,
    resetPassword,
    logout,
  }
}
