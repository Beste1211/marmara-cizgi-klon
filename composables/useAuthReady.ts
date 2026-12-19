/** Oturum bilgisi ilk kez öğrenilene kadar bekler (sayfa yenilenince üye yanlışlıkla giriş sayfasına atılmasın) */
export function useAuthReady(): Promise<void> {
  const store = useAuthStore()
  if (store.ready) return Promise.resolve()
  return new Promise((resolve) => {
    const stop = watch(() => store.ready, (ready) => {
      if (!ready) return
      stop()
      resolve()
    })
  })
}
