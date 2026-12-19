/** ?redirect= değerini yalnızca site içi yolsa kabul eder (başka siteye yönlendirme engellenir) */
export function safeRedirect(value: unknown, fallback = '/hesabim/profil'): string {
  if (typeof value !== 'string' || !/^\/(?![/\\])/.test(value)) return fallback
  return value
}
