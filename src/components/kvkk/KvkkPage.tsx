import { SiteHeader } from "@/components/hero/SiteHeader";
import { Footer } from "@/components/sections/Footer";
import "./kvkk.css";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Veri sorumlusu",
    body: [
      "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu Egemen Yapı'dır.",
      "Adres: Yeniçiftlik, 59760 Marmaraereğlisi/Tekirdağ. Vergi numarası: 25220040780. E-posta: muhasebe@egemenyapi.com.",
    ],
  },
  {
    title: "2. İşlenen kişisel veriler",
    body: [
      "İletişim formunu doldurduğunuzda yazdığınız ad soyad, telefon numarası, konu ve mesaj bilgileri işlenir.",
      "Bu bilgiler sitemizde saklanmaz ve bir veri tabanına kaydedilmez. Formdaki Gönder düğmesi, bilgilerinizi hazır bir mesaj olarak WhatsApp'ta açar. Mesajı gönderme kararı size aittir.",
    ],
  },
  {
    title: "3. İşleme amacı ve hukuki sebep",
    body: [
      "Verileriniz; fiyat teklifi, ürün ve sipariş taleplerinize dönüş yapmak ve sizinle iletişim kurmak amacıyla işlenir.",
      "Hukuki sebep, KVKK madde 5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması) ve 5/2-f (veri sorumlusunun meşru menfaati) bentleridir.",
    ],
  },
  {
    title: "4. Verilerin aktarılması",
    body: [
      "Mesajınız WhatsApp üzerinden bize ulaştığında WhatsApp (Meta) altyapısından geçer; bu aktarım kendi gizlilik koşullarına tabidir.",
      "Verileriniz yasal bir zorunluluk olmadıkça üçüncü kişilerle paylaşılmaz.",
    ],
  },
  {
    title: "5. Çerezler ve harici içerik",
    body: [
      "Sitemiz analiz veya reklam amaçlı çerez kullanmaz.",
      "İletişim sayfasındaki harita Google Haritalar'dan yüklenir. Haritayı görüntülediğinizde Google, kendi politikası kapsamında IP adresinizi ve cihaz bilgilerinizi işleyebilir.",
    ],
  },
  {
    title: "6. Saklama süresi",
    body: [
      "Sitemiz verilerinizi saklamaz. WhatsApp üzerinden bize ilettiğiniz yazışmalar, talebinizin gerektirdiği süre boyunca ve ilgili mevzuattaki zamanaşımı süreleri içinde tutulur.",
    ],
  },
  {
    title: "7. Haklarınız",
    body: [
      "KVKK madde 11 uyarınca şu haklara sahipsiniz: verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan kişilere bildirilmesini isteme, otomatik sistemlerle aleyhinize bir sonuç çıkmasına itiraz etme ve zarara uğrarsanız tazminat talep etme.",
    ],
  },
  {
    title: "8. Başvuru yöntemi",
    body: [
      "Taleplerinizi muhasebe@egemenyapi.com adresine e-posta ile veya yukarıdaki adrese yazılı olarak iletebilirsiniz. Başvurunuza iş günleri içinde en geç 1 gün içinde dönülür.",
      "Cevabımızı yetersiz bulursanız Kişisel Verileri Koruma Kurumu'na şikâyette bulunma hakkınız saklıdır.",
    ],
  },
];

export function KvkkPage() {
  return (
    <div className="hero-root kv">
      <SiteHeader />
      <main>
        <section data-header-light className="kv-top" aria-labelledby="kv-h1">
          <div className="kv-in">
            <span className="kv-kick">Kişisel verilerin korunması</span>
            <h1 id="kv-h1" className="kv-h1">KVKK Aydınlatma Metni</h1>
            <p className="kv-lead">Verilerinizi neden, nasıl ve ne kadar süre işlediğimizi açıkça anlatıyoruz.</p>
            <div className="kv-body">
              {SECTIONS.map((s) => (
                <section key={s.title} aria-labelledby={"kv-" + s.title.split(".")[0]}>
                  <h2 id={"kv-" + s.title.split(".")[0]}>{s.title}</h2>
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              ))}
              <p className="kv-date">Son güncelleme: Aralık 2026</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
