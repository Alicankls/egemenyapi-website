import { createFileRoute } from "@tanstack/react-router";
import heroInterior from "@/assets/hero-interior.jpg";
import tileTexture from "@/assets/tile-texture.jpg";
import catSeramik from "@/assets/cat-seramik.jpg";
import catBanyo from "@/assets/cat-banyo.jpg";
import catGranit from "@/assets/cat-granit.jpg";
import catInsaat from "@/assets/cat-insaat.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Mağazamız", href: "#magazamiz" },
  { label: "Referanslarımız", href: "#referanslar" },
  { label: "İletişim", href: "#iletisim" },
];

const CATEGORIES = [
  {
    n: "01",
    title: "Seramik & Porselen",
    desc: "Büyük ebat porselen karolar, sırlı granit ve mat/parlak duvar seramikleri.",
    img: catSeramik,
  },
  {
    n: "02",
    title: "Banyo Koleksiyonu",
    desc: "Vitrifiye, batarya, duş sistemleri ve mermer görünümlü porselen çözümleri.",
    img: catBanyo,
  },
  {
    n: "03",
    title: "Dış Cephe & Granit",
    desc: "Bahçe, teras ve peyzaj için dayanıklı granit ve traverten uygulamaları.",
    img: catGranit,
  },
  {
    n: "04",
    title: "İnşaat Malzemeleri",
    desc: "Çimento, yapı kimyasalları, izolasyon ve şantiye sarf malzemeleri toptan.",
    img: catInsaat,
  },
];

const PARTNERS = [
  "Vitra",
  "Kale",
  "Ege Seramik",
  "Anka Seramik",
  "Güral Porselen",
  "Qua Granite",
  "Seramiksan",
  "Termal Seramik",
  "Pera",
  "Bau",
];

const REFERENCES = [
  { title: "Rezidans Projesi", location: "İstanbul", year: "2024" },
  { title: "Villa Uygulaması", location: "Bodrum", year: "2024" },
  { title: "Otel & SPA", location: "Antalya", year: "2023" },
  { title: "Ofis Kulesi", location: "Ankara", year: "2023" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top contact bar */}
      <div className="bg-ink text-neutral-400 text-[10px] tracking-[0.25em] uppercase">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-2.5 flex justify-between items-center gap-6">
          <div className="flex gap-6 md:gap-10">
            <a href="tel:+905326776152" className="flex items-center gap-2 hover:text-white transition-colors">
              <PhoneIcon />
              <span className="hidden sm:inline">+90 (532) 677 61 52</span>
              <span className="sm:hidden">Ara</span>
            </a>
            <a
              href="mailto:muhasebe@egemenyapi.com"
              className="hidden md:flex items-center gap-2 hover:text-white transition-colors"
            >
              <MailIcon />
              muhasebe@egemenyapi.com
            </a>
          </div>
          <div className="hidden md:flex gap-3 text-neutral-500">
            <span className="text-white">TR</span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer transition-colors">EN</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
          <a href="#" className="flex flex-col leading-none">
            <span className="font-display text-2xl md:text-3xl tracking-tight text-ink">
              EGEMEN <span className="text-ember">YAPI</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-muted-foreground mt-1.5">
              Toptan Seramik ve İnşaat Malzemeleri
            </span>
          </a>
          <div className="hidden lg:flex gap-10 items-center uppercase text-[11px] font-bold tracking-[0.2em] text-ink-2">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-ember transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#iletisim"
              className="ml-4 px-6 py-3 bg-ink text-white hover:bg-ember transition-colors"
            >
              Teklif Al
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[92vh] min-h-[640px] bg-ink flex items-center overflow-hidden">
        <img
          src={heroInterior}
          alt="Egemen Yapı porselen karo uygulaması, modern iç mekan"
          width={1920}
          height={1088}
          className="absolute inset-0 w-full h-full object-cover opacity-55 hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="max-w-3xl fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-ember" />
              <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                Estetik & Dayanıklılık
              </span>
            </div>
            <h1 className="font-display text-white text-5xl md:text-7xl lg:text-[88px] leading-[1.02] mb-8">
              Yaşam Alanlarınıza <br />
              <span className="text-ember italic">Değer</span> Katıyoruz
            </h1>
            <p className="text-neutral-300 text-lg md:text-xl max-w-xl mb-12 font-light leading-relaxed">
              Sektörün öncü markalarının en seçkin seramik, granit ve porselen
              koleksiyonlarını mimari vizyonunuzla buluşturuyoruz.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#kategoriler"
                className="px-10 py-5 bg-ember hover:bg-ember-deep text-white text-[11px] font-bold tracking-[0.25em] uppercase transition-all shadow-2xl shadow-ember/20"
              >
                Koleksiyonu Keşfet
              </a>
              <a
                href="#magazamiz"
                className="px-10 py-5 border border-white/25 hover:bg-white hover:text-ink text-white text-[11px] font-bold tracking-[0.25em] uppercase transition-all"
              >
                Mağazamızı Gezin
              </a>
            </div>
          </div>
        </div>

        <div className="absolute right-8 bottom-10 hidden xl:flex flex-col items-center gap-6">
          <div className="w-px h-32 bg-gradient-to-b from-white/50 to-transparent" />
          <div className="rotate-90 origin-center text-white/50 text-[10px] tracking-[0.5em] uppercase whitespace-nowrap">
            Est. 2010 · İzmir
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-y-10 py-14">
          {[
            ["14+", "Yıllık Deneyim"],
            ["120+", "Marka & Koleksiyon"],
            ["800+", "Tamamlanan Proje"],
            ["24/7", "Toptan Destek"],
          ].map(([n, l]) => (
            <div key={l} className="text-center md:text-left border-l border-white/10 first:border-l-0 md:pl-8">
              <div className="font-display text-5xl md:text-6xl text-ember leading-none">
                {n}
              </div>
              <div className="mt-3 text-[10px] tracking-[0.35em] uppercase text-neutral-400">
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hakkımızda */}
      <section id="hakkimizda" className="relative py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src={tileTexture}
                alt="Doğal traverten porselen doku"
                width={1600}
                height={1000}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-ember text-white px-6 py-4 hidden md:block">
                <div className="font-display text-4xl leading-none">2010</div>
                <div className="text-[10px] tracking-[0.3em] uppercase mt-1">Kuruluş</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-ember" />
              <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                Hakkımızda
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-ink mb-8">
              Mimariye estetik, projeye <span className="italic text-ember">dayanıklılık</span> kazandırıyoruz.
            </h2>
            <p className="text-ink-3 text-lg leading-relaxed mb-6">
              Egemen Yapı; toptan seramik, granit, porselen ve inşaat
              malzemeleri alanında sektörün en prestijli markalarını tek
              çatı altında buluşturur. Mimarlar, müteahhitler ve
              uygulayıcılar için zamanında teslim, geniş stok ve uzman
              danışmanlık sağlıyoruz.
            </p>
            <p className="text-ink-3 text-lg leading-relaxed mb-10">
              Her metrekare kaplama, bir yaşam alanının karakterini
              belirler. Biz bu karakteri sizinle birlikte kuruyoruz.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                ["Toptan Fiyat", "Doğrudan üretici avantajı"],
                ["Geniş Stok", "Anında sevkiyat"],
                ["Uzman Ekip", "Proje bazlı danışmanlık"],
              ].map(([t, d]) => (
                <div key={t} className="border-t-2 border-ink pt-4">
                  <div className="font-display text-xl text-ink">{t}</div>
                  <div className="text-sm text-muted-foreground mt-1">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section id="kategoriler" className="bg-ink text-white py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-ember" />
                <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                  Koleksiyon
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
                Her yüzeyde, karakter.
              </h2>
            </div>
            <p className="text-neutral-400 max-w-sm text-base leading-relaxed border-l-2 border-ember pl-6">
              Klasik traverten dokusundan büyük ebat mat porselene; iç mekan ve
              dış cephe için kapsamlı çözümler.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((c) => (
              <article
                key={c.n}
                className="group relative aspect-[3/4] overflow-hidden bg-ink-2"
              >
                <img
                  src={c.img}
                  alt={c.title}
                  width={1200}
                  height={1500}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="relative h-full flex flex-col justify-between p-6">
                  <div className="text-ember font-display text-2xl">{c.n}</div>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-white mb-2 leading-tight">
                      {c.title}
                    </h3>
                    <p className="text-neutral-300 text-sm leading-relaxed max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                      {c.desc}
                    </p>
                    <div className="mt-4 flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-ember">
                      Keşfet
                      <span className="w-6 h-px bg-ember group-hover:w-12 transition-all" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Referanslar */}
      <section id="referanslar" className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-ember" />
            <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
              Referanslarımız
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-ink mb-16 max-w-3xl">
            Türkiye'nin dört bir yanında imzamız var.
          </h2>

          <div className="divide-y divide-border border-y border-border">
            {REFERENCES.map((r, i) => (
              <a
                key={r.title + i}
                href="#iletisim"
                className="group flex items-center justify-between py-8 md:py-10 hover:pl-6 transition-all"
              >
                <div className="flex items-baseline gap-6 md:gap-10">
                  <span className="text-muted-foreground text-sm tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl md:text-4xl text-ink group-hover:text-ember transition-colors">
                    {r.title}
                  </span>
                </div>
                <div className="flex items-center gap-6 md:gap-10 text-sm tracking-widest uppercase text-muted-foreground">
                  <span className="hidden md:inline">{r.location}</span>
                  <span className="tabular-nums">{r.year}</span>
                  <ArrowIcon />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partners marquee */}
      <section className="bg-bone py-20 border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 flex items-end justify-between gap-8 flex-wrap">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-ember" />
              <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                İş Ortaklarımız
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-ink leading-tight">
              Sektörün öncü markaları.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            Türkiye ve dünyanın önde gelen seramik & yapı markalarının resmi
            distribütörüyüz.
          </p>
        </div>
        <div className="relative w-full">
          <div className="flex marquee w-max gap-16 items-center">
            {[...PARTNERS, ...PARTNERS].map((p, i) => (
              <div
                key={i}
                className="font-display text-3xl md:text-4xl text-ink-3 hover:text-ember transition-colors whitespace-nowrap"
              >
                {p}
                <span className="text-ember mx-16">·</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* İletişim */}
      <section id="iletisim" className="relative bg-ink text-white py-28 md:py-36 overflow-hidden">
        <img
          src={tileTexture}
          alt=""
          width={1600}
          height={1000}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-ember" />
              <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                İletişim
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.03] mb-10">
              Projenize <span className="italic text-ember">değer</span> katmaya hazır mısınız?
            </h2>
            <p className="text-neutral-300 text-lg max-w-lg mb-12">
              Toptan fiyat teklifi, numune talebi veya proje danışmanlığı için
              bizimle iletişime geçin.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+905326776152"
                className="px-10 py-5 bg-ember hover:bg-ember-deep text-white text-[11px] font-bold tracking-[0.25em] uppercase transition-all"
              >
                Hemen Arayın
              </a>
              <a
                href="mailto:muhasebe@egemenyapi.com"
                className="px-10 py-5 border border-white/25 hover:bg-white hover:text-ink text-white text-[11px] font-bold tracking-[0.25em] uppercase transition-all"
              >
                E-posta Gönderin
              </a>
            </div>
          </div>

          <div id="magazamiz" className="lg:col-span-5 grid gap-6 content-start lg:pt-2">
            {[
              { k: "Telefon", v: "+90 (532) 677 61 52" },
              { k: "E-posta", v: "muhasebe@egemenyapi.com" },
              { k: "Mağaza", v: "Toptan seramik ve inşaat malzemeleri showroom" },
              { k: "Çalışma Saatleri", v: "Pzt – Cmt · 08:30 – 18:30" },
            ].map((r) => (
              <div key={r.k} className="border-t border-white/15 pt-5">
                <div className="text-[10px] tracking-[0.4em] uppercase text-ember mb-2">
                  {r.k}
                </div>
                <div className="font-display text-xl md:text-2xl text-white leading-snug">
                  {r.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-neutral-500 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs tracking-widest uppercase">
          <div className="font-display text-white text-lg tracking-tight normal-case">
            Egemen <span className="text-ember">Yapı</span>
          </div>
          <div>© {new Date().getFullYear()} Egemen Yapı. Tüm hakları saklıdır.</div>
          <div className="flex gap-6">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-white transition-colors">
                {n.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="w-6 h-6 text-ink group-hover:text-ember group-hover:translate-x-1 transition-all"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
