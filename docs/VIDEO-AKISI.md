# Demo videosu akışı (yaklaşık 7,5 dakika)

Videoda iki şey olmalı: hedef site ile **yan yana karşılaştırma** ve **arama → ürün → sepet → ödeme → sipariş** akışı.

## Çekimden önce
1. İki ayrı terminalde `npm run api` ve `npm run dev` çalıştırın.
2. İki tarayıcı penceresini yan yana koyun: solda https://dukkan.marmaracizgi.com.tr/, sağda http://localhost:3000.
3. Siteye giriş yapın, sepeti boşaltın. Gösterilecek sayfaları bir kez açın; ilk açılış yavaştır.
4. `.env` dosyası, şifreler ve kişisel sekmeler ekranda görünmesin; bildirimleri kapatın.
5. Kart adımında yalnızca deneme numarasını kullanın: 4242 4242 4242 4242, ileri bir tarih, CVC 123.

Ekran kaydı için Windows'ta `Win + Shift + R` yeterlidir.

## Akış
| Süre | Ekran | Anlatılacak |
|---|---|---|
| 0:00–0:30 | Ana sayfalar yan yana | Projenin adı, amacı ve kullanılan teknolojiler |
| 0:30–1:15 | Ana sayfa karşılaştırması | Menü, banner, ürün şeritleri; logo ve görsellerin telif nedeniyle yer tutucu olduğu |
| 1:15–2:00 | Kategori sayfaları yan yana | Filtre, sıralama, sayfalama |
| 2:00–2:40 | Ürün sayfaları yan yana | Galeri, sekmeler, yorumlar, benzer ürünler |
| 2:40–3:10 | Arama: "demir kanat" → ürün | Yazarken gelen öneriler, sonuç sayfası |
| 3:10–3:40 | Sepete ekle → mini sepet → `/sepet` | Adet değiştirme, ücretsiz kargo bilgisi |
| 3:40–5:00 | Adres → kargo → ödeme | Üç adım, boş formda hata mesajları, taksit, ödemenin simülasyon olduğu |
| 5:00–5:30 | Sipariş onayı → Siparişlerim | Siparişin Firebase'e kaydedildiği |
| 5:30–6:00 | Mobil görünüm (F12 → cihaz simgesi) | Mobil menü ve filtre çekmecesi |
| 6:00–7:00 | Kod: `components/`, `nuxt.config.ts > routeRules`, `firestore.rules` | Atomic Design, SSR/SSG/CSR seçimi, güvenlik kuralları |
| 7:00–7:30 | `AGENTS.md`, `AI-LOG.md` | Yapay zekanın nasıl kullanıldığı, kapanış |
