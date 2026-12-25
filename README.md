# Acil Servis Rehberi — Çok Dilli Hastane Kiosku

Diyarbakır'daki bir hastanenin acil servis girişinde dokunmatik kiosk ekranında çalışmak üzere geliştirilmiş **çok dilli (Türkçe, Kurdî / Kurmancî, العربية)** hasta yönlendirme, triyaj ön değerlendirme ve büyük kare fiş kesme web uygulamasıdır.

Telefonu olmayan, dijital sistemlere alışkın olmayan veya dil engeli yaşayan hastaların danışma kuyruğuna girmeden doğru acil birime ve doktora yönlendirilmesini amaçlar.

---

## Temel Özellikler

- **Çok Dilli ve RTL Destekli Arayüz**
  - **Türkçe**, **Kurdî (Kurmancî)** ve **Arapça (sağdan sola — RTL)** tam dil desteği.
  - Her dil için dokunmatik ekran içi **sanal klavye** (`TR Q`, `Kurmancî`, `Arapça`).
  - Türkçe ve Arapçada tarayıcı ses tanıma (Web Speech API) desteği; Kurmancîde mikrofon kural gereği gizlenir.
- **6 Adımlı Acil Servis Akışı**
  1. **Açılış ve Dil Seçimi**: Dil seçimi, büyük "Başla" butonu ve *"Bilgileriniz kaydedilmez"* gizlilik notu.
  2. **Şikayet Notu**: Sesli, sanal klavyeli veya hazır örnek cümle butonlarıyla şikayet girişi.
  3. **Kimlik Çip Okuma ve Sistem Doğrulaması**: T.C. kimlik kartı çip okuyucu simülasyonu veya büyük sayı tuşlarıyla 11 haneli T.C. kimlik doğrulaması (`ilk hane != 0`, 10. ve 11. hane kuralı). Sistemden yaş, cinsiyet, kronik not, güvence (`SGK` / `Özel Sigorta` / `Yok`) ve **öncelik durumu** çekilir.
  4. **Ateş Ölçer ve Nabız Kontrolü**: Temassız ateş ölçer okuması (`°C`), yüksek ateşte uyarı ve şikayet/yaş/ateş durumuna göre *"Hemşireden nabzınızı ölçmesini isteyin"* yönlendirmesi.
  5. **Acil Doktor ve Alan Yönlendirmesi**: Yeşil Alan / Sarı Alan muayene odası ve nöbetçi hekim önerisi.
  6. **Büyük Kare Fiş**: Acil sıra numarası, öncelik rozeti, yönlendirilen doktor/oda, hastanın şikayet notu, ölçülen ateş, nabız/hemşire notu, yaş, maskelenmiş T.C. (`*********XX`), güvence ve tarih-saat içeren yazdırılabilir büyük kare fiş.

---

## Güvenlik ve Gizlilik Kuralları

- **Öncelikli Acil Kapısı (Kırmızı Alan / 112)**: Göğüs ağrısı, nefes alamama, bilinç kaybı, felç belirtisi, şiddetli kanama, zehirlenme veya havale ifadelerinde standart akış durdurulur ve kırmızı tam ekran **112 / Kırmızı Alan** uyarısı gösterilir.
- **Teşhis ve İlaç Önerisi Yoktur**: Uygulama yalnızca acil birim/doktor yönlendirmesi yapar; her sonuç ekranında tıbbi uyarı yer alır.
- **Sıfır Kalıcı Veri**: T.C. kimlik numarası, güvence ve fiş bilgileri `localStorage`, `sessionStorage`, çerez veya veritabanında saklanmaz; yalnızca tarayıcı belleğinde tutulur.
- **60 Saniye Otomatik Temizleme**: 60 saniye boyunca etkileşim olmazsa (son 15 saniyede geri sayım uyarısıyla) tüm veriler bellekten silinir ve açılış ekranına dönülür.
- **Kiosk Erişilebilirliği**: Minimum `64px` buton yüksekliği, `22px+` okunaklı yazı boyutu, yüksek kontrastlı mavi-beyaz açık tema ve koyu tema uyumu, görünür klavye odağı (`focus-visible`).

---

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js `v22.18+` veya `v24+` (`npm start`, `server.ts` dosyasını doğrudan Node ile çalıştırır)
- npm

### Adımlar

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Ortam değişkenlerini ayarlayın (`.env.example` dosyasını referans alarak `.env` oluşturun):
   ```env
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   ```
   > Not: `GEMINI_API_KEY` yalnızca sunucu tarafındaki `/api/triage` uç noktası için kullanılır; yerel kural motoru tarafından doğrudan eşleştirilemeyen serbest şikayetlerde anonim şikayet metnini sınıflandırmak için çağrılır. Kişisel kimlik bilgisi sunucuya gönderilmez.

3. Geliştirme sunucusunu başlatın (`http://localhost:3000`):
   ```bash
   npm run dev
   ```

4. Üretim derlemesi ve çalıştırma:
   ```bash
   npm run build
   npm start
   ```

5. Tip denetimi ve testler:
   ```bash
   npm run lint
   npm test
   ```
   Testler TC kimlik doğrulamasını, acil belirti algılamayı ve üç dildeki örnek şikâyetlerin yönlendirmesini kapsar.

---

## Hastane Sistemine (HBYS & Donanım) Entegrasyon Noktası

Gerçek hastane kurulumunda kimlik çip okuyucu, HBYS/MERNİS hasta sorgusu, kızılötesi ateş ölçer ve nabız sensörü bağlantıları **`src/services/hospitalSystemAdapter.ts`** dosyası üzerinden değiştirilebilir:

- `readChipIdCard`: PC/SC veya WebUSB akıllı kart okuyucu entegrasyonu
- `fetchPatientFromHospitalSystem`: Hastane HBYS hasta demografi, öncelik ve güvence servisi
- `readThermometerSensor` / `readPulseSensor`: Kiosk seri port / WebHID sensör köprüsü

---

## Bilinen Sınırlar ve Test Edilmesi Gereken Noktalar

- **Dil Doğrulaması**: Kurmancî ve Arapça metinler, tıbbi yönlendirme ifadeleri ve acil anahtar kelimeler saha kullanımından önce anadili konuşan sağlık personeli tarafından kontrol edilmelidir.
- **Simüle Donanım Katmanı**: Çip okuyucu, ateş ölçer, nabız ölçer ve hasta kayıt sorgusu şu an demo/simülasyon adaptörü ile çalışmaktadır.
- **Ses Tanıma**: Web Speech API (`tr-TR` ve `ar-SA`) tarayıcı ve mikrofon iznine bağlıdır; kiosk tarayıcısında izinlerin önceden tanımlanması gerekir.
- **Yazdırma Testi**: Büyük kare fiş düzeni (`#kiosk-printable-ticket`) saha yazıcısında (termal veya A4) `window.print()` ile test edilmelidir.
