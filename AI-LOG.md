# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu günlükte projede kullanılan yapay zeka araçları, önemli istemler, çıktının değerlendirmesi
ve elle yapılan düzeltmeler kaydedilir. (Hedef: en az 10 anlamlı kayıt.)

| Alan | Açıklama |
|---|---|
| Araç | Kullanılan ajan / sohbet aracı |
| İstem | Verilen önemli istem (özet) |
| Çıktı | Ajanın ürettiği şey |
| Değerlendirme | Doğru / eksik / hatalı yönler |
| Düzeltme | Elle veya yeniden istemle yapılan düzeltmeler |

---

## #1 — Gereksinim analizi ve hedef site envanteri
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "Proje gereksinimleri PDF'ini incele, Marmara Çizgi Dükkan için adım adım ödevi tamamlayalım; PDF'e %100 uyumlu olmalı."
- **Çıktı:** PDF'in özeti; hedef sitenin (dukkan.marmaracizgi.com.tr) ana sayfası tarayıcıda incelenerek sayfa envanteri (SSR 9 / SSG 8 / CSR 11+), layout listesi, modal/çekmece listesi ve 7 adımlı yol haritası.
- **Değerlendirme:** Envanter PDF'teki zorunlu sayfa listesini ve sitenin footer'ındaki ek sayfaları (Teslimat Koşulları, Satış Sözleşmesi, Sipariş Takibi, Bayi Başvuru) kapsıyor.
- **Düzeltme:** Ajan önce `marmaracizgi.com` adresini denedi, alan adı çözülmedi; doğru adres (`dukkan.marmaracizgi.com.tr`) tarafımdan verildi.

## #2 — Nuxt 3 iskeleti, tipler ve kural dosyaları
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "1. adım: Nuxt 3 iskeleti, klasör yapısı, tipler, AGENTS.md ve AI-LOG.md."
- **Çıktı:** `package.json`, `nuxt.config.ts` (routeRules ile render dağılımı, runtimeConfig), `tsconfig.json` (strict), `types/` (25+ tip/arayüz), Atomic Design klasörleri, `AGENTS.md`, `.env.example`, `README.md` taslağı.
- **Değerlendirme:** `npm install` en güncel TypeScript'i (7.x) kurdu; `vue-tsc` 2.x ile uyumluluk riski olduğu için sürüm kontrol edildi.
- **Düzeltme:** TypeScript `~5.9` sürümüne sabitlendi. Nuxt sürümü PDF gereği `^3` olarak sabitlendi (Nuxt 4 kurulmadı).

## #3 — Örnek katalog verisi üreteci
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "En az 100 ürün, 10 kategori, 8 marka; hedef sitenin metinlerini kopyalamadan kurgusal örnek veri üret."
- **Çıktı:** `server-api/scripts/generate-data.ts` — sabit tohumlu (mulberry32) üreteç; 22 kurgusal seri, kutulu setler, imzalı ve varyant ürünler. Sonuç: 131 ürün, 15 kategori, 10 marka, 4 kampanya, 4 banner, 12 SSS.
- **Değerlendirme:** Veriyi elle yazmak yerine üreteç kullanmak, veriyi tekrar üretilebilir ve savunmada açıklanabilir kılıyor. Hedef sitedeki gerçek ürün adları (lisanslı seriler) bilerek kullanılmadı.
- **Düzeltme:** `a ?? b < c ? x : y` ifadesinde operatör önceliği okunaksızdı; ayrı bir değişkene bölündü.

## #4 — Express katalog API'si
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "Express ile en az 12 GET ucu; en az 2 uçta filtre/sıralama/sayfalama; tutarlı hata kodları; CORS; tipli yanıtlar."
- **Çıktı:** `server-api/src/` — 16 JSON ucu + yer tutucu SVG görsel ucu; `/products` ve `/search` filtre/sıralama/sayfalama destekliyor; `ApiResponse<T>` / `PaginatedResponse<T>` / `ApiError` zarfları; `HttpError` + merkezi hata yakalayıcı.
- **Değerlendirme:** 25 istek elle test edildi (geçerli istekler 200; geçersiz sıralama ve sayfa 400; olmayan ürün, kategori ve uç 404). CORS başlığı doğrulandı. `tsc` strict hatasız.
- **Düzeltme:** `NodeNext` modül çözümü, `types/` içindeki uzantısız importlarla çakıştı; sunucu tsconfig'i `Bundler` çözümüne alındı. Express 5 rota sözdiziminde `:id.svg` gibi kalıplardan kaçınıldı, `/images/:kind/:id` kullanıldı.
