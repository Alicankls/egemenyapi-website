# Hero: kaydırmayla kurulan banyo (Levanto yapısı, Egemen Yapı içeriği)

Durum: tasarım onaylandı (sohbette), yazılı belge incelemesi bekliyor. Kapsam yalnızca hero. Sayfanın geri kalanı ayrı döngü.

## Amaç
Kullanıcı kaydırdıkça ham bir oda adım adım bitmiş bir banyoya dönüşür (karo, duşakabin, robot duş takımı, armatür, dolap, ayna, küvet). Son anda pars sağdaki pencere tarafından içeri girer. Hedef: ilk izlenim, ürün çeşitliliğini göstermek, "WhatsApp'tan fiyat sor" ve "Hemen ara" tıklaması.

Referans: ramanstudio.com/work-demos/levanto (yalnızca teknik yapı alınır; görsel, metin ve vaat kopyalanmaz).

## Mekanizma
- Tek MP4, **tüm kareler keyframe (all-intra)**, ara-kare ile 60 fps. Oynatılmaz; kaydırma ilerlemesi p (0-1) `video.currentTime = p * duration` olarak uygulanır.
- `requestAnimationFrame` döngüsünde yumuşatma `cur += (target - cur) * 0.3`. Önceki `seeked` bitmeden yeni seek istenmez. Kaydırma sırasında React state güncellenmez; ref ve doğrudan DOM.
- Hero kabuğu `400vh`, içinde `position: sticky; height: 100vh` sahne. İlerleme: `p = clamp(-rect.top / (heroH - innerHeight), 0, 1)`.
- Yükleme: video `fetch` ile akıtılarak belleğe alınır, "YÜKLENİYOR · %N" gösterilir, Blob URL'e bağlanır. Video hazır olunca yükleme ekranı yukarı kayarak açılır; o zamana kadar kaydırma kilitli. Zaman aşımı sigortaları (3 sn hata, 60 sn üst sınır). iOS için kısa prime (play, pause, currentTime=0.001).
- İlk kare `poster` olarak normal `<img>` (LCP).

## Sahneler (7 aşama, kaydırma aralıkları başlangıçta eşit, sonra kareye göre ayarlanır)
Kamera sabit geniş çekim. Her klibin bitiş karesi sonrakinin başlangıç karesi.

| # | Aşama | Etiket | Ürün grubu |
|---|-------|--------|------------|
| 1 | Ham oda (açılış, h1) | - | genel |
| 2 | Kırmızı su yalıtımı | 01 Yalıtım | yapı kimyasalları |
| 3 | Duvar karoları | 02 Duvar | duvar porseleni |
| 4 | Zemin karoları | 03 Zemin | yer karosu |
| 5 | Duşakabin, robot duş takımı, ışıklı niş | 04 Duş | duşakabin, duş sistemi |
| 6 | Banyo dolabı, lavabo, armatür, ışıklı aynalar | 05 Dolap ve ayna | banyo mobilyası, armatür |
| 7 | Küvet, ışıklar, pars girişi, CTA | 06 Hazır | küvet, aksesuar |

Metinler taslaktır, firma onayı gerekir. "Kendi ustamız", "X günde teslim", "garanti" gibi kanıtsız vaat yoktur.

## Ekran öğeleri
- Her aşamada: küçük etiket, DM Serif Display başlık (en az 2,5x gövde), iki satır metin. Metin bloğu kendi aralığında girer-çıkar (`data-a`/`data-b`, aralık dışında `visibility:hidden` ve `inert`).
- Açılış h1 kelimeleri maskeden aşağıdan yükselir.
- Sağda dikey aşama rayı (Yalıtım, Duvar, Zemin, Duş, Dolap, Işık). Üstte ince ilerleme çubuğu. Altta "Odanın kurulumunu izlemek için kaydırın" ipucu (ilk kaydırmada kaybolur).
- Menü hero'da şeffaf; metin rengi o andaki kare parlaklığına göre elle ölçülen eşiklerle açık/koyu döner. Hero bitince dolu zemin.
- Son aşamada kırmızı `#e30613` dolgulu düğmeler: "WhatsApp'tan fiyat sor" ve "Hemen ara". Koyu zeminde kırmızı yazı yok.
- Hero zemini koyu kahve-siyah; pirinç yalnızca videodan gelir. Gövde yazı tipi kurulu olan Fira Sans (ek bağımlılık yok). Logo siyah panter olduğu için krem plaka üzerinde gösterilir.
- Menü rengi sabit açık: tüm kareler koyu olduğundan parlaklığa göre renk dönüşü uygulanmadı; gerçek videoda parlak kare çıkarsa eklenir.
- Okunabilirlik: metnin oturduğu köşede videodan bağımsız yumuşak karartma katmanı.

## Duyarlılık ve erişilebilirlik
- `prefers-reduced-motion`: video kaydırmaya bağlanmaz, final kare (pars dahil) sabit, tüm aşama metinleri alt alta okunur.
- Mobil: video 16:9 üstte, aktif aşama metni altta; ayrı küçük sürüm (düşük çözünürlük, daha kısa). Rayı gizle.
- Tüm metinler gerçek HTML; video `aria-hidden`. Düğmeler 24 px üstü hedef, görünür odak halkası.
- Sekme gizliyken döngü durur.

## Video üretim hattı
1. Mevcut `taslak/banyo-kareleri` ve kullanıcının final fotoğrafı (pars dahil) başlangıç/bitiş karesi olarak kontrol edilir; kadraj kayması varsa raporlanır.
2. Kullanıcı Kling'de 7 klibi üretir (sabit kamera, Frames modu). Her klip için istem ve başlangıç/bitiş karesi hazırlanır (`taslak/banyo-video-senaryosu.md` sabit kameraya göre güncellenir).
3. ffmpeg: klipleri birleştir, "yerleşme" anlarını tutup hızlandırarak toplam yaklaşık 12-14 sn yap, `minterpolate` ile 60 fps, all-intra H.264 (`-g 1`), crf'yi boyut hedefine göre ayarla. Çıktı: masaüstü (~25 MB hedef, ölçülerek doğrulanır) ve mobil sürüm, poster JPG.
4. Gerçek klipler gelene kadar mevcut karelerden `xfade` ile geçici test videosu üretilir; sahne motoru onunla kurulup denenir.

## Dosyalar (öneri)
- `src/routes/index.tsx`: yalnızca hero'yu mount eder (mevcut "yapım aşamasında" sayfası hero onaylanana kadar ayrı dalda kalır).
- `src/components/hero/ScrollHero.tsx`: sahne, döngü, yükleme.
- `src/components/hero/hero-stages.ts`: aşama verisi (etiket, başlık, metin, aralık).
- `src/components/hero/hero.css`: stiller (Levanto'daki gibi tek dosya, tokenlar `:root` değişkeni).
- `public/hero/hero.mp4`, `hero-mobile.mp4`, `poster.jpg`.

## Doğrulama
- `vite build` geçer; tarayıcıda her aşama aralığında ekran görüntüsü ve metin kontrolü.
- Gerçek ölçüm: video boyutu, ilk yükleme süresi, 280/320/414 px yatay taşma, reduced-motion, klavye ile düğmelere erişim.
- Öznel kalite (kare akışı, yazı okunurluğu) kullanıcı gözüyle onaylanır; otomatik "güzel" iddiası yapılmaz.

## Riskler
- Boyut: 12-14 sn all-intra dosya 25 MB'ı aşabilir. Ölçüp crf/çözünürlük/süre ayarlanır; gerekirse küçük GOP (2-4) denenir.
- Safari/iOS seek gecikmesi: prime ve `seeked` kapısı; gerçek cihazda test edilmeli.
- AI klip kayması: sabit kamera, kare eşleştirme, gerekirse kısa çapraz geçiş.
- Pars sahnesi tutarlılığı: finalde bitiş karesi kullanıcının onayladığı foto olmalı.

## Kapsam dışı
Hero sonrası bölümler, tam SEO şeması, form, galeri. Ayrı döngülerde.
