import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/hero/SiteHeader";
import { Footer } from "@/components/sections/Footer";
import { useReveal } from "@/components/sections/useReveal";
import { CountText, useParallax } from "@/components/sections/motion";
import "./about-page.css";

const ico = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const VALUES = [
  {
    title: "Güler Yüzlü Hizmet",
    text: "Sevecen ve samimi bir ilgiyle karşılar, ihtiyacınızı dinler, size uygun çözümü birlikte buluruz.",
    icon: ico(<><circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9.5h.01M15 9.5h.01" /></>),
  },
  {
    title: "Kaliteli Ürün",
    text: "Sunduğumuz seramik, granit ve porselen ürünlerde kaliteden ödün vermeyiz.",
    icon: ico(<><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></>),
  },
  {
    title: "Yenilikçi ve Tasarımsal Güç",
    text: "Güncel desenleri ve yeni nesil ürünleri takip eder, tasarım gücümüzle projenize yön veririz.",
    icon: ico(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" /></>),
  },
  {
    title: "Çevreye Duyarlılık",
    text: "Çevre standartlarına ve mevzuata bağlı çalışır, sürdürülebilir çözümleri destekleriz.",
    icon: ico(<><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 12-4 16-9 16z" /><path d="M4 21c2-6 5-9 9-11" /></>),
  },
];

const VISION = [
  "Müşteri memnuniyetini en üst seviyeye taşımak",
  "Katma değerli ve kârlı ürünlerle sürdürülebilir büyüme sağlamak",
  "Teknolojik yenilikleri iş süreçlerine entegre ederek rekabetçi kalmak",
];

const MISSION = [
  "Ulusal ve uluslararası standartlarda seramik, karo ve fayans satışı yapmak",
  "Yenilikçi anlayışla seramik sektörünün gelişiminde önemli rol oynamak",
  "Çevreye duyarlı ve mevzuata tam uyumlu bir politika izlemek",
  "Sürdürülebilir ve verimli çözümlerle topluma katkı sağlamak",
  "Tüm paydaşlarına karşı etik ve sorumlu iş yapış biçimini benimsemek",
];

const Tick = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/** Kolaj katmanlari kaydirirken ve fareyle farkli hizlarda kayar (derinlik hissi). */
function useCollageDepth(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const box = ref.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const figs = Array.from(box.querySelectorAll<HTMLElement>("figure"));
    const depth = [-26, 34, -52]; // px; isaret yonu, buyukluk hizi belirler
    let mx = 0;
    let my = 0;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const r = box.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      figs.forEach((f, i) => {
        const d = depth[i] ?? 0;
        f.style.transform = `translate3d(${(mx * d * 0.5).toFixed(1)}px, ${(p * d + my * d * 0.5).toFixed(1)}px, 0)`;
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      queue();
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
      queue();
    };
    apply();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

/** Karakter kartı: fareyle hafifçe eğilir, kaydırırken görsel kendi içinde yavaşça kayar. */
function useCharacterCard(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const card = ref.current;
    if (!card || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = card.querySelector<HTMLElement>("img");
    const chips = Array.from(card.parentElement?.querySelectorAll<HTMLElement>(".ap-chip") ?? []);
    let raf = 0;
    let rx = 0;
    let ry = 0;
    const apply = () => {
      raf = 0;
      const r = card.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (img) img.style.transform = `translate3d(${(ry * -2).toFixed(1)}px, ${(p * -18).toFixed(1)}px, 0) scale(1.1)`;
      chips.forEach((c, i) => {
        c.style.transform = `translate3d(${(ry * (i ? 3 : -3)).toFixed(1)}px, ${(p * (i ? 22 : -22)).toFixed(1)}px, 0)`;
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = card.getBoundingClientRect();
      ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
      rx = -((e.clientY - r.top) / r.height - 0.5) * 7;
      queue();
    };
    const onLeave = () => {
      rx = 0;
      ry = 0;
      queue();
    };
    apply();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

export function AboutPage() {
  useParallax();
  const framesRef = useRef<HTMLDivElement>(null);
  useCollageDepth(framesRef);
  const charRef = useRef<HTMLDivElement>(null);
  useCharacterCard(charRef);
  const r1 = useReveal<HTMLElement>(0.1);
  const r2 = useReveal<HTMLElement>(0.15);
  const r3 = useReveal<HTMLElement>(0.15);
  const r4 = useReveal<HTMLElement>(0.1);
  const r5 = useReveal<HTMLElement>(0.2);
  const r6 = useReveal<HTMLElement>(0.15);

  return (
    <div className="hero-root ap">
      <SiteHeader />
      <main>
        <section ref={r1} data-header-light className="ap-top" aria-labelledby="ap-h1">
          <div className="ap-in">
            <span className="ap-kick">Hakkımızda</span>
            <h1 id="ap-h1" className="ap-h1">
              Trakya'nın Lider <em>Seramikçisi</em>
            </h1>
            <p className="ap-lead">
              15 yılı aşkın süredir seramik, granit ve porselen ürünlerini toptan ve perakende sunuyoruz. <strong>Kaliteyi, tasarımı ve güler yüzü</strong> aynı çatı altında topluyoruz.
            </p>
          </div>
        </section>

        <section ref={r2} data-header-light className="ap-story" aria-labelledby="ap-story-h">
          <div className="ap-in ap-story__grid">
            <div className="ap-photo ap-char">
              <div ref={charRef} className="ap-char__card">
                <img
                  src="/hero/hikaye-karakter.jpg"
                  width={1200}
                  height={1200}
                  loading="lazy"
                  alt="Egemen Yapı ofisinde masa başında oturan, çizgi film tarzında çizilmiş karakter"
                />
              </div>
              <span className="ap-chip ap-chip--a">
                <small>Kurucu</small>
                Hüseyin Ege
              </span>
              <span className="ap-chip ap-chip--b">
                <small>Yolu sürdüren</small>
                Egemen Ege
              </span>
            </div>
            <div className="ap-story__text">
              <span className="ap-kick">Hikâyemiz</span>
              <h2 id="ap-story-h" className="ap-h2">
                15 Yılı Aşkın <em>Aynı Tutku</em>
              </h2>
              <p>
                Egemen Yapı'yı <strong>Hüseyin Ege</strong> kurdu, bugün <strong>Egemen Ege</strong> aynı özenle devam ettiriyor. Marmaraereğlisi'nde başlayan bu yolculukta Trakya'nın lider seramikçilerinden biri olmanın gururunu taşıyoruz.
              </p>
              <p>
                Bizi güçlü yapan, ürünü kadar insanı da önemsememiz. Güler yüzlü, sevecen ve samimi bir hizmetle her müşterimizi dinler, ihtiyacına en uygun çözümü birlikte buluruz.
              </p>
              <dl className="ap-facts">
                <div><dt><CountText text="15+" /></dt><dd>yılı aşkın süredir</dd></div>
                <div><dt><CountText text="800+" /></dt><dd>tamamlanan proje</dd></div>
                <div><dt><CountText text="%100" /></dt><dd>müşteri memnuniyeti</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section ref={r3} data-header-light className="ap-values" aria-labelledby="ap-values-h">
          <div className="ap-in">
            <header className="ap-center">
              <span className="ap-kick">Değerlerimiz</span>
              <h2 id="ap-values-h" className="ap-h2">
                Bizi Biz Yapan <em>Değerler</em>
              </h2>
            </header>
            <ul className="ap-vgrid">
              {VALUES.map((v, i) => (
                <li key={v.title} style={{ ["--i" as string]: i }}>
                  <span className="ap-vico">{v.icon}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={r6} data-header-light className="ap-frames" aria-labelledby="ap-frames-h">
          <div className="ap-in">
            <header className="ap-center">
              <span className="ap-kick">İlham</span>
              <h2 id="ap-frames-h" className="ap-h2">
                Her Banyo <em>Bir Hikâye</em>
              </h2>
            </header>
            <div ref={framesRef} className="ap-frames__row">
              <figure>
                <img src="/hero/hikaye-yesil.jpg" width={736} height={1177} loading="lazy"
                  alt="Koyu yeşil mermer kaplı, cam duşakabinli ve taş lavabolu banyo" />
              </figure>
              <figure>
                <img src="/hero/hikaye-kirmizi.jpg" width={736} height={1313} loading="lazy"
                  alt="Kırmızı mermer duvarlı, siyah küvetli ve altın armatürlü banyo" />
              </figure>
              <figure>
                <img src="/hero/hikaye-mermer.jpg" width={736} height={910} loading="lazy"
                  alt="Damarlı beyaz mermer, yuvarlak aynalı ve bakır detaylı lavabo köşesi" />
              </figure>
            </div>
          </div>
        </section>

        <section ref={r4} className="ap-mv" aria-labelledby="ap-mv-h">
          <div className="ap-in">
            <header className="ap-center">
              <span className="ap-kick">Yönümüz</span>
              <h2 id="ap-mv-h" className="ap-h2">
                Vizyonumuz ve <em>Misyonumuz</em>
              </h2>
            </header>
            <div className="ap-mvgrid">
              <article style={{ ["--i" as string]: 0 }}>
                <h3>Vizyonumuz</h3>
                <ul>
                  {VISION.map((t) => (
                    <li key={t}><span className="ap-tick"><Tick /></span>{t}</li>
                  ))}
                </ul>
              </article>
              <article style={{ ["--i" as string]: 1 }}>
                <h3>Misyonumuz</h3>
                <ul>
                  {MISSION.map((t) => (
                    <li key={t}><span className="ap-tick"><Tick /></span>{t}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section ref={r5} className="ap-cta" aria-label="Bize ulaşın">
          <div className="ap-in ap-cta__in">
            <h2>Projeniz İçin Birlikte Çalışalım</h2>
            <Link className="ap-cta__btn" to="/" hash="iletisim">
              Bize Ulaşın
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
