// Firebase hata kodlarını kullanıcıya gösterilecek Türkçe mesajlara çevirir.
import { FirebaseError } from 'firebase/app'

const WRONG_CREDENTIALS = 'E-posta veya şifre hatalı.'

const MESSAGES: Record<string, string> = {
  // Hangisinin yanlış olduğu bilerek söylenmez (kayıtlı e-postalar tahmin edilemesin)
  'auth/invalid-credential': WRONG_CREDENTIALS,
  'auth/wrong-password': WRONG_CREDENTIALS,
  'auth/user-not-found': WRONG_CREDENTIALS,
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/email-already-in-use': 'Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı deneyin.',
  'auth/weak-password': 'Şifre çok zayıf. En az 8 karakter, bir harf ve bir rakam kullanın.',
  'auth/user-disabled': 'Bu hesap devre dışı bırakılmış.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Bağlantı kurulamadı. İnternet bağlantınızı kontrol edin.',
  'auth/operation-not-allowed': 'E-posta/şifre ile giriş Firebase projesinde etkin değil.',
  'permission-denied': 'Bu işlem için yetkiniz yok.',
  unavailable: 'Veritabanına ulaşılamadı. Lütfen tekrar deneyin.',
}

export function firebaseErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) return MESSAGES[error.code] ?? 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
  if (error instanceof Error && error.message) return error.message
  return 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
}
