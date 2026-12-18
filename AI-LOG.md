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
