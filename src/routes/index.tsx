import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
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
  { label: "Koleksiyon", href: "#kategoriler" },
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
    desc: "Yapı kimyasalları, izolasyon ve şantiye sarf malzemeleri toptan.",
    img: catInsaat,
  },
];

const PARTNERS = [
  { name: "Vitra", logo: "/markalar/vitra.png" },
  { name: "Kale", logo: "/markalar/kale.png" },
  { name: "Ege Seramik", logo: "/markalar/ege-seramik.png" },
  { name: "Anka Seramik", logo: "/markalar/anka-seramik.png" },
  { name: "Güral Porselen", logo: "/markalar/gural-porselen.png" },
  { name: "Qua Granite", logo: "/markalar/qua-granite.png" },
  { name: "Seramiksan", logo: "/markalar/seramiksan.png" },
  { name: "Termal Seramik", logo: "/markalar/termal-seramik.png" },
  { name: "Pera", logo: "/markalar/pera.png" },
  { name: "Bau", logo: "/markalar/bau.png" },
];

const REFERENCES = [
  { title: "Rezidans Projesi", location: "İstanbul", year: "2024" },
  { title: "Villa Uygulaması", location: "Bodrum", year: "2024" },
  { title: "Otel & SPA", location: "Antalya", year: "2023" },
  { title: "Ofis Kulesi", location: "Ankara", year: "2023" },
];

const WHY_US = [
  {
    title: "Toptan Fiyat Garantisi",
    desc: "Doğrudan üretici anlaşmaları ile aracısız, projenize özel fiyatlandırma.",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Geniş Stok, Hızlı Sevkiyat",
    desc: "Geniş depo alanında binlerce kalem ürün anında sevkiyata hazır.",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    title: "Proje Danışmanlığı",
    desc: "Metraj hesabından ürün seçimine kadar uzman ekibimiz yanınızda.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Numune Desteği",
    desc: "Karar vermeden önce ürünleri yerinde görün; ücretsiz numune gönderimi.",
    icon: "M20 7l-8 10-4-4m-4 4h16M4 21h16",
  },
];

const FAQ = [
  {
    q: "Minimum sipariş miktarı var mı?",
    a: "Toptan satışlarımızda genellikle palet bazlı çalışıyoruz; ancak proje bazlı taleplerinizde esnek çözümler sunuyoruz. Detay için bizi arayın.",
  },
  {
    q: "Sevkiyat hangi bölgelere yapılıyor?",
    a: "Türkiye geneline anlaşmalı lojistik firmalarıyla sigortalı sevkiyat yapıyoruz. Tekirdağ ve çevresine kendi araçlarımızla hızlı teslimat sağlıyoruz.",
  },
  {
    q: "Numune talep edebilir miyim?",
    a: "Evet. Beğendiğiniz koleksiyonlardan ücretsiz numune gönderimi yapıyoruz; karar sürecinizi görerek ve dokunarak yönetebilirsiniz.",
  },
  {
    q: "Fiyat teklifi nasıl alabilirim?",
    a: "İletişim formunu doldurun veya bizi arayın; metraj ve ürün tercihlerinize göre 24 saat içinde yazılı teklif gönderiyoruz.",
  },
];

const PHONE = "+905326776152";
const PHONE_DISPLAY = "+90 (532) 677 61 52";
const EMAIL = "muhasebe@egemenyapi.com";
const WHATSAPP = "https://wa.me/905326776152?text=Merhaba%2C%20teklif%20almak%20istiyorum.";

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const topic = String(data.get("topic") || "");
    const msg = String(data.get("message") || "");
    const body = encodeURIComponent(
      `Ad Soyad: ${name}\nTelefon: ${phone}\nKonu: ${topic}\n\n${msg}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Teklif Talebi — ${topic || "Genel"}`,
    )}&body=${body}`;
    setSent(true);
    formRef.current?.reset();
    window.setTimeout(() => setSent(false), 6000);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top contact bar */}
      <div className="bg-ink text-neutral-400 text-[10px] tracking-[0.25em] uppercase">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-2.5 flex justify-between items-center gap-6">
          <div className="flex gap-6 md:gap-10">
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <PhoneIcon />
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
              <span className="sm:hidden">Ara</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="hidden md:flex items-center gap-2 hover:text-white transition-colors"
            >
              <MailIcon />
              {EMAIL}
            </a>
          </div>
          <div className="flex gap-6 items-center">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 hover:text-white transition-colors"
            >
              <WhatsappIcon className="w-3 h-3" />
              WhatsApp
            </a>
            <span className="hidden md:inline text-neutral-500">
              Pzt – Cmt · 08:30 – 18:30
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav
        className={`sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border transition-shadow ${
          scrolled ? "shadow-lg shadow-ink/5" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo-horizontal.svg"
              alt="Egemen Yapı — Toptan Seramik ve İnşaat Malzemeleri"
              className="h-14 md:h-16 w-auto"
            />
          </a>
          <div className="hidden lg:flex gap-10 items-center uppercase text-[11px] font-bold tracking-[0.2em] text-ink-2">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ember transition-colors">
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
          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden relative w-10 h-10 grid place-items-center text-ink"
          >
            <span
              className={`absolute block w-6 h-0.5 bg-current transition-all ${
                menuOpen ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute block w-6 h-0.5 bg-current transition-all ${
                menuOpen ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-ink text-white flex flex-col justify-center px-10 transition-all duration-300 lg:hidden ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-2">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-4xl py-3 border-b border-white/10 hover:text-ember transition-colors"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#iletisim"
            onClick={() => setMenuOpen(false)}
            className="mt-8 px-8 py-4 bg-ember text-center text-[11px] font-bold tracking-[0.25em] uppercase"
          >
            Teklif Al
          </a>
          <div className="mt-8 flex flex-col gap-3 text-sm text-neutral-400">
            <a href={`tel:${PHONE}`} className="hover:text-white">{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-[92vh] min-h-[640px] bg-ink flex items-center overflow-hidden">
        <img
          src={heroInterior}
          alt="Egemen Yapı porselen karo uygulaması, modern iç mekan"
          width={1920}
          height={1088}
          fetchPriority="high"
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
                href="#iletisim"
                className="px-10 py-5 border border-white/25 hover:bg-white hover:text-ink text-white text-[11px] font-bold tracking-[0.25em] uppercase transition-all"
              >
                Ücretsiz Teklif Alın
              </a>
            </div>
          </div>
        </div>

        <div className="absolute right-8 bottom-10 hidden xl:flex flex-col items-center gap-6">
          <div className="w-px h-32 bg-gradient-to-b from-white/50 to-transparent" />
          <div className="rotate-90 origin-center text-white/50 text-[10px] tracking-[0.5em] uppercase whitespace-nowrap">
            Marmaraereğlisi · Tekirdağ
          </div>
        </div>

        {/* scroll cue */}
        <a
          href="#hakkimizda"
          aria-label="Aşağı kaydır"
          className="absolute left-1/2 -translate-x-1/2 bottom-8 hidden md:flex flex-col items-center gap-2 text-white/60 hover:text-ember transition-colors"
        >
          <span className="text-[9px] tracking-[0.4em] uppercase">Keşfet</span>
          <span className="w-px h-10 bg-current scroll-cue" />
        </a>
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
            <div
              key={l}
              data-reveal
              className="text-center md:text-left border-l border-white/10 first:border-l-0 md:pl-8"
            >
              <div className="font-display text-5xl md:text-6xl text-ember leading-none">{n}</div>
              <div className="mt-3 text-[10px] tracking-[0.35em] uppercase text-neutral-400">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Hakkımızda */}
      <section id="hakkimizda" className="relative py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5" data-reveal>
            <div className="relative">
              <img
                src={tileTexture}
                alt="Doğal traverten porselen doku"
                width={1600}
                height={1000}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8" data-reveal>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-ember" />
              <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                Hakkımızda
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-ink mb-8">
              Mimariye estetik, projeye <span className="italic text-ember">dayanıklılık</span>{" "}
              kazandırıyoruz.
            </h2>
            <p className="text-ink-3 text-lg leading-relaxed mb-6">
              Egemen Yapı; toptan seramik, granit, porselen alanında sektörün en prestijli
              markalarını tek çatı altında buluşturur. Mimarlar, müteahhitler ve uygulayıcılar
              için zamanında teslim, geniş stok ve uzman danışmanlık sağlıyoruz.
            </p>
            <p className="text-ink-3 text-lg leading-relaxed mb-10">
              Her metrekare kaplama, bir yaşam alanının karakterini belirler. Biz bu karakteri
              sizinle birlikte kuruyoruz.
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

      {/* Neden Biz */}
      <section className="bg-bone py-24 md:py-32 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-4 mb-6" data-reveal>
            <div className="w-8 h-px bg-ember" />
            <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
              Neden Egemen Yapı?
            </span>
          </div>
          <h2
            className="font-display text-4xl md:text-6xl leading-[1.05] text-ink mb-16 max-w-3xl"
            data-reveal
          >
            Şantiyeden showroom'a güvenilir çözüm ortağınız.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {WHY_US.map((f, i) => (
              <div
                key={f.title}
                data-reveal
                style={{ transitionDelay: `${i * 60}ms` }}
                className="group bg-bone hover:bg-ink transition-colors duration-500 p-8 md:p-10"
              >
                <div className="w-12 h-12 grid place-items-center border border-ink/15 group-hover:border-ember text-ember mb-8 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d={f.icon} />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-ink group-hover:text-white mb-3 transition-colors leading-tight">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-neutral-400 leading-relaxed transition-colors">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section id="kategoriler" className="bg-ink text-white py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="max-w-2xl" data-reveal>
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
            <p
              className="text-neutral-400 max-w-sm text-base leading-relaxed border-l-2 border-ember pl-6"
              data-reveal
            >
              Klasik traverten dokusundan büyük ebat mat porselene; iç mekan ve dış cephe için
              kapsamlı çözümler.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((c, i) => (
              <article
                key={c.n}
                data-reveal
                style={{ transitionDelay: `${i * 70}ms` }}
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
                    <a
                      href="#iletisim"
                      className="mt-4 flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-ember"
                    >
                      Teklif İste
                      <span className="w-6 h-px bg-ember group-hover:w-12 transition-all" />
                    </a>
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
          <div className="flex items-center gap-4 mb-6" data-reveal>
            <div className="w-8 h-px bg-ember" />
            <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
              Referanslarımız
            </span>
          </div>
          <h2
            className="font-display text-4xl md:text-6xl leading-[1.05] text-ink mb-16 max-w-3xl"
            data-reveal
          >
            Türkiye'nin dört bir yanında imzamız var.
          </h2>

          <div className="divide-y divide-border border-y border-border" data-reveal>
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

      {/* Partners */}
      <section className="bg-bone py-20 md:py-28 border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex items-end justify-between gap-8 flex-wrap">
          <div data-reveal>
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
          <p className="max-w-xs text-sm text-muted-foreground" data-reveal>
            Türkiye ve dünyanın önde gelen seramik & yapı markaları ile çalışıyoruz.
          </p>
        </div>
        <div
          className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
          data-reveal
        >
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className="group relative h-28 md:h-32 bg-white border border-border grid place-items-center px-6 transition-all hover:border-ember/50 hover:shadow-lg hover:shadow-ink/5"
            >
              <span className="font-display text-xl md:text-2xl text-ink-3 text-center leading-tight">
                {p.name}
              </span>
              <img
                src={p.logo}
                alt={`${p.name} logosu`}
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
                className="absolute inset-0 m-auto max-h-14 md:max-h-16 max-w-[75%] w-auto object-contain bg-white grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </section>

      {/* SSS */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5" data-reveal>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-ember" />
              <span className="text-ember text-[10px] font-bold tracking-[0.4em] uppercase">
                Sık Sorulanlar
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.05] text-ink mb-6">
              Aklınıza takılanları yanıtlıyoruz.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Sipariş, sevkiyat ve numune süreçleri hakkında merak edilenler. Başka bir
              sorunuz varsa bize dilediğiniz kanaldan ulaşabilirsiniz.
            </p>
          </div>
          <div className="lg:col-span-7 divide-y divide-border border-y border-border" data-reveal>
            {FAQ.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                  >
                    <span className="font-display text-xl md:text-2xl text-ink group-hover:text-ember transition-colors">
                      {f.q}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 grid place-items-center border border-border text-ember transition-transform duration-300 ${
                        open ? "rotate-45 bg-ember text-white border-ember" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      open ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-muted-foreground leading-relaxed pr-10">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* İletişim + Form */}
      <section
        id="iletisim"
        className="relative bg-ink text-white py-28 md:py-36 overflow-hidden"
      >
        <img
          src={tileTexture}
          alt=""
          width={1600}
          height={1000}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6" data-reveal>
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
              Toptan fiyat teklifi, numune talebi veya proje danışmanlığı için formu doldurun —
              24 saat içinde dönüş yapalım.
            </p>

            {/* Quote form */}
            <form ref={formRef} onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 max-w-xl">
              <label className="flex flex-col gap-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400">
                  Ad Soyad *
                </span>
                <input
                  required
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="bg-white/5 border border-white/15 px-4 py-3.5 text-white placeholder:text-neutral-500 focus:border-ember focus:outline-none transition-colors"
                  placeholder="Adınız Soyadınız"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400">
                  Telefon *
                </span>
                <input
                  required
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="bg-white/5 border border-white/15 px-4 py-3.5 text-white placeholder:text-neutral-500 focus:border-ember focus:outline-none transition-colors"
                  placeholder="05__ ___ __ __"
                />
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400">
                  Konu
                </span>
                <select
                  name="topic"
                  className="bg-white/5 border border-white/15 px-4 py-3.5 text-white focus:border-ember focus:outline-none transition-colors [&>option]:text-ink"
                  defaultValue="Toptan Fiyat Teklifi"
                >
                  <option>Toptan Fiyat Teklifi</option>
                  <option>Numune Talebi</option>
                  <option>Proje Danışmanlığı</option>
                  <option>Diğer</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400">
                  Mesajınız
                </span>
                <textarea
                  name="message"
                  rows={4}
                  className="bg-white/5 border border-white/15 px-4 py-3.5 text-white placeholder:text-neutral-500 focus:border-ember focus:outline-none transition-colors resize-none"
                  placeholder="Metraj, ürün tercihi ve teslimat bölgesi gibi detayları paylaşabilirsiniz."
                />
              </label>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="px-10 py-5 bg-ember hover:bg-ember-deep text-white text-[11px] font-bold tracking-[0.25em] uppercase transition-all"
                >
                  Teklif Talebi Gönder
                </button>
                {sent && (
                  <span className="text-ember text-sm tracking-wide" role="status">
                    Talebiniz e-posta uygulamanıza aktarıldı. Teşekkürler!
                  </span>
                )}
              </div>
            </form>
          </div>

          <div
            id="magazamiz"
            className="lg:col-span-5 lg:col-start-8 grid gap-6 content-start lg:pt-2"
            data-reveal
          >
            {[
              { k: "Telefon", v: PHONE_DISPLAY, href: `tel:${PHONE}` },
              { k: "WhatsApp", v: "Hızlı teklif hattı", href: WHATSAPP },
              { k: "E-posta", v: EMAIL, href: `mailto:${EMAIL}` },
              { k: "Adres", v: "Yeniçiftlik, Marmaraereğlisi · Tekirdağ" },
              { k: "Çalışma Saatleri", v: "Pzt – Cmt · 08:30 – 18:30" },
            ].map((r) => (
              <div key={r.k} className="border-t border-white/15 pt-5">
                <div className="text-[10px] tracking-[0.4em] uppercase text-ember mb-2">{r.k}</div>
                {r.href ? (
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel={r.href.startsWith("http") ? "noreferrer" : undefined}
                    className="font-display text-xl md:text-2xl text-white leading-snug hover:text-ember transition-colors"
                  >
                    {r.v}
                  </a>
                ) : (
                  <div className="font-display text-xl md:text-2xl text-white leading-snug">
                    {r.v}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-neutral-500 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <a href="#" className="flex items-center gap-3 mb-5">
                <img
                  src="/favicon.png"
                  alt="Egemen Yapı amblem"
                  className="w-11 h-11 rounded-md shadow-lg"
                />
                <span className="font-display text-white text-2xl tracking-tight">
                  Egemen <span className="text-ember">Yapı</span>
                </span>
              </a>
              <p className="text-sm leading-relaxed max-w-sm text-neutral-400">
                Toptan seramik, granit, porselen ve inşaat malzemelerinde güvenilir tedarik
                ortağınız.
              </p>
            </div>
            <div className="md:col-span-3">
              <div className="text-[10px] tracking-[0.35em] uppercase text-white mb-5">Menü</div>
              <ul className="flex flex-col gap-3 text-sm">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="hover:text-white transition-colors">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4">
              <div className="text-[10px] tracking-[0.35em] uppercase text-white mb-5">
                İletişim
              </div>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <a href={`tel:${PHONE}`} className="hover:text-white transition-colors">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">
                    {EMAIL}
                  </a>
                </li>
                <li className="text-neutral-500">Yeniçiftlik, Marmaraereğlisi · Tekirdağ</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs tracking-widest uppercase">
            <div>© {new Date().getFullYear()} Egemen Yapı. Tüm hakları saklıdır.</div>
            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-2"
              aria-label="Sayfa başına dön"
            >
              Yukarı Dön ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp ile yazın"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-ember hover:bg-ember-deep text-white grid place-items-center shadow-2xl shadow-ember/30 transition-all hover:scale-105"
      >
        <WhatsappIcon className="w-7 h-7" />
      </a>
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

function WhatsappIcon({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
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
