# Fısıltı — Uykuda Telkin

Kendi sesinle telkin kaydeden, uyurken arka planda döngüde çalan basit bir web uygulaması.

## GitHub'a yükleme (GitHub Pages ile yayınlama)

Mikrofon izni ve arka planda güvenilir çalma için uygulamanın **https** üzerinden açılması gerekiyor — bu yüzden dosyayı doğrudan telefonda açmak yerine GitHub Pages'e yüklemen en sağlıklısı.

1. GitHub'da yeni bir repo oluştur (ör. `fisilti`), public olarak.
2. Bu klasördeki 8 dosyayı repoya yükle (sürükle-bırak ile "Add file → Upload files" de olur):
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
   - `icon-192-maskable.png`
   - `icon-512-maskable.png`
   - `seed-boks.webm` (uygulama ilk açıldığında kayıtlar listesinde otomatik hazır gelen ses)
3. Repo ayarlarına git: **Settings → Pages**.
4. "Build and deployment" altında **Source: Deploy from a branch**, **Branch: main / (root)** seç, kaydet.
5. Birkaç dakika içinde `https://kullanici-adin.github.io/fisilti/` adresi aktif olur.

## Ana ekrana ekleme

Yayınlanan linki telefonunda tarayıcıda aç:

- **Android (Chrome)**: Sağ üstteki ⋮ menüsü → "Ana ekrana ekle" / "Uygulamayı yükle".
- **iPhone (Safari)**: Paylaş butonu (kare + ok) → "Ana Ekrana Ekle".

Bu şekilde eklendiğinde uygulama tam ekran açılır, simgesi ve ismi ("Fısıltı") olur, kilit ekranında oynat/durdur kontrolü çıkar.

## Bilinmesi gerekenler

- Uygulama ilk açıldığında "Boks" adıyla hazır bir kayıt otomatik geliyor — bu `seed-boks.webm` dosyasından geliyor, yalnızca bir kere eklenir (silsen bile geri gelmez). İstersen kalem (düzenle) ikonuyla ismini değiştirebilir ya da silebilirsin.
- Kayıtlar artık cihazda **kalıcı** olarak saklanıyor (IndexedDB) — sayfayı kapatıp açsan, telefonu yeniden başlatsan bile kayıtların duruyor. Yalnızca tarayıcı verilerini elle temizlersen silinir.
- En kesintisiz gece deneyimi için **tek bir kayıt seçip boşluğu "Yok" bırak** — bu modda tarayıcının kendi döngü mekanizması kullanılır ve ekran kilitliyken en dayanıklı seçenektir. Birden fazla kayıt sırayla çalıyorsa ekranı karartıp kilitlemeden bırakmak daha güvenli.
- Mikrofon izni ilk kayıtta istenir; reddedersen "İzni tekrar dene" butonuyla yeniden isteyebilirsin, ya da tarayıcının adres çubuğundaki site ayarlarından elle izin verebilirsin.

## Güncelleme sonrası uygulama hâlâ eski haliyle açılıyorsa

Uygulama çevrimdışı çalışabilsin diye bir "service worker" (arka planda çalışan önbellekleyici) kullanıyor. Yeni dosyaları GitHub'a yükledikten sonra telefonunda hâlâ eski sürüm görünüyorsa (eski hatalar duruyor, "Boks" kaydı gelmiyor vb.), bunun nedeni telefonunun önceki sürümü önbellekte tutuyor olması — GitHub'a doğru yüklemiş olsan bile. Çözmek için, en garantilisinden en basitine:

1. **En kesin çözüm**: Ana ekrandaki uygulama ikonunu sil, sonra tarayıcında siteye gir → adres çubuğundaki kilit/site ayarları simgesine dokun → "Site verilerini temizle" / "Clear site data" de. Sonra sayfayı yeniden aç ve tekrar ana ekrana ekle.
2. **Daha basit**: Sayfayı art arda 2 kere yenile (tamamen kapatıp yeniden aç, 2 kez). Arka planda yeni sürüm kendini güncelleyip devreye giriyor ama bir yenilemede her zaman yetişemeyebiliyor.

Bundan sonraki güncellemelerde bu sorunu büyük ölçüde azalttım (service worker artık ana sayfayı her açılışta önce internetten almayı deniyor), ama tam garanti için her güncellemeden sonra yukarıdaki 2. yöntemi (sayfayı 2 kere yenileme) uygulaman yeterli olacak.
