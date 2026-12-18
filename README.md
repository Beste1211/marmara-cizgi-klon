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

## Bileşen envanteri (Atomic Design)
| Katman | Adet | Bileşenler |
|---|---|---|
| Atom | 17 | BaseButton, BaseLink, BaseInput, BaseTextarea, BaseCheckbox, BaseRadio, BaseSelect, BaseBadge, BaseTag, BaseRating, BasePrice, BaseSpinner, BaseSkeleton, BaseImage, BaseLogo, BaseIcon, BaseDivider |
| Molecule | 24 | SearchBar, ProductPrice, ProductTagList, QuantitySelector, VariantSelector, ProductGallery, FormField, Breadcrumb, CartLineItem, PriceRow, StepIndicator, AddressCard, FilterGroup, PriceRangeFilter, SortSelect, Pagination, EmptyState, ErrorState, ToastItem, ReviewItem, NewsletterForm, AccordionItem, ModalDialog, DrawerPanel |
| Organism | 18 | AnnouncementBar, SiteHeader, SiteFooter, ProductCard, ProductGrid, ProductCarousel, HeroCarousel, FilterSidebar, MobileFilterDrawer, MiniCart, MobileMenu, LoginModal, QuickViewModal, AddressFormModal, ToastContainer, CheckoutSummary, AccountSidebar, InfoSidebar |
| Template (layout) | 5 | default, auth, checkout (adım göstergeli), account (yan menülü), info |

**Pinia store (5):** ui, cart, favorites, catalog, auth ·
**Composable (6):** useApi, useImageUrl, useDebounce, useToast, useFormValidation, useAuth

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

## Katalog API'si (Express + yerel JSON)
`server-api/` altında kendi yazdığımız Express 5 sunucusu (json-server vb. hazır araç kullanılmadı).
Veri `server-api/data/*.json` dosyalarındadır: **131 ürün, 15 kategori, 10 marka, 4 kampanya, 4 banner, 12 SSS, 965 örnek yorum**.
Ürünlerin `rating` ve `reviewCount` alanları örnek yorumlardan hesaplanır (her zaman tutarlı).
Tüm ad ve metinler kurgusaldır; veri `npm run api:seed` ile sabit tohumlu üreteçten yeniden üretilebilir.

Yanıt biçimi: `{ success: true, data }`, sayfalı uçlarda ek olarak `meta: { page, limit, total, totalPages }`,
hatada `{ success: false, error: { code, message } }` (400 geçersiz parametre, 404 bulunamadı, 500 sunucu hatası).

| # | Uç (GET) | Açıklama |
|---|---|---|
| 1 | `/api/products` | Ürün listesi — **filtre** (`category`, `brand`, `campaign`, `minPrice`, `maxPrice`, `tag`, `inStock`, `q`), **sıralama** (`sort`), **sayfalama** (`page`, `limit`) |
| 2 | `/api/products/:slug` | Ürün detayı |
| 3 | `/api/products/:slug/related` | Benzer ürünler (aynı seri, sonra aynı kategori) |
| 4 | `/api/categories` | Kategoriler (`?root=true` yalnızca ana kategoriler) |
| 5 | `/api/categories/:slug` | Kategori + üst + alt kategoriler |
| 6 | `/api/brands` | Markalar |
| 7 | `/api/brands/:slug` | Marka detayı |
| 8 | `/api/campaigns` | Kampanyalar (`?active=true`) |
| 9 | `/api/campaigns/:slug` | Kampanya detayı |
| 10 | `/api/banners` | Ana sayfa slider |
| 11 | `/api/home` | Ana sayfa ürün şeritleri |
| 12 | `/api/search` | Arama — `q` zorunlu; `/products` ile aynı **filtre/sıralama/sayfalama** |
| 13 | `/api/search/suggestions` | Arama kutusu önerileri (en fazla 8) |
| 14 | `/api/shipping-methods` | Kargo seçenekleri (simülasyon) |
| 15 | `/api/faq` | SSS (`?group=Kargo`) |
| 16 | `/api/health` | Sağlık kontrolü |
| 17 | `/api/images/:kind/:id` | Yer tutucu SVG görseller (kapak, banner, marka, kategori) |
| 18 | `/api/products/:slug/reviews` | Ürünün örnek yorumları — **sıralama** (`sort=yeni\|puan-yuksek\|puan-dusuk`), **sayfalama** (`page`, `limit` 1–20) |

Yükleme ekranlarını denemek için `.env` içine `API_DELAY_MS=800` yazılabilir.

## Sayfa listesi
_(Sayfalar eklendikçe güncellenecek.)_

## Bilinen eksikler
_(Teslimden önce doldurulacak.)_
