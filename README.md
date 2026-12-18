# Marmara Çizgi Dükkan — Ön Yüz Klonu

Web Programlama dersi dönem projesi. **Yalnızca eğitim amaçlıdır; yayımlanmaz ve ticari kullanılmaz.**
Hedef sitenin logosu, ürün fotoğrafları ve metinleri kullanılmamıştır; tüm görseller yer tutucu,
tüm ürün verileri örnek veridir.

## Hedef site ve seçim gerekçesi
- **Site:** Marmara Çizgi Dükkan — https://dukkan.marmaracizgi.com.tr/
- **Gerekçe:** Türkiye'nin çizgi roman / manga yayınevlerinden birinin online mağazası. Kategori,
  marka (yayın serisi), kampanya, set ürünleri, varyant (kapak türleri), hızlı önizleme, mini sepet,
  üyelik ve sipariş takibi gibi bir e-ticaret sitesinin tüm temel parçalarını içeriyor ve
  15'ten fazla sayfaya karşılık geliyor.

## Teknoloji yığını
Nuxt 3 · Vue 3 (Composition API, `<script setup lang="ts">`) · TypeScript (strict) · Pinia ·
Express (yerel JSON API) · Firebase Authentication + Firestore · Atomic Design

## Kurulum ve çalıştırma
```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env  — sonra Firebase değerlerini girin
npm run api               # Express katalog API'si: http://localhost:3001/api
npm run dev               # Nuxt: http://localhost:3000   (ayrı terminalde)
```
Diğer komutlar: `npm run build`, `npm run generate`, `npm run typecheck`.

## Klasör yapısı
```
.
├── components/
│   ├── atoms/          # En küçük parçalar (Base* bileşenleri)
│   ├── molecules/      # Atom birleşimleri, yalnızca prop/emit
│   └── organisms/      # Bağımsız bölümler (Header, Footer, MiniCart ...)
├── layouts/            # Template katmanı: default, auth, checkout, account, info
├── pages/              # Rotalar (dosya tabanlı)
├── stores/             # Pinia: auth, cart, favorites, catalog, ui
├── composables/        # useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast
├── middleware/         # auth, guest, cart-not-empty
├── types/              # Merkezi TypeScript tipleri
├── utils/              # Saf yardımcı fonksiyonlar (fiyat biçimleme vb.)
├── plugins/            # firebase.client.ts
├── server-api/         # Express uygulaması + data/*.json
├── firebase/           # firestore.rules
├── nuxt.config.ts      # routeRules, runtimeConfig
├── AGENTS.md           # Yapay zeka ajanı kural dosyası
└── AI-LOG.md           # Yapay zeka kullanım günlüğü
```

## Render stratejisi (sayfa → mod)
| Rota | Mod | Gerekçe |
|---|---|---|
| `/` | SSR | SEO + ilk yükleme hızı; vitrin sık değişir |
| `/kategori/[slug]` | SSR | Listeleme SEO için önemli; filtre/sıralama sorgu parametreli |
| `/urun/[slug]` | SSR | Ürün sayfaları arama motorlarında indekslenmeli |
| `/arama` | SSR | Paylaşılabilir arama URL'leri |
| `/marka/[slug]`, `/markalar` | SSR | Marka/seri sayfaları SEO |
| `/kampanyalar`, `/kampanya/[slug]` | SSR | Kampanyalar sık değişir |
| `/yeni-urunler` | SSR | İçerik sık değişir |
| `/hakkimizda`, `/sss`, `/iletisim`, `/kvkk`, `/iade-ve-degisim`, `/kullanim-kosullari`, `/teslimat-kosullari`, `/satis-sozlesmesi` | SSG (prerender) | İçerik nadiren değişir; build sırasında HTML üretilir |
| `/sepet`, `/odeme/*`, `/siparis-onay/[id]` | CSR | Kullanıcıya özel, SEO gerekmez |
| `/hesabim/*` | CSR | Giriş gerektirir |
| `/giris`, `/kayit`, `/sifre-sifirlama`, `/siparis-takip` | CSR | Firebase Auth istemci tarafında; SEO gerekmez |

## Sayfa listesi
_(Sayfalar eklendikçe güncellenecek.)_

## Bilinen eksikler
_(Teslimden önce doldurulacak.)_
