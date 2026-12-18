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
├── stores/             # Pinia: auth, cart, favorites, catalog, ui
├── composables/        # useApi, useImageUrl, useDebounce, useToast, useFormValidation, useAuth, useProductListing
├── middleware/         # (henüz boş) Firebase adımında: auth, guest, cart-not-empty
├── types/              # Merkezi TypeScript tipleri
├── utils/              # Saf yardımcı fonksiyonlar (fiyat biçimleme, kampanya durumu, etiket adları)
├── plugins/            # (henüz boş) Firebase adımında: firebase.client.ts
├── server-api/         # Express uygulaması + data/*.json
├── firebase/           # (henüz yok) Firebase adımında: firestore.rules
├── error.vue           # 404 / 500 hata sayfası (bir "page" sayılmaz)
├── nuxt.config.ts      # routeRules, runtimeConfig
├── AGENTS.md           # Yapay zeka ajanı kural dosyası
└── AI-LOG.md           # Yapay zeka kullanım günlüğü
```

## Bileşen envanteri (Atomic Design)
| Katman | Adet | Bileşenler |
|---|---|---|
| Atom | 18 | BaseButton, BaseLink, BaseInput, BaseTextarea, BaseCheckbox, BaseRadio, BaseSelect, BaseBadge, BaseTag, BaseRating, BasePrice, BaseSpinner, BaseSkeleton, BaseImage, BaseLogo, BaseIcon, BaseDivider, BaseNotice |
| Molecule | 28 | SearchBar, ProductPrice, ProductTagList, QuantitySelector, VariantSelector, ProductGallery, FormField, Breadcrumb, CartLineItem, PriceRow, StepIndicator, AddressCard, FilterGroup, PriceRangeFilter, SortSelect, Pagination, EmptyState, ErrorState, ToastItem, ReviewItem, NewsletterForm, AccordionItem, ModalDialog, DrawerPanel, GridToggle, TileCard, TabGroup, InstallmentTable |
| Organism | 24 | AnnouncementBar, SiteHeader, SiteFooter, ProductCard, ProductGrid, ProductCarousel, HeroCarousel, FilterSidebar, MobileFilterDrawer, MiniCart, MobileMenu, LoginModal, QuickViewModal, AddressFormModal, ToastContainer, CheckoutSummary, AccountSidebar, InfoSidebar, ProductListing, ProductInfo, ProductReviews, ProductShare, ContactForm, DealerForm |
| Template (layout) | 5 | default, auth, checkout (adım göstergeli), account (yan menülü), info |

**Pinia store (5):** ui, cart, favorites, catalog, auth ·
**Composable (7):** useApi, useImageUrl, useDebounce, useToast, useFormValidation, useAuth (Firebase adımında tamamlanacak), useProductListing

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
| `/sepet`, `/odeme/*`, `/siparis-onay/[id]` | CSR | Kullanıcıya özel, SEO gerekmez | ⏳ routeRules hazır, sayfalar yazılmadı |
| `/hesabim/*` | CSR | Giriş gerektirir | ⏳ routeRules hazır, sayfalar yazılmadı |
| `/giris`, `/kayit`, `/sifre-sifirlama`, `/siparis-takip` | CSR | Firebase Auth istemci tarafında; SEO gerekmez | ⏳ routeRules hazır, sayfalar yazılmadı |

API'ye ulaşılamazsa dinamik SSR sayfaları (ürün, kategori, marka, kampanya) hata kutusunu **HTTP 503** ile döndürür;
olmayan kayıt veya adres **HTTP 404** ile `error.vue`'yu gösterir.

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
Şu an **19 sayfa dosyası** var: **10 SSR + 9 SSG + 0 CSR**. 4'ü dinamik rotadır. `error.vue` sayfa sayılmaz.
CSR sayfaları (sepet, ödeme, hesap, giriş/kayıt) sonraki adımda eklenecek.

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

Hukuki sayfalar ve teslimat koşulları **eğitim amaçlı örnek metinlerdir**; gerçek bir şirketin onaylı sözleşmesi
değildir ve sayfanın başında bu açıkça yazar. İletişim bilgileri uydurmadır (`.test` alan adı).

## Doğrulama durumu
- `npm run typecheck`: hata yok. Kodda `any`, `@ts-ignore` veya `@ts-nocheck` yok.
- `nuxt build` (API çalışırken): başarılı; 9 SSG sayfası prerender edildi. Production sunucusunda 11 rota doğru
  durum koduyla geldi (200 / 404), hata yığını sızmadı; 11 istemci gezintisinde JS hatası ve hidrasyon uyarısı yok.
- `nuxt generate` (API çalışırken): başarılı; 354 rota (177 HTML + payload), 131 ürün sayfasının hepsi üretildi.
- Build çıktısında bir Nitro uyarısı var (`cache-driver.js ... treating it as an external dependency`).
  Nuxt'un kendi iç dosyasıyla ilgili; build ve çalışan sunucu etkilenmedi.

## Bilinen eksikler
_Bu liste her adımda güncellenir; tamamlanmamış hiçbir özellik tamamlanmış gösterilmez._
- **CSR sayfaları yok:** sepet, ödeme, sipariş onayı, hesabım, giriş, kayıt, şifre sıfırlama, sipariş takip.
  routeRules tanımlı ama sayfalar yazılmadı. Header'daki "Favorilerim" ve "Kargo Takip" bağlantıları şimdilik 404 veriyor.
- **Firebase yok:** `plugins/firebase.client.ts`, Firestore koleksiyonları, güvenlik kuralları ve middleware
  (auth, guest, cart-not-empty) henüz yazılmadı. `useAuth` şimdilik taslak. Ürün sayfasındaki "Yorum Yaz"
  yalnızca giriş penceresini açıyor; yorum kaydetme Firebase adımında gelecek.
- **Formlar:** PDF'in istediği 4 formdan bu adımda 2'si (İletişim, Bayi Başvuru) bitti. Giriş/kayıt formu ve
  adres/ödeme formları CSR adımında tamamlanacak.
- **Bilinen görsel kusur:** toast bildirimi mini sepet açıkken sepet başlığının üstüne biniyor.
- **Geliştirme modu:** Vue Transition `_leaveCb` hatası, açık sayfanın dosyası düzenlenirken (HMR) konsolda
  görüldü. Temiz yüklemede, istemci gezintilerinde ve production build'de tekrarlanmadı.
