# Marmara Çizgi Dükkan — Ön Yüz Klonu

Web Programlama dersi dönem projesi. **Yalnızca eğitim amaçlıdır; yayımlanmaz ve ticari kullanılmaz.**
Hedef sitenin logosu, ürün fotoğrafları ve metinleri kullanılmamıştır. Ürün kapakları, serilerin konusuna göre yapay zekâ yardımıyla kodla çizilen özgün
SVG görsellerdir (`server-api/src/utils/cover-art.ts`); tüm ürün verileri örnek veridir.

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
Diğer komutlar: `npm run build`, `npm run generate`, `npm run typecheck`, `npm run test:rules`.

### Firebase olmadan denemek (yerel emülatör)
Gerçek proje açmadan üyelik özellikleri denenebilir. **Java 21+** gerekir; üç ayrı terminalde:
```bash
npm run emulators         # Auth :9099, Firestore :8080, arayüz http://localhost:4000
npm run api
npm run dev:emulator      # .env yerine .env.emulator (gizli bilgi içermeyen demo değerler) kullanır
```
Dördüncü bir terminalde `npm run seed:emulator` test kullanıcısını, 3 örnek siparişi (hazırlanıyor, kargoda, teslim edildi),
bir adres, favori ve yorum oluşturur. Giriş bilgileri `.env.emulator` içindeki `TEST_USER_*` satırlarındadır.
Emülatör kapanınca veriler silinir. `npm run test:rules` güvenlik kuralı testlerini kendi emülatörüyle çalıştırır.

### Gerçek Firebase projesi
1. Firebase Console'da proje açın; **Authentication > E-posta/Şifre**'yi ve **Firestore Database**'i etkinleştirin.
2. Web uygulaması ekleyip yapılandırma değerlerini `.env` dosyasına yazın (`NUXT_PUBLIC_FIREBASE_USE_EMULATOR=false`).
3. Kuralları ve indeksleri yükleyin:
```bash
npx firebase login
npx firebase deploy --only firestore --project PROJE_KIMLIGI
```
   İndeksler birkaç dakikada hazır olur; o sürede sipariş listesi ve yorumlar hata verebilir.
4. İsteğe bağlı: `.env` içindeki `TEST_USER_*` satırlarını doldurup `npm run seed:firebase` ile test kullanıcısı ve örnek sipariş oluşturun.

Değerler eksikse site çalışır, yalnızca üyelik özellikleri kapalı kalır.

**Build notları**
- `npm run build` ve `npm run generate` sırasında **katalog API'si çalışıyor olmalıdır** (`npm run api`):
  SSG sayfaları (ör. SSS, Teslimat Koşulları) verilerini build anında API'den alıp HTML'e gömer.
- Üretim sunucusu (`node .output/server/index.mjs`) veya `nuxt preview` 3000 dışında bir portta açılırsa
  o adresi `.env` içindeki `CORS_ORIGIN` listesine ekleyin (ör. `CORS_ORIGIN=http://localhost:3000,http://localhost:3100`);
  aksi halde tarayıcı API isteklerini CORS nedeniyle engeller.

## Klasör yapısı
```
.
├── components/
│   ├── atoms/          # En küçük parçalar (Base* bileşenleri)
│   ├── molecules/      # Atom birleşimleri, yalnızca prop/emit
│   └── organisms/      # Bağımsız bölümler (Header, Footer, MiniCart ...)
├── layouts/            # Template katmanı: default, auth, checkout, account, info
├── pages/              # Rotalar (dosya tabanlı)
├── stores/             # Pinia: auth, cart, checkout, favorites, catalog, ui
├── composables/        # useApi, useImageUrl, useDebounce, useToast, useFormValidation, useProductListing, useFirebase, useAuth, useAuthReady, useAddresses, useOrders, useReviews
├── middleware/         # auth, guest, cart-not-empty
├── types/              # Merkezi TypeScript tipleri
├── utils/              # Saf yardımcı fonksiyonlar (fiyat biçimleme, kampanya durumu, etiket adları)
├── plugins/            # firebase.client.ts, sync-favorites.client.ts, sync-cart.client.ts
├── server-api/         # Express uygulaması + data/*.json
├── firebase/           # firestore.rules, firestore.indexes.json
├── scripts/            # seed-firebase.ts (test kullanıcısı)
├── tests/rules/        # Güvenlik kuralı testleri
├── docs/               # Kısa rapor (RAPOR.docx)
├── error.vue           # 404 / 500 hata sayfası (bir "page" sayılmaz)
├── nuxt.config.ts      # routeRules, runtimeConfig
├── AGENTS.md           # Yapay zeka ajanı kural dosyası
└── AI-LOG.md           # Yapay zeka kullanım günlüğü
```

## Bileşen envanteri (Atomic Design)
| Katman | Adet | Bileşenler |
|---|---|---|
| Atom | 18 | BaseButton, BaseLink, BaseInput, BaseTextarea, BaseCheckbox, BaseRadio, BaseSelect, BaseBadge, BaseTag, BaseRating, BasePrice, BaseSpinner, BaseSkeleton, BaseImage, BaseLogo, BaseIcon, BaseDivider, BaseNotice |
| Molecule | 31 | SearchBar, ProductPrice, ProductTagList, QuantitySelector, VariantSelector, ProductGallery, FormField, Breadcrumb, CartLineItem, PriceRow, StepIndicator, AddressCard, FilterGroup, PriceRangeFilter, SortSelect, Pagination, EmptyState, ErrorState, ToastItem, ReviewItem, NewsletterForm, AccordionItem, ModalDialog, DrawerPanel, GridToggle, TileCard, InstallmentTable, OrderCard, OrderTimeline, ShippingOption, FavoriteCard |
| Organism | 35 | AnnouncementBar, SiteHeader, SiteFooter, ProductCard, ProductGrid, ProductCarousel, HeroCarousel, FilterSidebar, MobileFilterDrawer, MiniCart, MobileMenu, LoginModal, QuickViewModal, AddedToCartModal, ScrollToTop, AddressFormModal, ToastContainer, CheckoutSummary, AccountSidebar, InfoSidebar, ProductListing, ProductInfo, ProductReviews, ProductShare, ContactForm, DealerForm, LoginForm, RegisterForm, PasswordResetForm, ProfileForm, ReviewForm, AddressBook, CheckoutPaymentForm, OrderDetail, ConfirmDialog |
| Template (layout) | 5 | default, auth, checkout (adım göstergeli), account (yan menülü), info |

**Pinia store (6):** ui, cart, checkout, favorites, catalog, auth ·
**Composable (12):** useApi, useImageUrl, useDebounce, useToast, useFormValidation, useProductListing, useFirebase, useAuth, useAuthReady, useAddresses, useOrders, useReviews ·
**Middleware (3):** auth, guest, cart-not-empty

## Firebase
| Koleksiyon | İçerik | Okuma | Yazma |
|---|---|---|---|
| `users/{uid}` | Profil | Sahibi | Sahibi (silinemez) |
| `users/{uid}/addresses/{id}` | Adresler | Sahibi | Sahibi |
| `users/{uid}/favorites/{productId}` | Favoriler | Sahibi | Sahibi |
| `carts/{uid}` | Sepet (misafirde yalnızca tarayıcıda) | Sahibi | Sahibi |
| `orders/{id}` | Siparişler (simülasyon) | Sahibi | Sahibi oluşturur; yalnızca "hazırlanıyor" iken iptal eder |
| `reviews/{productId_uid}` | Üye yorumları (ürün başına 1) | Herkes | Üye kendi adıyla yazar, kendi yorumunu siler |

Kurallar alan türlerini ve uzunluklarını da doğrular (`firebase/firestore.rules`). Sunucu tarafı (Cloud Functions)
olmadığı için sipariş tutarı istemciden gelir; gerçek bir mağazada sunucuda hesaplanmalıdır.

## Render stratejisi (sayfa → mod)
| Rota | Mod | Gerekçe | Durum |
|---|---|---|---|
| `/` | SSR | SEO + ilk yükleme hızı; vitrin sık değişir | ✅ |
| `/kategoriler`, `/kategori/[slug]` | SSR | Listeleme SEO için önemli; filtre/sıralama/sayfa URL sorgusunda | ✅ |
| `/urun/[slug]` | SSR | Ürün sayfaları arama motorlarında indekslenmeli (+ JSON-LD) | ✅ |
| `/arama` | SSR | Paylaşılabilir arama URL'leri (`noindex`) | ✅ |
| `/markalar`, `/marka/[slug]` | SSR | Marka/seri sayfaları SEO | ✅ |
| `/kampanyalar`, `/kampanya/[slug]` | SSR | Kampanyalar sık değişir | ✅ |
| `/yeni-urunler` | SSR | İçerik sık değişir | ✅ |
| `/hakkimizda`, `/sss`, `/iletisim`, `/kvkk`, `/iade-ve-degisim`, `/kullanim-kosullari`, `/teslimat-kosullari`, `/satis-sozlesmesi`, `/bayi-basvuru` | SSG (prerender) | İçerik nadiren değişir; build sırasında HTML üretilir | ✅ |
| `/sepet`, `/odeme/*`, `/siparis-onay/[id]` | CSR | Kullanıcıya özel, SEO gerekmez | ✅ |
| `/hesabim/*` | CSR | Giriş gerektirir | ✅ |
| `/giris`, `/kayit`, `/sifre-sifirlama` | CSR | Firebase Auth istemci tarafında; SEO gerekmez | ✅ |
| `/siparis-takip` | CSR | Siparişler istemciden okunur | ✅ |

API'ye ulaşılamazsa dinamik SSR sayfaları (ürün, kategori, marka, kampanya) hata kutusunu **HTTP 503** ile döndürür;
olmayan kayıt veya adres **HTTP 404** ile `error.vue`'yu gösterir.

## Katalog API'si (Express + yerel JSON)
`server-api/` altında kendi yazdığımız Express 5 sunucusu (json-server vb. hazır araç kullanılmadı).
Veri `server-api/data/*.json` dosyalarındadır: **205 ürün, 46 kategori (4 ana + 42 alt; hedef sitedeki gibi Özel Ürünler 4, Çizgi Romanlar 13, Manga ve Manhwa 23, Setler 2), 10 marka, 4 kampanya, 4 banner, 12 SSS, 1539 örnek yorum**.
Ürünlerin `rating` ve `reviewCount` alanları örnek yorumlardan hesaplanır (her zaman tutarlı).
Tüm ad ve metinler kurgusaldır; veri `npm run api:seed` ile sabit tohumlu üreteçten yeniden üretilebilir.

Yanıt biçimi: `{ success: true, data }`, sayfalı uçlarda ek olarak `meta: { page, limit, total, totalPages }` (ürün listeleme ve aramada ayrıca filtre panelindeki marka sayıları için `facets: { brands: { [markaSlug]: adet } }`),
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
| 17 | `/api/images/:kind/:id` | Kodla çizilen özgün SVG görseller (kapak, banner, marka, kategori) |
| 18 | `/api/products/:slug/reviews` | Ürünün örnek yorumları — **sıralama** (`sort=yeni\|puan-yuksek\|puan-dusuk`), **sayfalama** (`page`, `limit` 1–20) |

Yükleme ekranlarını denemek için `.env` içine `API_DELAY_MS=800` yazılabilir.

## Sayfa listesi
Şu an **34 sayfa dosyası** var: **10 SSR + 9 SSG + 15 CSR**. 6'sı dinamik rotadır. `error.vue` sayfa sayılmaz.

| # | Rota | Dosya | Mod | İşlev |
|---|---|---|---|---|
| 1 | `/` | `pages/index.vue` | SSR | Slider, ürün şeritleri, kampanya ve kategori vitrini |
| 2 | `/kategoriler` | `pages/kategoriler.vue` | SSR | Ana kategoriler ve alt kategoriler |
| 3 | `/kategori/[slug]` | `pages/kategori/[slug].vue` | SSR | Filtre (marka, fiyat, etiket, stok), sıralama, sayfalama, 3/4 sütun |
| 4 | `/urun/[slug]` | `pages/urun/[slug].vue` | SSR | Galeri, kapak türü, adet, sepet, favori; 5 sekme (Açıklama, Ödeme Seçenekleri, Yorumlar, Tavsiye Et, Teslimat); benzer ürünler |
| 5 | `/arama` | `pages/arama.vue` | SSR | Arama sonuçları + aynı filtre/sıralama/sayfalama |
| 6 | `/yeni-urunler` | `pages/yeni-urunler.vue` | SSR | "Yeni" etiketli ürünler |
| 7 | `/markalar` | `pages/markalar.vue` | SSR | Harf dizinli marka listesi |
| 8 | `/marka/[slug]` | `pages/marka/[slug].vue` | SSR | Markanın ürünleri (filtreli) |
| 9 | `/kampanyalar` | `pages/kampanyalar.vue` | SSR | Aktif / yakında / bitmiş kampanyalar, kalan gün |
| 10 | `/kampanya/[slug]` | `pages/kampanya/[slug].vue` | SSR | Kampanya banner'ı, tarihleri ve ürünleri |
| 11 | `/hakkimizda` | `pages/hakkimizda.vue` | SSG | Proje / mağaza tanıtımı |
| 12 | `/sss` | `pages/sss.vue` | SSG | API'den gelen SSS; konu sekmesi + arama |
| 13 | `/iletisim` | `pages/iletisim.vue` | SSG | Örnek iletişim bilgileri + doğrulamalı iletişim formu (simülasyon) |
| 14 | `/teslimat-kosullari` | `pages/teslimat-kosullari.vue` | SSG | API'den kargo seçenekleri tablosu |
| 15 | `/iade-ve-degisim` | `pages/iade-ve-degisim.vue` | SSG | Örnek iade politikası |
| 16 | `/satis-sozlesmesi` | `pages/satis-sozlesmesi.vue` | SSG | Örnek mesafeli satış sözleşmesi |
| 17 | `/kvkk` | `pages/kvkk.vue` | SSG | Örnek aydınlatma metni |
| 18 | `/kullanim-kosullari` | `pages/kullanim-kosullari.vue` | SSG | Örnek kullanım koşulları |
| 19 | `/bayi-basvuru` | `pages/bayi-basvuru.vue` | SSG | Doğrulamalı bayi başvuru formu (simülasyon) |
| 20 | `/giris` | `pages/giris.vue` | CSR | Giriş; `?redirect=` ile geldiği sayfaya döner (yalnızca site içi) |
| 21 | `/kayit` | `pages/kayit.vue` | CSR | Üye olma |
| 22 | `/sifre-sifirlama` | `pages/sifre-sifirlama.vue` | CSR | Sıfırlama e-postası isteme |
| 23 | `/hesabim/profil` | `pages/hesabim/profil.vue` | CSR | Profil bilgileri (giriş gerekir) |
| 24 | `/sepet` | `pages/sepet.vue` | CSR | Adet değiştirme, silme, ücretsiz kargo bilgisi, özet |
| 25 | `/odeme/adres` | `pages/odeme/adres.vue` | CSR | 1/3: teslimat ve fatura adresi |
| 26 | `/odeme/kargo` | `pages/odeme/kargo.vue` | CSR | 2/3: kargo yöntemi |
| 27 | `/odeme/odeme` | `pages/odeme/odeme.vue` | CSR | 3/3: ödeme simülasyonu (kart, havale, kapıda), taksit |
| 28 | `/siparis-onay/[id]` | `pages/siparis-onay/[id].vue` | CSR | Sipariş onayı |
| 29 | `/siparis-takip` | `pages/siparis-takip.vue` | CSR | Sipariş numarasıyla durum sorgulama (giriş gerekir) |
| 30 | `/hesabim/siparislerim` | `pages/hesabim/siparislerim/index.vue` | CSR | Sipariş listesi |
| 31 | `/hesabim/siparislerim/[id]` | `pages/hesabim/siparislerim/[id].vue` | CSR | Sipariş detayı ve iptal |
| 32 | `/hesabim/adreslerim` | `pages/hesabim/adreslerim.vue` | CSR | Adres ekleme, düzenleme, silme |
| 33 | `/hesabim/favorilerim` | `pages/hesabim/favorilerim.vue` | CSR | Favoriler |
| 34 | `/hesabim/yorumlarim` | `pages/hesabim/yorumlarim.vue` | CSR | Yazılan yorumlar ve silme |

Hukuki sayfalar ve teslimat koşulları **eğitim amaçlı örnek metinlerdir**; gerçek bir şirketin onaylı sözleşmesi
değildir ve sayfanın başında bu açıkça yazar. İletişim bilgileri uydurmadır (`.test` alan adı).

## Doğrulama durumu
- `npm run typecheck`: hata yok. Kodda `any`, `@ts-ignore` veya `@ts-nocheck` yok.
- `nuxt build` (API çalışırken): başarılı; 9 SSG sayfası prerender edildi. Production sunucusunda 11 rota doğru
  durum koduyla geldi (200 / 404), hata yığını sızmadı; 11 istemci gezintisinde JS hatası ve hidrasyon uyarısı yok.
- `nuxt generate` (API çalışırken): başarılı; 573 rota (294 HTML + payload), 205 ürün sayfasının hepsi üretildi.
  Arama sonuçları (`/arama?q=…`) sorguya bağlı SSR sayfası olduğundan ön üretim taramasının dışında tutulur (`nitro.prerender.ignore`).
- Build çıktısında bir Nitro uyarısı var (`cache-driver.js ... treating it as an external dependency`).
  Nuxt'un kendi iç dosyasıyla ilgili; build ve çalışan sunucu etkilenmedi.

- `npm run test:rules`: 21 testin 21'i geçti (izin verilen ve reddedilen durumlar).
- Üyelik akışlarının tamamı Firebase Emulator ile denendi. **Gerçek Firebase projesinde** (geliştirme sunucusuyla) kurallar ve indeksler yüklendi;
  giriş, hesap sayfaları, sepetin hesaptan geri gelmesi, havale ile sipariş ve sipariş iptali denendi. Giriş yapmadan
  `users`, `carts` ve `orders` okuma istekleri reddedildi. Kayıt ve şifre sıfırlama e-postası gerçek projede denenmedi.

- **Temiz kurulum:** depo ayrı bir klasöre klonlandı; `npm install`, `nuxt build` ve `nuxt generate` hatasız tamamlandı (294 HTML).
- Mobil (375 px), tablet (768 px) ve masaüstü (1280 px) genişliklerinde denendi; gezilen sayfalarda yatay taşma yok.

## Bilinen eksikler
_Bu liste her adımda güncellenir; tamamlanmamış hiçbir özellik tamamlanmış gösterilmez._
- **Sipariş durumu kendiliğinden ilerlemez:** yönetim paneli veya gerçek kargo yok; sipariş "Hazırlanıyor" kalır ya da üye iptal eder.
  "Kargoda" ve "Teslim Edildi" görünümleri yalnızca emülatördeki örnek siparişlerle görülebilir.
- **Stok düşmez:** sipariş verilince Express'teki ürün stoğu değişmez (simülasyon).
- **Ödeme sırasında sayfa yenilenirse** adres adımına dönülür; seçimler bilerek yalnızca bellekte tutulur.
- **Misafir siparişi yok:** ödeme ve sipariş takip için giriş gerekir.
- **Üye yorumları** ürünün yıldız ortalamasına ve yorum sayısına katılmaz (o sayılar Express'teki örnek veriden gelir).
- **Araç sürümü:** `firebase-tools` 16 Java 25 istediği için 15 sürümü kullanılıyor.
- **Geliştirme modu:** Vue Transition `_leaveCb` hatası, açık sayfanın dosyası düzenlenirken (HMR) konsolda
  görüldü. Temiz yüklemede, istemci gezintilerinde ve production build'de tekrarlanmadı.
