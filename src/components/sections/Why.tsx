import type { ReactNode } from "react";
import { useReveal } from "./useReveal";
import "./why.css";

const svg = (children: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    width="32"
    height="32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const REASONS = [
  {
    title: "Zengin Çeşit",
    text: "Seramik, granit, porselen ve banyo ürünlerinde geniş seçenek. İhtiyacınıza uygun ürünü tek yerden bulursunuz.",
    icon: svg(
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </>,
    ),
  },
  {
    title: "Yüksek Stok",
    text: "Sık talep edilen ürünleri stoğumuzda hazır tutarız, böylece beklemeden siparişinizi planlarsınız.",
    icon: svg(
      <>
        <path d="m7.5 4.27 9 5.15" />
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </>,
    ),
  },
  {
    title: "Zamanında Teslimat",
    text: "Teslimat süresi de ürün kadar önemlidir. Siparişinizi planlı şekilde, söz verdiğimiz zamanda ulaştırırız.",
    icon: svg(
      <>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </>,
    ),
  },
  {
    title: "Müşteri Memnuniyeti",
    text: "Ürün seçiminden teslimata kadar her aşamada müşterimizin memnuniyetini ön planda tutarız.",
    icon: svg(
      <>
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
        <path d="m9 12 2 2 4-4" />
      </>,
    ),
  },
];

export function Why() {
  const ref = useReveal<HTMLElement>(0.2);
  return (
    <section ref={ref} className="why" id="neden-biz" aria-labelledby="neden-baslik">
      <div className="why__in">
        <header className="why__head">
          <span className="why__kick">Neden Egemen Yapı</span>
          <h2 id="neden-baslik" className="why__h2">
            Neden Bizi <em>Tercih Etmelisiniz?</em>
          </h2>
        </header>
        <ul className="why__grid">
          {REASONS.map((r, i) => (
            <li key={r.title} className="why__item" style={{ ["--i" as string]: i }}>
              <span className="why__icon">{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
