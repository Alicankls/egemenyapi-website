import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import "./hero.css";
import { HERO_RAIL, HERO_STAGES, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_URL } from "./hero-stages";
import { useHeroScrub } from "./useHeroScrub";
import { SiteHeader } from "./SiteHeader";

/** **kalin** isaretli kisimlari vurgulu yazar */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

/** children: videonun ardindan gelen bolumler; hepsi tek <main> icinde. */
export function ScrollHero({ children }: { children?: ReactNode }) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  const onLoadProgress = useCallback((p: number) => setPct((o) => (Math.round(p) > o ? Math.round(p) : o)), []);
  const onReady = useCallback(() => setReady(true), []);
  useHeroScrub(heroRef, { onLoadProgress, onReady });

  // Video hazir olana kadar kaydirma kilitli; yavas baglantida en fazla 6 sn bekletir.
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (ready) return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => {
      el.style.overflow = prev;
    };
  }, [ready]);
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <>
      {!gone && (
        <div className={"hero-loader" + (ready ? " done" : "")} role="status" aria-live="polite">
          <img src="/logo-egemen-light.svg" alt="Egemen Yapı" width={260} height={105} />
          <p>Banyonuz hazırlanıyor</p>
          <div className="hero-loader__bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${ready ? 1 : Math.max(0.04, pct / 100)})` }} />
          </div>
        </div>
      )}
      {/* ust menu sabit konumlu; <main> disinda kalsin ki "banner" bolgesi olsun */}
      <div className="hero-root">
        <SiteHeader />
      </div>
      <main id="icerik">
        <div className={"hero-root" + (ready ? " ready" : "")}>
      <section ref={heroRef} className="hero" id="hero" aria-label="Banyonun kurulumu">
        <div className="hero__stage">
          <div className="hero__video-wrap">
            <video data-hero-video playsInline muted preload="auto" aria-hidden="true" />
          </div>
          <picture>
            <source media="(max-width: 700px)" srcSet="/hero/final-mobile.jpg" />
            <img className="hero__final" src="/hero/final.jpg" alt="Tamamlanmış banyo" />
          </picture>
          <div className="hero__bar" data-hero-bar />

          <div className="hero__rail" data-hero-rail aria-hidden="true">
            {HERO_RAIL.map((r) => (
              <div key={r.label} data-from={r.from}>
                <i />
                {r.label}
              </div>
            ))}
          </div>

          <div className="hero__caps">
            {HERO_STAGES.map((s) => (
              <div
                key={s.id}
                className={"hero__cap" + (s.kind === "intro" ? " hero__cap--intro on" : s.cta ? "" : " hero__cap--gold")}
                data-cap
                data-from={s.from}
                data-to={s.to}
              >
                <div className="hero__cap-in">
                  <div className="hero__block">
                    {s.kind === "intro" ? (
                      <>
                        <span className="hero__eyebrow">Egemen Yapı</span>
                        <h1 className="hero__h1">
                          {s.title.split(" ").map((w, i) => (
                            <span key={i}>
                              <span className="w">
                                <i style={{ ["--i" as string]: i }}>{w}</i>
                              </span>{" "}
                            </span>
                          ))}
                        </h1>
                        <p className="hero__sub"><Rich text={s.body} /></p>
                      </>
                    ) : (
                      <>
                        <div className="hero__kick">{s.kick}</div>
                        <h2 className="hero__h2">
                          {s.title}
                          {s.em ? (
                            <>
                              <br />
                              <em>{s.em}</em>
                            </>
                          ) : null}
                        </h2>
                        <p className="hero__body"><Rich text={s.body} /></p>
                        {s.cta ? (
                          <div className="hero__cta">
                            <a className="hero-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                              WhatsApp'tan fiyat sor
                            </a>
                            <a className="hero-btn hero-btn--ghost" href={PHONE_HREF}>
                              Hemen ara {PHONE_DISPLAY}
                            </a>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hero__cue" data-hero-cue>
            <span>Odanın kurulumunu izlemek için kaydırın</span>
            <i />
          </div>
        </div>
      </section>
        </div>
        {children}
      </main>
    </>
  );
}
