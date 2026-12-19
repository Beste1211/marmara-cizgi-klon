# Demo videosu akışı (3–5 dakika)

PDF'in istediği iki şey: hedef site ile **yan yana karşılaştırma** ve **arama → ürün → sepet → ödeme → sipariş** akışı.

## Çekimden önce
1. Üç ayrı terminalde `npm run emulators`, `npm run api`, `npm run dev:emulator` çalıştırın.
2. Dördüncü terminalde `npm run seed:emulator` ile test kullanıcısını ve örnek siparişleri oluşturun
   (e-posta ve şifre `.env.emulator` dosyasında, `TEST_USER_*` satırlarında).
3. İki tarayıcı penceresini yan yana koyun: solda https://dukkan.marmaracizgi.com.tr/, sağda http://localhost:3000.
4. Her sayfayı bir kez açıp kapatın; geliştirme sunucusu ilk açılışta yavaştır.
5. `.env` dosyası ve kişisel bilgiler ekranda görünmesin. Kart adımında yalnızca 4242 4242 4242 4242 deneme numarasını kullanın.

Ekran kaydı için Windows'ta Ekran Alıntısı Aracı (`Win + Shift + R`) yeterlidir.

## Akış
| Süre | Ekran | Anlatılacak |
|---|---|---|
| 0:00–0:20 | Ana sayfalar yan yana | Projenin adı ve teknolojiler; logo, görsel ve metinlerin yer tutucu olduğu |
| 0:20–1:00 | Kategori ve ürün sayfaları yan yana | Yerleşim benzerliği; filtre, sıralama, sayfalama |
| 1:00–1:30 | Arama: "demir kanat" → ürün | Öneriler, galeri, sekmeler, yorumlar |
| 1:30–1:50 | Sepete ekle → mini sepet → `/sepet` | Adet değiştirme, ücretsiz kargo bilgisi |
| 1:50–2:50 | Ödemeye geç → giriş → adres → kargo → ödeme | Girişe yönlendirme (middleware), doğrulama hataları, taksit, simülasyon uyarısı |
| 2:50–3:10 | Sipariş onayı → Siparişlerim | "Kargoda" ve "Teslim Edildi" örnekleri |
| 3:10–3:30 | Mobil görünüm (F12 → cihaz simgesi) | Mobil menü ve filtre çekmecesi |
| 3:30–4:10 | Kod: klasörler, `nuxt.config.ts > routeRules`, `firestore.rules` | Atomic Design, SSR/SSG/CSR seçimi, güvenlik kuralları |
| 4:10–4:30 | `AGENTS.md`, `AI-LOG.md` | Yapay zekanın nasıl kullanıldığı |
