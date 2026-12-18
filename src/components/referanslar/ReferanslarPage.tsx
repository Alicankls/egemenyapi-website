import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/hero/SiteHeader";
import { Footer } from "@/components/sections/Footer";
import { useReveal } from "@/components/sections/useReveal";
import { BRANDS, type Brand } from "./brands";
import "./referanslar.css";

function Logo({ b }: { b: Brand }) {
  return b.logo ? (
    <img src={b.logo} alt={b.name} loading="lazy" decoding="async" style={b.scale ? ({ "--s": b.scale } as CSSProperties) : undefined} />
  ) : (
    <span className="rf-text">{b.name}</span>
  );
}

const HALF = Math.ceil(BRANDS.length / 2);
const ROW_A = BRANDS.slice(0, HALF);
const ROW_B = BRANDS.slice(HALF);

function Track({ items, dir }: { items: Brand[]; dir: "left" | "right" }) {
  // ayni seridi iki kez yazip -50% kaydiriyoruz; ikincisi ekran okuyuculardan gizli
  return (
    <div className={"rf-track rf-track--" + dir}>
      {[0, 1].map((n) => (
        <ul key={n} className="rf-row" aria-hidden={n === 1 ? true : undefined}>
          {items.concat(items).map((b, i) => (
            <li key={b.name + i} className="rf-chip">
              <Logo b={b} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function ReferanslarPage() {
  const r1 = useReveal<HTMLElement>(0.1);
  const r2 = useReveal<HTMLElement>(0.12);
  const r3 = useReveal<HTMLElement>(0.25);
  return (
    <div className="hero-root rf">
      <SiteHeader />
      <main>
        <section ref={r1} data-header-light className="rf-top" aria-labelledby="rf-h1">
          <div className="rf-in">
            <span className="rf-kick">Referanslarımız</span>
            <h1 id="rf-h1" className="rf-h1">
              İş <em>Ortaklarımız</em>
            </h1>
            <p className="rf-lead">
              Seramik, granit, vitrifiye ve yapı kimyasalları alanında Türkiye'nin tanınmış markalarının ürünlerini <strong>tek çatı altında</strong> sunuyoruz.
            </p>
          </div>
          <div className="rf-marquee" role="group" aria-label="Çalıştığımız markalar">
            <Track items={ROW_A} dir="left" />
            <Track items={ROW_B} dir="right" />
          </div>
        </section>

        <section ref={r2} data-header-light className="rf-grid" aria-labelledby="rf-h2">
          <div className="rf-in">
            <header className="rf-center">
              <span className="rf-kick">İş Ortaklarımız</span>
              <h2 id="rf-h2" className="rf-h2">
                Tüm <em>Markalarımız</em>
              </h2>
            </header>
            <ul className="rf-cards">
              {BRANDS.map((b, i) => (
                <li key={b.name} className={i % 2 ? "from-r" : "from-l"} style={{ ["--i" as string]: i % 4 }}>
                  <div className="rf-card">
                    <div className="rf-card__logo">
                      <Logo b={b} />
                    </div>
                    <p className="rf-card__name">{b.name}</p>
                    <p className="rf-card__note">{b.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={r3} className="rf-cta" aria-label="Marka sorusu">
          <div className="rf-in rf-cta__in">
            <h2>Aradığınız Markayı Bize Sorun</h2>
            <Link className="rf-cta__btn" to="/" hash="iletisim">
              Bize Ulaşın
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
