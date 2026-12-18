# Levanto analizi ve Egemen Yapı'ya uyarlama

Kaynak: `C:\Users\vtn\.gemini\antigravity\scratch\levanto\` (rapor, `index.html`, `style.css`, `script.js`, `hero.mp4`).
Kodun tamamı okundu, videoyu ffprobe ile ölçtüm. Rapordaki iddiaları kodla karşılaştırdım.

## 1. Rapor doğru mu? (kodla karşılaştırma)

| İddia | Sonuç |
|---|---|
| Sıfır kütüphane, saf JS | Doğru. `script.js` 219 satır, bağımlılık yok. |
| 490 kare, 8,167 sn | Yaklaşık. Gerçek dosya 486 kare, 8,100 sn. Kodda `FRAMES = 490` ve `dur = 8.167` var ama video yüklenince `v.duration` bunların yerine geçiyor, yani sonucu etkilemiyor. |
| 1284x716, 60 fps, hepsi keyframe | Doğru. 486 karenin 486'sı `I`. |
| ~41 MB, crf 12 | Doğru. 40,8 MB, ortalama 40,3 Mbps. |
| Tek mobil video | Doğru: mobilde de aynı 41 MB iniyor. Bizde ayrı mobil video var, burada Levanto'dan iyiyiz. |
| Header 0,35 ve 0,45'te renk değiştirir | Doğru (`nav-light` p>=0,35, `brand-light` p>=0,45). Bu eşikler tamamen kendi videosuna göre ayarlı. |

Raporda olmayan ama koddan çıkan ek bulgular:
- Rail rengi de ışığa göre değişiyor (`railEl.ink`, p<0,36 ve genişlik>860).
- Her başlık kartının `ink` varyantı var: açık duvar üstünde koyu yazı.
- Header, hero bittikten sonra koyu dolu zemine geçiyor (`solid`, hero alt kenarı ekranın %60'ının üstüne çıkınca).
- Mobilde hero 340vh'ye düşüyor, video 16:9 üstte, yazılar altta.
- Alçak yatay ekranda (<=520px) alt metinler ve rail gizleniyor.

## 2. Levanto'nun gerçekten iyi yaptığı şeyler (alınacaklar)

Bunların çoğu zaten bizim hero'da var (kodu o yapıdan taşıdım). Tablo, nelerin hazır nelerin eksik olduğunu gösteriyor.

| Teknik | Levanto | Bizde şu an | Karar |
|---|---|---|---|
| Blob yükleyici + yüzdeli açılış | Var | Var (`useHeroScrub`) | Hazır |
| Lerp 0,3 + seeked kapısı | Var | Var, ek olarak 250 ms güvenlik süresi | Hazır, bizimki daha sağlam |
| Safari prime (play/pause) | Var | Var | Hazır |
| Kelime maskeli h1 girişi | Var | Var | Hazır |
| Yazı aralıkları + `inert` | Var | Var | Hazır |
| Sağ ilerleme rayı + üst çubuk | Var | Var | Hazır |
| Hareket azaltma | Kısmi (animasyon kapatır, video yine scrub) | Daha iyi: video hiç yüklenmez, final kare gösterilir | Hazır, bizimki daha iyi |
| Ayrı mobil video | Yok | Var | Hazır |
| Işığa duyarlı header (menü ve logo farklı anda döner) | Var | Yok, sabit açık menü | Gerçek video gelince ekle (bkz. 5) |
| Başlık kartında `ink` (koyu yazı) varyantı | Var | Yok | Gerçek video gelince ekle |
| Hero bitince header'ın koyu dolu zemine geçmesi | Var | Yok (hero tek başına) | Alt bölümler gelince ekle |
| IntersectionObserver ile `rv`, `stagger`, `wipe` | Var | Yok (alt bölümler yok) | Alt bölümlerde `useReveal` hook'u |
| Sayaç animasyonu | Var | Yok | Sadece doğrulanabilir sayı verilirse (bkz. 4) |
| Kayan şerit (marquee) | Var | Yok | Ekle, kırmızı zeminde |
| 1px aralıklı mimari ızgara | Var | Yok | Ürün grupları için ekle |
| Boş içli, konturlu dev rakamlar | Var | Yok | Süreç adımlarında ekle |
| Dev altbilgi yazısı | Var | Yok | "EGEMEN YAPI" ile ekle |
| `scroll-margin-top` | Var | Yok | Bağlantılı bölümlerde ekle |

## 3. Levanto'dan kopyalamayacaklarımız (kendi kurallarımıza aykırı)

Ölçüp koddan çıkardığım sorunlar. Bunları aynen almak bizim erişilebilirlik ve doğruluk kurallarımızı bozar.

1. **Küçük yazılar.** Rail 10,5 px, kicker 11 px, logo altı 8,5 px, yükleme yüzdesi 10 px. Bizim alt sınırımız 12 px. Harf aralıklı büyük harf etiketleri kullanılacaksa 12 px altına inilmeyecek.
2. **Videonun üstündeki yazı kontrastı ölçülmemiş.** Yazıyı okutmak için `text-shadow` kullanıyor, bu bir kontrast garantisi değil. Bizde sol ve alt karartma katmanı var, gerçek video gelince yazı arkasındaki piksellerin kontrastı ölçülecek.
3. **Sayaçlar HTML'de `0` olarak başlıyor.** JS'siz ya da SSR'da kullanıcı sıfır görür. TanStack Start SSR yaptığı için gerçek değeri HTML'e yazıp animasyonu sonradan yapmak gerekir.
4. **Odak halkası sadece bağlantılarda** (`a:focus-visible`). Düğme ve form alanları unutulmuş. Bizde `.hero-btn` ve bağlantılarda var, ileride form alanlarına da eklenecek.
5. **`!important` ile renk ezme** (`.hbtn`, `.brand` mobilde). Bakımı zorlaştırır, bizim token yapımıza uymaz.
6. **Kurgusal sayılar ve iddialar.** "260+ banyo", "11 yıl", "2 yıl garanti", "kendi ekibimiz". Bizde bunların hiçbiri doğrulanmadan yazılmayacak (bkz. 4).
7. **Mobilde 41 MB video.** Bizde 6,9 MB mobil sürüm var, bu yön korunacak.
8. **Header menüsü mobilde bağlantıları tamamen gizliyor**, geriye sadece düğme kalıyor. Bizde mobil menü ayrıca tasarlanacak (açılır panel).

## 4. Egemen Yapı içeriğine eşleme (bölüm bölüm)

Levanto yapısı, bizim içeriğimiz. Her bölüm için neyin kullanılacağı ve neyin henüz bilinmediği:

| Sıra | Levanto bölümü | Egemen Yapı karşılığı | Dikkat |
|---|---|---|---|
| 1 | Loader | Panter logolu açılış (hazır) | - |
| 2 | Header | Logo plakası + menü + kırmızı "Fiyat sor" (hazır) | Mobil menü yok |
| 3 | Hero 400vh | Banyonun kurulumu, 7 aşama (hazır, geçici video) | Gerçek klipler bekleniyor |
| 4 | About + sayaçlar | Hakkımızda: Marmaraereğlisi, seramik, granit, porselen, banyo ürünleri | Sayaç için sizden gerçek sayı lazım (kuruluş yılı, ürün çeşidi, vb.). Sayı gelmezse sayaç yerine sade metin |
| 5 | Kırmızı marquee | Ürün grupları şeridi: Seramik, Granit, Porselen, Banyo dolabı, Armatür, Yapı kimyasalı | Marka kırmızısı (`#e30613`) tam burada işe yarar |
| 6 | Krem bant "Why Levanto" | "Metrajı söyleyin, ürün ve fiyat birlikte çıksın" tarzı tek cümlelik söz | "Lider", "garanti", "en uygun" gibi doğrulanamayan söz yok |
| 7 | Hizmetler 3x2 ızgara | Ürün grupları 3x2: yer karosu, duvar karosu, granit/porselen, banyo dolabı ve ayna, armatür ve robot duş, yapı kimyasalı | Altı grup, ikon yerine numara |
| 8 | Süreç 4 adım | Ürünü seç, metrajı ver, teklifi al, sevkiyat | Teslim süresi sözü yok, sadece adım sırası |
| 9 | Galeri "Our work" | Mağazadan kareler | Gerçek mağaza fotoğrafı lazım, şu an elimizde yok |
| 10 | Teklif kutusu | WhatsApp ve telefon, adres, çalışma saatleri | Mevcut sayfada var: Yeniçiftlik, Marmaraereğlisi, Tekirdağ; Pzt-Cmt 08:30-18:30; +90 532 677 61 52; muhasebe@egemenyapi.com |
| 11 | Dev altbilgi | "EGEMEN YAPI" dev yazı + Beal Studio kredisi | - |

Levanto'daki "Licensed and insured", "Our own crew", "Workmanship warranty" gibi satırlar bizde karşılıksız, aynen taşınmayacak.

## 5. Renk ve tipografi: Levanto paletinin Egemen Yapı'ya çevrilmesi

Levanto koyu espresso zemin, krem yazı, pirinç vurgu ve bordo mermer kullanıyor. Biz tek vurgu rengiyle çalışıyoruz: marka kırmızısı. Pirinç ve bordo rolleri birleşiyor.

| Levanto | Egemen Yapı karşılığı |
|---|---|
| `--bg` koyu espresso | Kömür siyahı (ör. `#0f0f10`) |
| `--cream` | Seramik beyazı (ör. `#f4f1ec`) |
| `--rosso` (bordo şerit, wipe, hover) | Marka kırmızısı `#e30613` |
| `--brass` (düğme, vurgu, çubuk) | Aynı kırmızı, ya da nötr açık taş tonu |
| `--sec`, `--mute` | Sıcak gri iki kademe |
| Marcellus / Figtree | DM Serif Display / Fira Sans (zaten kurulu) |

Ölçülen kontrastlar (hesaplandı):

| Çift | Oran | Sonuç |
|---|---|---|
| Beyaz yazı, kırmızı `#e30613` zemin | 4,88 | Normal yazıda geçer |
| `#e30613` yazı, `#0f0f10` zemin | 3,92 | Küçük yazıda kalır, sadece büyük yazı ve kontur için |
| `#e30613` yazı, `#f4f1ec` zemin | 4,33 | Küçük yazıda kalır |
| `#c40510` yazı, `#f4f1ec` zemin | 5,52 | Krem üstünde küçük kırmızı yazı için bu koyu ton |
| `#ff5a63` yazı, `#0f0f10` zemin | 6,29 | Koyu üstünde küçük kırmızı yazı için bu açık ton |
| `#f4f1ec` yazı, `#0f0f10` zemin | 17,01 | Gövde yazısı |

Sonuç: `#e30613` düğme zemini, şerit, wipe perdesi ve büyük başlık için. Küçük kırmızı yazı gerekiyorsa krem üstünde `#c40510`, koyu üstünde `#ff5a63` ailesi kullanılacak. Bu bir token kararı, uygulanırken `tokens` katmanına yazılacak ve kontrast kapısından geçirilecek.

Önerilen ritim (Levanto'daki koyu-açık-kırmızı dönüşümü): koyu hero, koyu hakkımızda, kırmızı şerit, krem bant, koyu ızgara, koyu süreç, krem galeri ya da koyu galeri, koyu teklif, koyu altbilgi.

## 6. Video: asıl çıkarılacak ders

Levanto'nun akıcılığı koddan çok videodan geliyor. Ölçülen değerler ve bizim gerçek klipler için hedef:

| Konu | Levanto | Bizim geçici | Gerçek video için hedef |
|---|---|---|---|
| Süre | 8,1 sn | 11,5 sn | 8 ila 11 sn. 400vh üzerinde 1 sn video yaklaşık 36 ila 50vh kaydırma eder; uzun video "yapışkan", kısa video "atlamalı" hisseder |
| Kare sayısı | 486 | 691 | 480 ila 660 |
| Kodlama | `-g 1`, crf 12 | `-g 1`, crf 20 | `-g 1`, crf 14 ile 16 dene, boyut ve görüntüyü birlikte ölç |
| Boyut | 40,8 MB | 27,4 MB | Masaüstü 25 ila 35 MB, mobil 7 ila 10 MB |
| FPS | 24'ten 60'a `minterpolate` | 60 sabit karelerle | Kling 24 fps verir; `minterpolate=fps=60:mi_mode=mci` ile 60'a çıkar, kaydırma pürüzsüzleşir |
| Kesim | AI bozulması başlamadan önce kırpılmış | - | Her klibin sonundaki bozulan kareler kırpılacak |

İki kritik uyarı:
- `minterpolate` hızlı hareket ve ince yinelenen desenlerde (karo derzleri) hayalet ve su gibi bozulma yapabilir. Karo döşeme klipleri elle denenmeli, bozuluyorsa 24 fps karelerin tekrarı ya da `mi_mode=blend` ile karşılaştırılmalı.
- Levanto tek, kesintisiz bir AI videosu. Bizimki 7 ayrı klibin birleşimi olacak. Klipler arası geçişte her klibin son karesi sonrakinin ilk karesi olarak verilmezse (Kling "Frames" modu) dikiş yeri görünür. Kamera sabit olduğu için bu kuralı yazılı şekilde koruyacağız.

## 7. Yayın ve performans (Levanto'da hiç yok, bizde gerekli)

- Vercel statik dosyaları varsayılan olarak her istekte doğrular. 27 MB videoyu önbelleğe almak için `/hero/*` altına uzun ömürlü `Cache-Control` başlığı (ve dosya adına sürüm) eklenmeli. Mevcut bir `vercel.json` var mı kontrol edilecek, henüz bakmadım.
- `public/hero/*.mp4` git'e girerse depo her videoda 27 MB büyür ve Lovable bağlantısı bundan etkilenir. Seçenekler: Git LFS, Vercel Blob ya da harici depolama. Gerçek video üretilince karar verilecek.
- SSR: sayaç ve `rv` hook'ları sunucuda gerçek değerle çizilmeli, tarayıcıda animasyonu sonradan başlatmalı.
- LCP: poster (`poster.jpg`) ilk boyamayı taşıyor. Gerçek videoda poster, final değil ilk kare olacak ve boyutu ölçülecek.

## 8. Önerilen uygulama sırası

1. Gerçek Kling kliplerini üret (7 klip, kamera sabit, son kare = sonraki ilk kare). Sizin tarafınız.
2. Klipleri birleştir, 60 fps'e çıkar, `-g 1` ile kodla, kare ve boyut ölç.
3. Hero'yu gerçek videoya göre ayarla: `from`/`to` aralıkları, ışığa duyarlı header eşikleri, `ink` varyantları, yazı arkası kontrast ölçümü.
4. Alt bölümleri sırayla ekle (4 ile 11), her biri ayrı küçük döngüde, sizin onayınızla. İlk iş marquee ve ürün ızgarası, çünkü gerçek veri gerektirmiyor.
5. `/hero` rotasını `/` ile değiştirmeden önce: SEO etiketleri (LocalBusiness, Search Console doğrulama etiketi korunacak), önbellek başlıkları, video depolama kararı.

## 9. Sizden gereken bilgiler

- Hakkımızda için doğrulanabilir 2 ila 3 sayı (kuruluş yılı, ürün çeşidi gibi). Yoksa sayaç koymuyoruz.
- Mağazadan gerçek fotoğraflar (galeri bölümü için).
- Marka logolarını (Vitra, Kale, Ege Seramik vb.) sitede kullanma izni ya da yazı olarak göstermek.
- Teklif için form mu, sadece WhatsApp mı.
