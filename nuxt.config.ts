// Marmara Çizgi Dükkan klonu — Nuxt yapılandırması
// Render modları sayfa bazında routeRules ile seçilir (bkz. README > Render Stratejisi).
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  // Atomic Design: bileşenler katman klasörlerinde, ama isimleri katman öneki almadan
  // auto-import edilir (ör. components/atoms/BaseButton.vue -> <BaseButton />).
  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false },
  ],

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false, // `npm run typecheck` ile ayrıca çalıştırılır
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | Marmara Çizgi Dükkan (Klon)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#000000' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // Kanit: SIL Open Font License — serbest kullanımlı yazı tipi (hedef sitedeki yazı tipi)
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&display=swap' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Gizli bilgiler .env dosyasından gelir; repoda yalnızca .env.example bulunur.
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      firebase: {
        apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
        authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
        projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
        storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
        messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
        appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
        // true ise yerel Firebase Emulator kullanılır (npm run emulators + npm run dev:emulator)
        useEmulator: process.env.NUXT_PUBLIC_FIREBASE_USE_EMULATOR === 'true',
      },
    },
  },

  routeRules: {
    // ---- SSR: SEO gerekir, içerik sık değişir ----
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/kategoriler': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/marka/**': { ssr: true },
    '/markalar': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/yeni-urunler': { ssr: true },

    // ---- SSG: içerik nadiren değişir, build sırasında HTML üretilir ----
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/kvkk': { prerender: true },
    '/iade-ve-degisim': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/teslimat-kosullari': { prerender: true },
    '/satis-sozlesmesi': { prerender: true },
    '/bayi-basvuru': { prerender: true },

    // ---- CSR: kullanıcıya özel / giriş gerektirir, SEO gerekmez ----
    '/sepet': { ssr: false },
    '/odeme/**': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/siparis-takip': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirlama': { ssr: false },
  },

  // nuxt generate bağlantıları tararken seri bağlantılarındaki /arama?q=… sorgularını da ön üretmeye çalışıyor.
  // Arama sonuçları her istekte sunucuda üretilir (SSR); sorgu başına HTML üretmek anlamsız ve aynı önbellek
  // dosyasına eşzamanlı yazım Windows'ta EPERM hatası veriyor. Bu yüzden arama sayfası taramanın dışında tutulur.
  nitro: {
    prerender: {
      ignore: ['/arama'],
    },
  },
})
