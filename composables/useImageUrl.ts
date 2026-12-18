// API'nin döndürdüğü göreli görsel yolunu ("/images/cover/p001") tam adrese çevirir.
export function useImageUrl() {
  const base = useRuntimeConfig().public.apiBase
  return (path: string): string => (path.startsWith('http') ? path : `${base}${path}`)
}
