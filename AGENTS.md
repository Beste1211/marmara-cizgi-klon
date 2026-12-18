# AGENTS.md — Yapay Zeka Ajanı Kural Dosyası

Bu dosya, bu repoda çalışan her yapay zeka kodlama ajanı (Claude Code, Cursor, Copilot, Codex vb.)
için bağlayıcı kurallardır. Ajan, kod üretmeden önce bu dosyayı okumalıdır.

## Proje
Marmara Çizgi Dükkan (https://dukkan.marmaracizgi.com.tr/) ön yüz klonu.
Yalnızca eğitim amaçlıdır; yayımlanmaz, ticari kullanılmaz.

## Teknoloji yığını (değiştirilemez)
- **Nuxt 3** (Nuxt 4'e geçilmez), **Vue 3 Composition API**
- **TypeScript** — `strict: true`
- **Pinia** — global durum
- **Express** — `server-api/` altında, kendi yazdığımız katalog API'si (port 3001), veri `server-api/data/*.json`
- **Firebase** — Authentication (e-posta/şifre) + Cloud Firestore, yalnızca kullanıcıya özel veri
- Stil: düz CSS + `assets/css/main.css` içindeki CSS değişkenleri (design tokens). UI kütüphanesi eklenmez.

## Atomic Design kuralları
| Katman | Klasör | Kural |
|---|---|---|
| Atom | `components/atoms/` | Tek sorumlu. Başka bileşen import etmez. Store / API / composable çağrısı YOK. |
| Molecule | `components/molecules/` | Yalnızca atomlardan oluşur. Sadece prop + emit. Store'a erişmez. |
| Organism | `components/organisms/` | Atom + molecule kullanır. Gerekirse store / composable kullanabilir. |
| Template | `layouts/` | Veri içermez; yalnızca yerleşim ve `<slot />`. |
| Page | `pages/` | Rotaya karşılık gelir; veriyi `useAsyncData` / `useFetch` ile çeker, organism'leri birleştirir. |

**Bağımlılık yönü yalnızca yukarı doğrudur:** atom → molecule'ü, molecule → organism'i import edemez.

Ek kararlar:
- Çerçeve bileşenleri (`NuxtLink`, `Teleport`, `Transition`) proje bileşeni sayılmaz; atomlarda kullanılabilir.
- Bir molecule'ün başka bir molecule'e ihtiyacı varsa import etmez, **slot** açar
  (ör. `CartLineItem` adet kontrolünü `#quantity` slot'u ile alır; organism `QuantitySelector`'ı yerleştirir).
- Organism başka bir organism'i kullanabilir (aynı katman), ör. `ProductGrid` → `ProductCard`.
- Teleport hedefi her zaman `#teleports` (Nuxt'un SSR destekli hedefi); `body` kullanılmaz.
- `localStorage` yalnızca `onMounted` içinde okunur (hidrasyon uyumu).

## İsimlendirme
- Atom: `Base*` önekli (`BaseButton.vue`, `BaseInput.vue`, `BaseBadge.vue`).
- Molecule ve organism: PascalCase, ne yaptığını anlatan isim (`SearchBar.vue`, `ProductCard.vue`, `SiteHeader.vue`).
- Composable: `useXxx.ts` (`useCart.ts`). Store: `stores/xxx.ts`, `useXxxStore` export eder.
- Rotalar Türkçe ve küçük harf, tireli: `/kategori/[slug]`, `/hesabim/siparislerim`.
- Arayüz metinleri Türkçe; kod tanımlayıcıları İngilizce.

## TypeScript kuralları
- Her bileşen `<script setup lang="ts">` ile yazılır. **Options API kullanılmaz.**
- **Açık `any` yasak.** Bilinmeyen veri için `unknown` + daraltma kullanılır.
- Tüm paylaşılan tipler `types/` klasöründe; bileşen içinde tip tekrar tanımlanmaz.
- Prop'lar `defineProps<{ ... }>()`, emit'ler `defineEmits<{ ... }>()` ile tiplenir.
- API çağrıları `ApiResponse<T>` / `PaginatedResponse<T>` ile tiplenir.

## Render modları
Her yeni sayfa için `nuxt.config.ts > routeRules` güncellenir ve README'deki tablo eklenir.
SSR: katalog sayfaları · SSG (prerender): bilgilendirme sayfaları · CSR (`ssr: false`): sepet, ödeme, hesap.

## Her veri çeken sayfada zorunlu
- Yükleme durumu (skeleton / spinner), hata durumu, boş durum.
- Herkese açık sayfalarda `useSeoMeta` (title, description, og:title, og:description).

## YAPILMAMASI GEREKENLER
- ❌ Hedef sitenin logosu, ürün fotoğrafı veya metnini kopyalamak — yer tutucu görsel ve örnek veri kullan.
- ❌ Hedef sitenin gerçek API'lerine istek atmak / scraping.
- ❌ `json-server` veya benzeri hazır sahte API araçları.
- ❌ API anahtarı, Firebase yapılandırması ya da kişisel veriyi koda, commit'e veya ajan bağlamına koymak. Bunlar yalnızca `.env` içinde.
- ❌ Gerçek ödeme, kargo, stok entegrasyonu — hepsi simüle edilir.
- ❌ `any`, `// @ts-ignore`, Options API.
- ❌ Atom/molecule içinde store veya `$fetch` kullanmak.
- ❌ Test edilmemiş kodu commit etmek; tek seferde devasa commit.
- ❌ Var olmayan paket / API uydurmak — emin değilsen dokümantasyonu kontrol et.

## Çalışma şekli
1. Büyük özelliklerde önce plan yaz, onay al, sonra kodla.
2. Her değişiklikten sonra `npm run typecheck` ve ilgili sayfayı tarayıcıda kontrol et (konsol temiz olmalı).
3. Küçük, anlamlı commit'ler (Türkçe, emir kipinde: "Sepet store'unu ekle").
4. Önemli her ajan oturumu `AI-LOG.md`'ye kaydedilir.
