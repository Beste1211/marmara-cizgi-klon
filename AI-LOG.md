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

## #5 — Pinia store'ları ve composable'lar
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "Organism'lerin ihtiyaç duyduğu store'ları (ui, cart, favorites, catalog, auth) ve composable'ları (useApi, useDebounce, useToast, useFormValidation, useAuth) kur."
- **Çıktı:** 5 setup-store, 6 composable. Sepet toplamları (ara toplam, indirim, 2000 TL eşikli ücretsiz kargo, "Kargo Sıfırlayan Ürün") store'da hesaplanıyor; kart numarası için Luhn kontrolü yapan doğrulama kuralları var.
- **Değerlendirme:** İlk tasarımda sepet localStorage'dan store oluşturulurken okunuyordu; bu SSR'de "0", istemcide "3" gibi farklı HTML üretip **hidrasyon uyuşmazlığına** yol açardı.
- **Düzeltme:** Geri yükleme `restore()` fonksiyonuna alındı ve yalnızca `app.vue` → `onMounted` içinde çağrılıyor. `useAuth` şimdilik açıklayıcı hata fırlatan bir arayüz; Firebase 5. adımda bağlanacak.

## #6 — Atom ve molecule kütüphanesi
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "En az 15 atom ve 12 molecule; atomlar başka bileşen import etmesin, molecule'ler yalnızca prop/emit ile çalışsın."
- **Çıktı:** 17 atom (`Base*`), 24 molecule (SearchBar, ProductPrice, QuantitySelector, FormField, Breadcrumb, CartLineItem, ModalDialog, DrawerPanel...). İkonlar harici paket yerine `utils/icons.ts` içinde SVG yolu olarak çizildi.
- **Değerlendirme:** `nuxt typecheck` (vue-tsc) şablonlar dahil hatasız. Typecheck'in gerçekten çalıştığını görmek için bilerek hatalı bir dosya eklenip hata yakalandığı doğrulandı.
- **Düzeltme:** (1) `CartLineItem` içinde `QuantitySelector` kullanmak molecule→molecule bağımlılığı olacaktı; slot ile çözüldü. (2) `<script setup>` içinden `export interface` yapılmıştı; tip `types/ui.ts`'e taşındı. (3) `CartItem` adlı bileşen, `CartItem` tipiyle karışacağı için `CartLineItem` olarak adlandırıldı.

## #7 — Organism'ler, layout'lar ve ana sayfa
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "En az 8 organism (header, footer, ürün kartı, mini sepet, filtre paneli, modallar) ve 4+ layout; ana sayfada test et."
- **Çıktı:** 18 organism, 5 layout (default, auth, checkout, account, info), global pencereler `app.vue`'da. Ana sayfa SSR ile `/banners` ve `/home` verisini çekiyor; yükleniyor/hata/boş durumları var.
- **Değerlendirme:** Tarayıcıda masaüstü (1366px) ve mobil (375px) denendi: sepete ekleme → toast → mini sepet, Hızlı Gör modalı (varyant + adet), mobil menü akordeonu, giriş formu doğrulama mesajları, Türkçe karakter duyarsız arama önerileri çalışıyor. Konsolda hata ve hidrasyon uyarısı yok.
- **Düzeltme:** (1) Teleport hedefi `body` idi; Nuxt 3 SSR'de yalnızca `#teleports` desteklendiği için değiştirildi. (2) Mobil banner başlığı taşıyordu; SVG üreticisine satır kaydırma eklendi. (3) Kapaktaki marka bandı ürün rozetlerinin altında kalıyordu; banda alta taşındı. (4) Menü sırası header ve mobil menüde farklıydı; sıralama catalog store'a alındı. (5) Görsel önbelleği geliştirmede eski görselleri gösterdiği için `no-cache` yapıldı (üretimde 1 gün).

## #8 — Ürün yorumları uç noktası
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "Ürün detayındaki Yorumlar sekmesi için API'den gerçek örnek veri gelsin."
- **Çıktı:** Veri üretecine yorum üretimi, `GET /api/products/:slug/reviews` (sıralama + sayfalama, 400/404 hataları). 965 örnek yorum.
- **Değerlendirme:** Yorumlar ana üreteçle üretilseydi rastgele sayı dizisi kayacak ve tüm ürünlerin fiyat/tarih/stok verisi değişecekti. Ayrı tohumlu üreteç kullanıldı; script ile "puan ve yorum sayısı dışında değişen ürün: 0" doğrulandı. Ürünün `rating`/`reviewCount` alanları artık yorumlardan hesaplanıyor (önceden rastgeleydi ve yorum listesiyle tutarsız olurdu).
- **Düzeltme:** — (8 API isteği testi: 200 ×4, 404 ×1, 400 ×3; hepsi beklendiği gibi)

## #9 — Listeleme altyapısı ve kategori sayfaları
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Kategori sayfalarında filtreleme, sıralama ve sayfalama gerçekten çalışmalı; hedef sitedeki 3'lü/4'lü görünüm ve filtre paneli olsun."
- **Çıktı:** `useProductListing` composable (URL sorgusu ↔ filtre/sıralama/sayfa ↔ `useAsyncData`), `ProductListing` organism, `GridToggle` ve `TileCard` molecule'leri, `/kategori/[slug]` ve `/kategoriler` sayfaları.
- **Değerlendirme (tarayıcıda, sonuçlar API ile karşılaştırılarak):** marka filtresi 11 = API 11; fiyat 300–400 → 4 = API 4; fiyat artan sıralama gerçekten artan; 2. sayfa API ile birebir aynı ve 1. sayfayla çakışmıyor; geri tuşu önceki filtreye dönüyor; URL ile doğrudan açılış (SSR) filtreleri koruyor; imkânsız filtrede boş durum + "Filtreleri Temizle"; olmayan kategori HTTP 404; mobilde filtre çekmecesi "Sonuçları Göster (64)" = API 64. Hidrasyon uyarısı yok.
- **Düzeltme:** (1) Filtre paneli sayfada iki kez (kenar çubuğu + mobil çekmece) bulunduğu için iki radyo grubu aynı `name="tag"` değerini paylaşıyor ve tarayıcı bunları tek grup sayıyordu; `useId` ile benzersiz ad verildi. (2) Kategori yer tutucu görsellerinde uzun adlar taşıyordu; SVG üretecine satır kaydırma ve otomatik küçültme eklendi. (3) Hata mesajı çıkarılırken yanlış nesne (`error.data`) veriliyordu; bu yüzden API'nin kendi hata mesajı yerine her zaman genel mesaj görünecekti; düzeltildi.

## #10 — Arama ve yeni ürünler sayfaları
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Arama sonuçları API'den gerçek veriyle gelsin; kısa arama, sonuçsuz arama durumları olsun."
- **Çıktı:** `/arama` (aynı listeleme altyapısı + `/api/search`, `robots: noindex`), `/yeni-urunler`.
- **Değerlendirme:** Header kutusuna "celik yaprak" yazıp Enter → `/arama?q=celik+yaprak`, 9 sonuç = API 9, "Çelik Yaprak" ürünleri (Türkçe karakter duyarsız). Arama sayfasındayken yeni arama ("ruh avcisi") → 8 = API 8. 1 karakterlik aramada API'ye istek atılmadan yönlendirme mesajı; sonuçsuz aramada kategori önerileri.
- **Düzeltme:** Test sırasında veri tutarsızlığı bulundu: ana sayfadaki "Yeni Ürünler" şeridi tarihe göre en yeni 12 ürünü gösterirken "Tümünü Gör" sayfası yalnızca "Yeni" etiketli 6 ürünü listeliyordu (şeritteki 6 ürün tıklanan sayfada yoktu). Etiket eşiği 2026-07-01 yapıldı (16 ürün) ve şerit bu etiketten seçiliyor; script ile "şeritte olup listede olmayan: 0", "etiket dışında değişen ürün: 0" doğrulandı. Ayrıca `:title` içinde `&quot;` kullanımı Vue derleyicisinde belirsiz olacağı için computed'a taşındı.

## #11 — Marka ve kampanya sayfaları
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Marka ve kampanya sayfaları API'den gerçek örnek veriyi çeksin."
- **Çıktı:** `/markalar` (harf dizinli), `/marka/[slug]`, `/kampanyalar` (aktif/yakında/bitti + kalan gün), `/kampanya/[slug]` (banner, tarih, rozetler, ürün listesi), `utils/campaign.ts`. Ana sayfaya gizli `h1` eklendi (ana sayfada hiç `h1` yoktu).
- **Değerlendirme:** Marka sayfası 12 = API 12; kampanya 20 = API 20, sıra birebir aynı; kalan gün 18 Aralık'a göre doğru (24 Aralık → 6 gün); olmayan marka/kampanya HTTP 404. İstemci tarafı gezinmede (5 sayfa) hata yok.
- **Düzeltme:** (1) **Hata:** marka sayfası ilk testte 12 yerine 131 ürünün tamamını gösterdi. `useProductListing` sabit filtreyi önce yazıyor, ardından URL'de marka seçilmediği için `brand: undefined` ile eziliyordu (kategori sayfasında sabit filtre `category` olduğu için görünmemişti). Sabit filtre artık en son yazılıyor ve her zaman kazanıyor. (2) **Veri tutarsızlığı:** "Manga Haftası %20 indirim" kampanyasındaki 24 ürünün 14'ü %20'den az indirimliydi (bazıları hiç indirimsiz). Kampanya yalnızca ≥%20 indirimli manga/manhwa ürünlerinden oluşturuldu (20 ürün); script ile 4 kampanyanın hepsinde "oranından az indirimli ürün: 0" doğrulandı. (3) Gezinme sırasında bir kez Vue `Transition` hatası görüldü; temiz yüklemede ve 5 sayfalık istemci gezintisinde tekrarlanmadı — dosya değişikliğinin canlı yeniden yüklemesinden (HMR) kaynaklandığı sonucuna varıldı.

## #12 — Ürün detay sayfası ve sekmeler
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Ürün detayındaki sekmeler hedef sitedeki gibi gerçekten çalışsın (Ürün Açıklaması, Ödeme Seçenekleri, Yorumlar, Tavsiye Et, Teslimat Koşulları); galeri, varyant, benzer ürünler."
- **Çıktı:** `/urun/[slug]` (SSR + schema.org Product JSON-LD), `TabGroup` (WAI-ARIA, klavye) ve `InstallmentTable` molecule'leri, `ProductInfo`, `ProductReviews`, `ProductShare` organism'leri.
- **Değerlendirme (tarayıcıda):** "Boş Kapak" seçilince fiyat 314,90 → 354,90 TL, eski fiyat 470 → 510 TL; 2 adet sepete eklendi, mini sepet 709,80 + 89,90 = 799,70 TL. Yorumlar 5+5, sayfa 2 farklı, "en düşük puan" sıralaması 1-2-2-4-4 ve sayfa 1'e dönüyor. Klavye ←/→/End ve uçlarda dönüş çalışıyor. Puana tıklayınca Yorumlar sekmesi açılıp kaydırıyor. Tükenmiş üründe düğme "Tükendi" ve devre dışı. Bağlantı kopyalama gerçek panoya yazdı. Olmayan ürün HTTP 404. Mobilde yatay taşma yok.
- **Düzeltme:** (1) İndirim rozeti hem etiket listesinde hem fiyatın yanında çıkıyordu; tekrar kaldırıldı. (2) Taksit tablosu seçilen kapak türünün fiyatını değil temel fiyatı kullanıyordu; `ProductInfo` seçili fiyatı `v-model:price` ile sayfaya bildiriyor. (3) "Tavsiye Et" için sahte "gönderildi" formu yerine gerçekten çalışan yollar seçildi (bağlantı kopyalama, `mailto:`, Web Share API); site kendisi e-posta göndermez. (4) İlk klavye testi yanlış öğeyi hedefledi (galeri küçük resimleri de `role="tab"`); test sekme sınıfıyla tekrarlandı.
- **Eksik:** Kullanıcının yorum yazması Firebase adımına kaldı; "Yorum Yaz" şimdilik giriş penceresini açıyor. Web Share düğmesi bu tarayıcıda desteklenmediği için test edilemedi.


## #13 — Bilgilendirme sayfaları, iletişim ve bayi başvuru formları (SSG)
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Bilgilendirme sayfalarındaki metinleri kendin oluşturabilirsin ancak hukuki metinleri gerçek bir şirketin onaylı sözleşmesi gibi sunma. Eğitim amaçlı örnek olduklarını belirt."
- **Çıktı:** 9 SSG sayfası (`hakkimizda`, `sss`, `iletisim`, `teslimat-kosullari`, `iade-ve-degisim`, `satis-sozlesmesi`, `kvkk`, `kullanim-kosullari`, `bayi-basvuru`), `BaseNotice` atomu, `ContactForm` ve `DealerForm` organism'leri, `types/forms.ts`. `/bayi-basvuru` routeRules'a `prerender: true` olarak eklendi.
- **Güvenlik/etik kararları:** Dört hukuki sayfa ile teslimat sayfası "eğitim amaçlı örnek, onaylı sözleşme değildir, hukuki geçerliliği yoktur" uyarısıyla açılıyor. İletişim bilgileri uydurma (`.test` alan adı, 000'lı numara); hedef firmanın adresi, telefonu veya metni kullanılmadı. İki form da gönderimi yalnızca simüle ediyor: veri hiçbir yere gönderilmiyor ve saklanmıyor, bu ekranda da yazıyor.
- **Değerlendirme (tarayıcıda):** SSS 12 = API 12; "Kargo" konusunda 3 soru; arama + konu birlikte süzüyor; tek accordion açık kalıyor; boş sonuçta "Aramayı Temizle" çalışıyor. İletişim formu boş gönderimde 5, hatalı gönderimde 6 hata gösteriyor (ad, e-posta, telefon, MC+6 hane sipariş no., 20 karakter mesaj, onay). Sipariş no. alanı yalnızca sipariş/iade konusunda görünüyor. Geçerli gönderimde düğme yükleniyor, başarı mesajı ve toast çıkıyor, form sıfırlanıyor. Bayi formunda boşta 8 hata, hatalı vergi no./web adresi/sabit hat telefonu yakalanıyor, 81 il listeleniyor, geçerli gönderimde örnek başvuru no. veriliyor. Teslimat tablosu `/api/shipping-methods` ile aynı (3 satır).
- **Hata/düzeltme:** (1) `layouts/info.vue` mobilde sayfayı 1239px'e taşırıyordu (3. adımdan kalma hata): yatay kayan menü şeridi `1fr` sütunu genişletiyordu. Sütun `minmax(0, 1fr)` yapıldı; 9 sayfa 375px'te taşmasız. (2) Başarı mesajı formun üstünde kalıp görünmüyordu; mesaja otomatik kaydırma eklendi. (3) 768px ilk ölçümde tek sütun görünmüştü; bunun ölçüm için kullanılan iframe'in kenarlığından kaynaklandığı anlaşıldı. Kenarlıksız ölçümde iki sütun.

## #14 — Hata sayfası (404/500) ve API kesintisine dayanıklılık
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "404 / hata sayfası — PDF'teki zorunlu pencereler; her veri çeken sayfada hata durumu."
- **Çıktı:** `error.vue`: 404 tasarımında arama kutusu, ana sayfa ve popüler kategoriler; 500 tasarımında yenile düğmesi; `noindex`. Dinamik sayfalar (ürün, kategori, marka, kampanya) API'ye ulaşamazsa SSR'de **503** döndürüyor. Ürün sayfasında "Tekrar Dene" artık ürünü, yorumları, benzer ürünleri ve kategori verisini birlikte yeniliyor. `app.vue` SSR'de alınamayan menü verisini istemcide bir kez daha deniyor.
- **Değerlendirme:** Bilinmeyen adres ve olmayan ürün HTTP 404 ile geliyor. Ürün 404'ünde Türkçe "Ürün bulunamadı" görünüyor; Nuxt'un İngilizce "Page not found: /…" mesajı gizlendi (ilk denemede görünüyordu). 404'teki arama `/arama?q=demir+kanat` sayfasına (8 sonuç), kategori düğmesi kategoriye götürüyor. 500 görünümü test için hata durumu elle verilerek doğrulandı. API durdurulunca SSS, teslimat, ürün, kategori, marka ve kampanya sayfaları hata kutusu gösteriyor; İletişim formu çalışmaya devam ediyor. API yeniden başlatılıp "Tekrar Dene"ye basılınca ürün sayfası breadcrumb, 5 yorum, 10 benzer ürün ve menüyle tam toparlanıyor (ilk denemede yalnızca ürün geliyordu; düzeltildi).
- **Açık konular:** (1) Geliştirme modunda Nuxt'un hata paneli ve hata yığını görünüyor; production build'de görünmediği 7. adımda doğrulanacak. (2) Vue Transition `_leaveCb` hatası konsolda iki kez görüldü. Kayıt sırası, açık sayfadaki dosyaların düzenlendiği (HMR) ana denk geliyor. Hata dinleyicisi açıkken 404 → kategori, istemci 404 → ana sayfa, API kesintisi → Tekrar Dene ve 8 sayfalık gezinti akışlarında tekrarlanmadı. Production build'de yeniden kontrol edilecek.

## #15 — Production build, generate ve README güncellemesi
- **Tarih:** 2026-12-18
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Mevcut `nuxt build` hatasını yalnızca eksik sayfalara bağlama. Sayfaları oluşturduktan sonra hatanın gerçekten ortadan kalktığını doğrula. … README ve raporda gerçek sayıları kullan."
- **Sonuç:** API çalışırken `nuxt build` başarılı (çıkış kodu 0); 9 SSG rotası prerender edildi. Böylece önceki "Page not found" prerender hatasının gerçekten eksik sayfalardan kaynaklandığı doğrulandı. `nuxt generate` başarılı; 354 rota, 177 HTML, 131 ürünün hepsi üretildi. Ürün HTML'inde 5 sekme paneli ve JSON-LD var, kategori HTML'inde 24 kart, SSS'te 12 soru.
- **Production testi:** `node .output/server/index.mjs` 3100 portunda açıldı. 11 rotanın durum kodları doğru (200/404); hata yığını sızmıyor; geliştirme modundaki hata paneli yok. İstemci gezintisi ilk denemede kategori sayfasında hata kutusu gösterdi. Sebep uygulama değil, testin kendisiydi: API'nin `CORS_ORIGIN` ayarı yalnızca 3000'e izin veriyordu. Ayar zaten ortam değişkeniyle yapılabildiği için koda dokunulmadı; README'ye not eklendi. API iki portla başlatılınca 11 istemci gezintisinde JS hatası, hidrasyon uyarısı ve `_leaveCb` hatası görülmedi.
- **Doğrulama sırasında düzeltilen ölçüm hataları:** Windows 260 karakter yol sınırı nedeniyle PowerShell 4 ürün dosyasını "yok" saydı; Node ile sayınca 131/131 çıktı. Ürün HTML'inde 4 sekme sayıldı; aktif sekmenin sınıf sırası farklı olduğu için biri kaçmıştı, 5 sekme var.
- **README:** Klasör yapısındaki olmayan composable adları (`useCart`, `useProducts`) düzeltildi. Boş olan `middleware/`, `plugins/` ve `firebase/` "henüz boş" diye işaretlendi. Bileşen sayıları güncellendi (18/28/24). Render tablosuna durum sütunu ve sayfa listesi eklendi (19 dosya: 10 SSR + 9 SSG + 0 CSR). Doğrulama durumu ve bilinen eksikler bölümleri yazıldı.
## #16 — Firebase Emulator ve Firestore güvenlik kuralları
- **Tarih:** 2026-12-19
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** "Evet, 5. adıma geç" → sunulan plan (emülatörle başlama, 5 koleksiyon, kural testleri) "Evet, başla" ile onaylandı.
- **Çıktı:** `firebase.json`, `.firebaserc` (yalnızca demo proje), `.env.emulator`, `firebase/firestore.rules`, `firebase/firestore.indexes.json`, `tests/rules/firestore.test.ts`.
- **Güvenlik:** Gerçek Firebase değerleri ajana verilmedi; ajan `demo-` kimlikli yerel emülatörle çalıştı. Gerçek projeyi kullanıcı kendisi bağlayacak.
- **Değerlendirme:** 18 kural testinin 18'i geçti: başkasının profil/adres/favori/siparişine erişim, başkası adına yorum, ikinci yorum, 0/6/4,5 puan, "kargoda" siparişi iptal reddediliyor.
- **Hata/düzeltme:** (1) İlk paket kurulumu ağ hatasıyla (EHOSTUNREACH) düştü, yeniden denendi. (2) `firebase-tools` 16, Java 25 istediği için (bilgisayarda 23 var) çalışmadı; sistem Java'sı değiştirilmeden 15 sürümüne geçildi.

## #17 — Üyelik, profil, yorum yazma ve favori eşitleme
- **Tarih:** 2026-12-19
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **Çıktı:** `firebase.client.ts` ve `sync-favorites.client.ts` plugin'leri; gerçek `useAuth`; `useFirebase`, `useAuthReady`, `useAddresses`, `useOrders`, `useReviews`; 3 middleware; `/giris`, `/kayit`, `/sifre-sifirlama`, `/hesabim/profil`; 5 form organism'i. Giriş penceresi ve giriş sayfası aynı `LoginForm`'u kullanıyor.
- **Değerlendirme (tarayıcı + emülatör verisi):** Kayıt → profil belgesi oluştu; yanlış şifre "E-posta veya şifre hatalı."; kullanılan e-posta uyarısı; misafir `/hesabim/profil` → giriş → geri dönüş; `?redirect=//evil.example` site dışına çıkarmıyor. Şifre sıfırlama kayıtlı olmayan adreste de aynı mesajı gösteriyor, e-posta yalnızca kayıtlı adrese üretiliyor. Yorum yazıldı, ikinci yorum engellendi, "Sil" yalnızca kendi yorumunda çıktı. Misafir favorisi girişte hesaba taşındı, çıkışta yerelden silindi, yeniden girişte geri geldi. 375 px'te taşma, girişli yenilemede hidrasyon uyarısı yok.
- **Build:** `nuxt typecheck`, `nuxt build` ve `nuxt generate` başarılı (183 HTML). Production sürümü emülatörle ve Firebase ayarı olmadan ayrı ayrı denendi; ayar yokken site çalışıyor, girişte açıklayıcı mesaj çıkıyor.
- **Düzeltme:** `layouts/account.vue` sütunu, `info.vue`'daki mobil taşma hatasının aynısı oluşmasın diye `minmax(0, 1fr)` yapıldı.
- **Denenmeyen:** Gerçek Firebase projesi; `cart-not-empty` (ödeme sayfası henüz yok). Adres ve sipariş işlemleri ekran olmadığı için konsoldan çağrılarak denendi.

## #18 — Sepet, ödeme, sipariş ve hesap sayfaları (CSR)
- **Tarih:** 2026-12-19
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "devam edelim" (önceki mesajda 6. adım olarak sunulan kapsam: sepet, ödeme, sipariş onayı, sipariş takip, kalan hesap sayfaları).
- **Çıktı:** 11 CSR sayfası, `checkout` store'u, `AddressBook`, `CheckoutPaymentForm`, `OrderDetail`, `ConfirmDialog` organism'leri; `OrderCard`, `OrderTimeline`, `ShippingOption`, `FavoriteCard` molecule'leri.
- **Güvenlik:** Ödeme simülasyon. Kart bilgisi form bileşeninden dışarı çıkmıyor; emülatördeki sipariş belgesinde ve tarayıcı depolamasında kart numarası olmadığı kontrol edildi. Kurallar siparişe tanımsız alan (ör. kart no.) yazılmasını reddediyor; ekranda "gerçek kart bilgisi girmeyin" uyarısı var.
- **Değerlendirme (tarayıcı):** Misafir sepeti → kayıt → adres → hızlı kargo → 6 taksit → onay: 1.170 + 149,90 + 85,79 vade farkı = 1.405,69 TL, veritabanındaki tutarla aynı. Düğmeye iki kez basınca tek sipariş oluştu. Boş sepetle ödeme sayfası sepete yönlendiriyor (5. adımda denenemeyen `cart-not-empty`). İptal, sipariş arama, favori ve yorum silme, varsayılan adres silme doğru. Production build'de havale + mağazadan teslim siparişi de tamamlandı. 375 px'te taşma ve konsol hatası yok.
- **Hata/düzeltme:** (1) `AddressFormModal` önceki düzenlemenin kimliğini taşıyordu; düzenlemeden sonra "yeni adres" eski adresin üzerine yazacaktı. Düzeltildi, iki ayrı adres oluştuğu doğrulandı. (2) Adres alanlarına, kurallardaki üst sınırlarla aynı uzunluk doğrulaması eklendi. (3) Taksit oranları ürün sayfası ile ödeme arasında tek dosyaya (`utils/installments.ts`) taşındı. (4) Siparişe `installments` ve `surcharge` eklendi, kurallar ve test güncellendi (19/19).

## #19 — PDF kontrolü, eksiklerin kapatılması ve teslim belgeleri
- **Tarih:** 2026-12-19
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "7. adıma geç" (PDF maddelerinin tek tek kontrolü, görsel düzeltmeler, rapor taslağı).
- **Kontrolde bulunan eksikler:** (1) PDF sepeti kullanıcıya özel veri olarak Firebase'de istiyor, sepet yalnızca tarayıcıdaydı → `carts/{uid}`, kuralı ve eşitleme plugin'i eklendi. (2) "En az 1 test kullanıcısı ve örnek sipariş" yoktu → `scripts/seed-firebase.ts`. (3) Gizlilik politikası ayrı adıyla yoktu → KVKK sayfası genişletildi. (4) Beş CSR sayfasında açıklama ve Open Graph etiketi yoktu → eklendi.
- **Hata/düzeltme:** Gizlilik metni yorumları "yalnızca size ait" diye anlatıyordu, oysa yorumlar herkese açık; düzeltildi. Sepete ekleme bildirimi mini sepetin başlığını örtüyordu; açılan sepet zaten onay olduğu için bildirim kaldırıldı.
- **Değerlendirme:** Misafir sepeti girişte hesaba taşındı, çıkışta tarayıcıdan silindi, yeniden girişte ve sayfa yenilemede hesaptan geldi. Üç sipariş durumu ekranda doğru. Kural testleri 21/21. Temiz klonda `npm install`, build ve generate başarılı. 768 px'te 27 sayfada taşma yok.
- **Teslim belgeleri:** `docs/RAPOR.docx` (taslak; kişisel bölümler öğrenci tarafından doldurulacak), `docs/VIDEO-AKISI.md` (video akışı sonradan depodan çıkarıldı).
- **Denenmeyen:** Gerçek Firebase projesi.

## #20 — Gerçek Firebase projesinin bağlanması
- **Tarih:** 2026-12-19
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi + firebase-tools
- **İstem:** "Evet, başlayalım" (gerçek Firebase projesinin adım adım kurulumu).
- **İş bölümü:** Projeyi, veritabanını ve web uygulamasını öğrenci açtı, `.env` değerlerini kendisi yazdı ve siteye kendisi giriş yaptı. Ajan yalnızca satırların dolu ve biçimlerinin doğru olduğunu denetledi; anahtar ve şifre değerleri ajana gösterilmedi.
- **Değerlendirme:** Kurallar ve 3 indeks yüklendi. Girişsiz okuma ve yazma denemeleri 403 ile reddedildi. Hesap sayfaları, sepet eşitleme, havale siparişi ve iptal gerçek projede çalıştı, konsol temiz.
- **Hata/düzeltme:** İlk test şifresi 8 karakterden kısaydı, öğrenci uzattı. Yorum sorgusu ilk dakikalarda indeks hazırlanırken hata verdi; README'ye not eklendi.
- **Denenmeyen:** Gerçek projede yeni üye kaydı ve şifre sıfırlama e-postası.

## #21 — Hedef siteye görsel benzerlik için yeniden tasarım
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem:** "Yazı tipleri olsun, kitap isimleri olsun, hatta bazen kutucukların yeri olsun. Hedef siteyle aynı değil. … Özellikle 3 çizgiye basıp kategorilere baktığımızda vesaire bayağı farklı görünüyor ikisi de. Bunlara baştan yapar mısın?"
- **Yöntem:** Hedef site tarayıcıda elle incelendi (çerez bandı "Reddet" ile kapatıldı); otomatik istek veya kazıma yapılmadı. Yazı tipi, renk, ölçü ve yerleşim gözle ve tarayıcı geliştirici araçlarıyla ölçüldü. Logo, ürün görseli ve metin kopyalanmadı; kitap adlarında yalnızca "SERİ CİLT N - ALT BAŞLIK" biçimi taklit edildi, adlar kurgusal.
- **Çıktı:** Kanit yazı tipi (OFL) ve hedef renkler; 5 sütunlu açılır menü ve tek satırlı mobil başlık; turkuaz başlıklı, iç içe akordeonlu mobil menü; kenar çubuğu yerine "FİLTRELER" düğmesiyle açılan sağ panel; çerçeveli ürün kartı, üzerine gelince "Hızlı Gör" ve simge düğmeler; ürün sayfasında dikey küçük resimler ve sağ sütunda akordeon bölümler; köşeli siyah düğmeler; ortalı e-bülten ve 4 sütunlu alt bilgi; boş sepette öneri şeridi; giriş/kayıt sekmeleri; mini sepet paneli. Kategoriler yayınevi ve seriye göre yeniden düzenlendi (22 kategori, 137 ürün). Kullanılmayan `TabGroup` silindi.
- **Değerlendirme:** Eski ve yeni veride aynı kimlikli 131 üründe fiyat, stok, slug ve kimlik değişmedi; yalnızca başlık ve kategori değişti, bu yüzden Firestore'daki sipariş, yorum ve favori bağlantıları bozulmadı. Her adımdan sonra typecheck 0 hata; 1280 ve 375 px'te tarayıcıda kontrol edildi.
- **Hata/düzeltme:** Mobil araç çubuğunda FİLTRELER düğmesi taşıyordu → stok kutusu mobilde gizlendi. İç içe akordeonda alt ok üst okla birlikte dönüyordu → doğrudan çocuk seçicisi kullanıldı. Nesne biçimli rota `BaseLink` tipine uymuyordu → metin adrese çevrildi.

## #22 — Kategori yapısı ve dar ekran görünümü
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem (özet, kullanıcının sözleriyle):** "Setlere giriyorum. Bizde kutulu setler yazıyor … orijinalinde … manga setleri, çizgi roman setleri yazıyor." / "Bizdeki mangalar bayağı az … Çizgi romanlar da az." / "Kargo sıfırlayan ürünler … ekranı ikiye böldüğümde yana geçiyor." / "2000 TL üzeri alışverişlerde kargo ücretsizdir … yazı tipi farklı."
- **Yöntem:** Hedef sitenin menüsü tarayıcıda elle açılıp alt kategori sayıları ve dizilişi not edildi; 1280, 700 ve 375 px genişlikte ölçüm yapıldı. Kazıma yapılmadı. Genel kategori adları (Manga Setleri, Özel Edisyonlar, Boş Kapaklar, Kilit Sayılar vb.) aynen, yayınevi ve seri adları kurgusal olarak kullanıldı.
- **Çıktı:** Alt kategori sayıları hedefle eşitlendi: Özel Ürünler 4, Çizgi Romanlar 13, Manga ve Manhwa 23, Setler 2 (46 kategori, 205 ürün). Masaüstü menüde Manga/Setler/Özel Ürünler yazılı ızgara; Çizgi Romanlar'da seri listeli, yazılı ve görselli başlıklar. Duyuru şeridi 50px/14px normal (mobil 40px/12px). Tanıtım görseli oranı 1920×817, telefonda dikey. Ürün şeritlerinde başlık her boyutta ortalı; tablette 3, telefonda 2 ürün ve sayfa noktaları. Mobilde arama kutusu sağda sabit genişlikte.
- **Değerlendirme:** Eski 137 ürünün slug, fiyat, stok ve başlığı değişmedi (yalnızca 3 manga seti yeni "Manga Setleri"ne taşındı); eski 1005 yorum birebir aynı. Typecheck 0 hata; 1280/700/375 px'te tarayıcıda kontrol edildi, başarısız istek yok.
- **Hata/düzeltme:** İlk denemede açılır menü logo genişliği yüzünden menü başlıklarından önce başlıyordu → sol boşluk ölçülerek ayarlandı. Tanıtım görselindeki yazı tablette okla çakışıyordu → yazı içeri alındı, oklar tablet ve telefonda gizlendi (hedefte de yok).

## #23 — Son benzerlik kontrolü: sepet akışı ve yazı boyutları
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem (özet, kullanıcının sözleriyle):** "Sepetinizde ürün bulunmamaktadır yazısı. O fontlar farklı … Orijinal sitede daha kalın yazılmış ve daha büyük yazılmış." / "Kargo sıfırlayan ürünlerde benimkinde 3 tane görünüyor … 2 tane" / "Marmara dükkan özel … orijinalinde 3 tane yan yana" / "Bir ürünü sepete eklediğimde birinde direkt ekliyor, diğerinde mi istiyor?" / "Son bir kontrol yapmanı istiyorum."
- **Yöntem:** Hedef sitede yazı boyutları tarayıcı araçlarıyla 1280 ve 700 px'te ölçüldü. Sepete ekleme davranışını görmek için hedefte bir ürün misafir sepetine elle eklendi, sepet sayfası incelendi ve ürün hemen silindi. Kazıma yapılmadı.
- **Bulunan farklar ve çıktı:** (1) Hedefte karttan veya ürün sayfasından eklenince ortada "Ürün Başarıyla Sepete Eklendi" kutusu açılıyor, bizde yan panel açılıyordu → `AddedToCartModal` organism'i ve `ui.showAddedToCart`. Kapak seçenekli üründe karttan eklemek önce hızlı önizlemeyi açıyordu; hedefteki gibi doğrudan (stokta olan ilk kapakla) eklenir oldu. (2) Sepet sayfası hedefteki tablolu düzene çevrildi: üstte ücretsiz kargo çubuğu, Ürün Bilgileri/Miktar/Fiyat/Toplam/Sil sütunları, sağda Alışverişe Dön, Kupon Kodu Ekle (simülasyon), Alışveriş Notu, özet ve Satın Al. (3) Boş durum yazıları 24px/600 başlık, 14px açıklama; mini sepet metni 13px, düğme 14px normal. (4) Tablette ürün ızgarası 3 sütun, sepet önerileri 2'li; kart başlığı 12px, fiyat 16px ve simgeler hep görünür.
- **Değerlendirme:** Typecheck 0 hata, `npm run build` başarılı. Karttan ve ürün sayfasından ekleme, Sepete Git, sepet sayfası 1280/700/375 px'te tarayıcıda denendi.


## #24 — Alt bilgi, sabit başlık ve "yukarı çık" düğmesi
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem (özet, kullanıcının sözleriyle):** "en alttaki bilgi hızlı erişim adres kısmı bizimkinde alt alta, hedef sırada yan yana görünüyor ekran bölündüğünde" / "üstteki MC simgesi biz ekranı aşağı indirdiğimizde bizde görünmeye devam ediyor … asıl sitesinde görünmüyor."
- **Yöntem:** Hedef site 750, 800 ve 1280 px'te elle açılıp ölçüldü (kazıma yok).
- **Bulunan farklar ve çıktı:** (1) Hedefte alt bilgi 768 px ve üzerinde 4 sütun yan yana, başlıklar 18px/700, bağlantılar 15px, düğmeler sütun genişliğinde; telefonda Bilgi ve Hızlı Erişim "+" ile açılan başlıklar → `SiteFooter` buna göre düzenlendi. (2) Hedefte üst başlık sabit değil, sayfayla birlikte kayıyor → `SiteHeader` sticky kaldırıldı. (3) Hedefte sağ altta 40×40 turkuaz "yukarı çık" düğmesi var → yeni `ScrollToTop` organism'i.
- **Değerlendirme:** Typecheck 0 hata; 750/800/1280 px'te tarayıcıda denendi, konsol temiz.

## #25 — Sepet sayfasının yarım ekran düzeni
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem (özet, kullanıcının sözleriyle):** "bizim sitemizde sepeti temizle kısmı yukarıda görünüyor. Alışverişe dön kısmı aşağıda görünüyor. Ama hedef sitede sepeti temizle, alışverişe dön kısmı aynı hizada. Sağ tarafta da … satın al seçeneği orada görünüyor."
- **Yöntem:** Hedefin misafir sepetine bir ürün elle eklendi; sepet sayfası 753, 768, 1000 ve 1200 px'te incelendi, ardından ürün silindi (sepet yeniden boş). Kazıma yok.
- **Bulunan farklar ve çıktı:** Hedefte 992 px ve üzeri tablo; 768–991 px arasında iki sütun korunuyor (sağ sütun 160 px), ürünler tablo yerine kart; 768 px altında tek sütun ve altta sabit "Genel Toplam / Satın Al" çubuğu. Bizde 1024 px altında her şey alt alta diziliyordu → `pages/sepet.vue` ve `CartLineItem` bu üç düzene göre düzenlendi.
- **Değerlendirme:** Typecheck 0 hata; 753/768/1280 px'te tarayıcıda denendi, konsol temiz.

## #26 — Banner büyüme efekti ve şeritlerin otomatik kayması
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5) + tarayıcı önizlemesi
- **İstem (özet, kullanıcının sözleriyle):** "en üstteki şeyin ve kitapların üzerine böyle mouse'u yaklaştırdığımda büyümüyor. Ve mesela aşağı doğru indiğimde kitaplar, mesela indirimli setler kaymıyor yana doğru. Hedef sitede kayıyor."
- **Yöntem:** Hedef ana sayfa 768 px'te elle incelendi; hover sırasında hesaplanan `transform` / `opacity` değerleri ve şeritlerin kayma konumu 12 sn boyunca ölçüldü (kazıma yok).
- **Bulunan farklar ve çıktı:** (1) Hedefte banner ve tanıtım afişi resimleri hover'da 0,5 sn'de `scale(1.05)` büyüyor → `HeroCarousel` ve ana sayfa afişine eklendi. (2) Hedefte kitap kartları büyümüyor, resim yarı saydam oluyor; bizde bu etki tablet genişliğinde kapalıydı → açıldı (dokunmatik cihazlarda yine kapalı). (3) Hedefte ürün şeritleri birkaç saniyede bir, bir ürün kadar kendiliğinden kayıyor → `ProductCarousel`'e 5 sn'lik otomatik kayma eklendi; sona gelince başa döner, fare üzerindeyken / odak içerideyken / sekme gizliyken durur, "hareketi azalt" ayarında çalışmaz.
- **Değerlendirme:** Typecheck 0 hata; 768 px'te tarayıcıda ölçüldü (her 5 sn'de 245 px kayma, hover'da durma, banner'da scale 1.05), konsol temiz.

## #27 — Duyuru şeridinin hızı
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem (özet, kullanıcının sözleriyle):** "en üstteki 2000 TL üzeri alışverişlerde kargo ücretsiz kısmı … hedef sitede daha geniş bir şerit ve daha yavaş akıyor. Bizde daha hızlı akıyor."
- **Bulgular:** Hedefte animasyon 25 sn'de 3 duyuruluk bir tur (≈35 px/sn telefonda, ≈40 px/sn masaüstünde); bizde ≈60–70 px/sn → süre 40 sn'den 66,7 sn'ye çıkarıldı (ölçülen 40,6 px/sn). Yükseklik farkının nedeni sitede değil, kullanıcının iki Chrome penceresinin farklı genişlikte (976 / 944 px) olmasıydı; aynı genişlikte iki site de aynı boyutu (40 px / 12 px, geniş ekranda 50 px / 14 px) gösteriyor. Pencereler eşit genişliğe getirildi.

## #28 — Filtre paneli ve varsayılan sıralama
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem (kullanıcının sözleriyle):** "filtre kısmı farklı bir de hedef siteyle" · "bir de hedef sitede önerilen kısmında başka şeyler var"
- **Yöntem:** Hedef kategori sayfası 768 / 375 / 1280 px'te elle açıldı; filtre panelinin konumu, genişliği, bölüm kutuları ve sıralama kutusunun seçenekleri ölçüldü (kazıma yok).
- **Bulgular ve çıktı:** Hedefte 768 px ve üstünde filtreler düğmenin altında 190 px'lik panelde açılıyor, düğme "FİLTREYİ KAPAT" oluyor, arka plan soluklaşıyor; çekmece yalnızca telefonda. Bizde tablette de çekmece açılıyordu → panel/çekmece sınırı 1023 → 767 px yapıldı; tablette "Stoktakiler" kutusu gösterildi, düğme ≈ %30 genişlikte. Panel bölümleri hedefteki gibi ayrı ince çerçeveli kutular, başlıklar 16px yarı kalın ("Marka", "Fiyat"), "Seçimi Filtrele" turkuaz. Hedefin sıralama kutusunda tek seçenek "Yeniden Eskiye" var → varsayılan sıralama "Yeniden Eskiye" yapıldı ve listenin başına alındı; ödev sıralama istediği için fiyat vb. seçenekler altında kaldı.
- **Değerlendirme:** Typecheck 0 hata; 768 px'te panel 190 px, düğme 223 px (hedefle aynı); marka seçip "Seçimi Filtrele" → `?brand=atlas-kahramanlar`, 15 ürün; 375 px'te çekmece, 1280 px'te panel açılıyor; temiz yüklemede konsol hatası yok.

## #29 — Marka filtresinde ürün sayıları
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem:** Hedefteki "Marvel (344)" gibi marka sayılarının bizde de gösterilmesi önerildi; kullanıcı "Evet, ekle" dedi.
- **Çıktı:** Express API'de `/api/products` ve `/api/search` yanıtına `facets.brands` eklendi: marka filtresi hariç diğer tüm filtreler (kategori, arama, fiyat, etiket, stok) uygulanmış listede marka başına ürün sayısı. `PaginatedResponse<T>` tipine `facets?: ListingFacets` eklendi. `useProductListing` → `brandOptionsFrom()`: hedefteki gibi yalnızca listede ürünü olan markalar sayılarıyla gösterilir; seçili marka 0'a düşse de listede kalır. Sayı yazısı isimle aynı boyutta (14px).
- **Değerlendirme:** Typecheck 0 hata (API'deki tek tip hatası değişiklikten önce de var olan `scripts/generate-data.ts`'te). Çizgi Romanlar'da 7 marka, sayıların toplamı 98 = toplam ürün; marka seçilince sayılar değişmiyor; "demir" aramasında sayılar aramaya göre (ör. Yıldız Tozu 11). Konsol temiz.

## #30 — Teslim öncesi son kontrol
- **Tarih:** 2026-12-21
- **Araç:** Claude Code (Claude Opus 5.5)
- **İstem (kullanıcının sözleriyle):** "projemin son hali GitHub'a yüklensin. Rapor muhakkak güncel olsun … Yönergeyi yeniden gözden geçirerek nelerin yüklenmesi gerektiğini kontrol et ve yükle."
- **Kontrol:** Yönergenin 9. bölümündeki teslim maddeleri (README, AGENTS.md, AI-LOG.md, .env.example, örnek JSON verisi, kısa rapor) ve 4. bölümdeki asgari sayılar yeniden karşılaştırıldı. Gizli bilgi taşıyan `.env` ve kişisel notlar `.gitignore` ile depo dışında.
- **Bulunan sorun:** `nuxt generate`, seri bağlantılarındaki `/arama?q=…` adreslerini ön üretmeye çalışırken Windows'ta aynı önbellek dosyasına eşzamanlı yazım nedeniyle `EPERM` hatasıyla durdu (bağlantılar son tasarım turunda eklenmişti). Arama sonuçları sorguya bağlı SSR sayfası olduğundan `nitro.prerender.ignore` ile taramanın dışında tutuldu.
- **Doğrulama:** Typecheck 0 hata; `nuxt build` başarılı; `nuxt generate` 573 rota, 294 HTML, 205 ürün sayfasının hepsi. Depo ayrı klasöre klonlanıp `npm install` + build + generate sıfırdan hatasız tamamlandı. Rapor güncellendi ve Word'de 2 sayfa olarak doğrulandı.

## #31 — Ürüne uygun özgün kapak çizimleri
- **Tarih:** 2026-12-23
- **Araç:** Claude Code (Claude Opus 5.6)
- **İstem (özet, kullanıcının sözleriyle):** Dersin öğretim elemanı görsellerin ürüne uyması gerektiğini duyurdu ("kitaba kitap"); kullanıcı "genel düzeni bozma … sadece hocanın dediği kısımları değiştirebilirsin" dedi.
- **Çıktı:** `server-api/src/utils/cover-art.ts` — daire ve noktalardan oluşan soyut kapaklar yerine 46 serinin her birine konusuna uygun sahne (dedektif, ejderha, tren, samuray vb.). Setler kutulu set, boş kapaklar çizim alanı, imzalı kitaplar imzalı olarak çiziliyor; 2. görsel yakın plan, 3. görsel çizgi roman iç sayfası. Banner'larda ilgili kampanya ya da markanın kitapları duruyor. Hedef sitenin görselleri kopyalanmadı.
- **Düzeltme:** İlk sürümde banner yazısı kitapların üstüne biniyordu (yazı daha dar satırlara bölündü); ürün kartındaki "Yeni", "%33" etiketleri kapaktaki seri adını kapatıyordu (ad kapağın altına alındı).
- **Değerlendirme:** 205 ürünün 3'er görseli (615) hatasız üretildi; görsel boyutları ve sayfa düzeni değişmedi. 1280 px ve 375 px'te tarayıcıda bakıldı; kırık görsel ve yatay taşma yok. Typecheck 0 hata.
- **Ek düzeltme:** Kullanıcı iki siteyi yan yana izleyince duyuru şeridimizi yavaş buldu. Ölçüm: hedef ≈40 px/sn, bizde ≈41 px/sn; istek üzerine ≈47 px/sn yapıldı (66,7 sn → 58 sn).
- **Ek düzeltme:** Kullanıcı yarım ekranda hedefte bazı şeritlerin 2, bizde 3 kitap gösterdiğini fark etti. Ölçüldü: hedefte "Marmara Dükkan Özel", "İndirimli Setler" ve "Sizin İçin Seçtiklerimiz" 768 px altında 2, 1200 px altında 3 ürün → `ProductCarousel` bileşenine `large` prop'u eklendi, ara boşluk 30 px yapıldı. %125 ekran ölçeğinde genişlik küsuratlı olduğundan (767,2 px) sınırlar `.98` ile yazıldı. 375–1536 px arasında ürün sayıları hedefle aynı.

## #32 — Menüde birden fazla grubun açık kalması
- **Tarih:** 2026-12-24
- **Araç:** Claude Code (Claude Opus 5.6)
- **İstem (özet):** Kullanıcı iki siteyi yan yana gösterirken menülerin farklı davrandığını fark etti. Ajan farkı README'ye "bilinen eksik" olarak yazmayı önerdi; kullanıcı "onun yerine düzeltmen daha mı mantıklı" diye sordu ve düzeltilmesine karar verdi.
- **Bulgu:** Hedef sitede menü tarayıcıda elle denendi: hem ana gruplar (Özel Ürünler, Çizgi Romanlar) hem alt gruplar aynı anda açık kalabiliyor. Bizde bir grup açılınca diğeri kapanıyordu.
- **Çıktı:** `components/organisms/MobileMenu.vue` tek bir açık grup kimliği yerine açık grupların listesini tutuyor (`expandedIds`). Stil ve yerleşim değişmedi.
- **Doğrulama:** 842 px ve 375 px genişlikte gruplar sırayla açılıp kapatıldı; yalnızca basılan grup değişiyor, yatay taşma yok. Alt kategoriye tıklayınca menü kapanıyor. Konsolda hata yok, typecheck 0 hata.
