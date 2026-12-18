import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import "./hero.css";
import { WHATSAPP_URL } from "./hero-stages";

/** Tum sayfalarda ortak ust menu. Beyaz bolumun ustunde koyu surume gecer. */
export function SiteHeader() {
  const [light, setLight] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const close = useCallback(() => setOpen(false), []);

  // acik menu: Escape ile kapanir (odak dugmeye doner), disina dokununca kapanir
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // ekran genisleyince (telefon yatay / masaustu) acik menu kalmasin
  useEffect(() => {
    const mq = matchMedia("(min-width: 701px)");
    const on = () => mq.matches && setOpen(false);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const check = () => {
      const on = Array.from(document.querySelectorAll("[data-header-light]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 90 && r.bottom > 70;
      });
      setLight(on);
      setStuck(scrollY > 24);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    // gorseller/yazilar yuklenince sayfa boyu degisir; konumu yeniden olc
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    ro?.observe(document.body);
    return () => {
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
      ro?.disconnect();
    };
  }, []);

  return (
    <header className={"hero-header" + (light ? " is-light" : "") + (stuck ? " is-stuck" : "")}>
      <div className="hero-header__in">
        <Link className="hero-plate" to="/" aria-label="Egemen Yapı ana sayfa">
          <img src={light ? "/logo-egemen.svg" : "/logo-egemen-light.svg"} alt="Egemen Yapı" />
        </Link>
        <nav aria-label="Ana menü" ref={navRef}>
          <div id="site-menu" className={"hero-links" + (open ? " open" : "")}>
            <Link to="/hakkimizda" onClick={close} activeProps={{ className: "is-active", "aria-current": "page" }}>
              Hakkımızda
            </Link>
            <Link to="/" hash="hizmetler" onClick={close}>Projeler</Link>
            <Link to="/" hash="magaza" onClick={close}>Mağazamız</Link>
            <Link to="/referanslar" onClick={close} activeProps={{ className: "is-active", "aria-current": "page" }}>
              Referanslarımız
            </Link>
            <Link to="/iletisim" onClick={close} activeProps={{ className: "is-active", "aria-current": "page" }}>
              İletişim
            </Link>
          </div>
          <a className="hero-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Fiyat sor
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="hero-burger"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
