import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import heroInterior from "@/assets/hero-interior.jpg";
import pageCss from "../under-construction.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Egemen Yapı | Yeni sitemiz yapım aşamasında" }],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700;800&display=swap",
      },
      { rel: "stylesheet", href: pageCss },
    ],
  }),
  component: Index,
});

const PHONE = "+905326776152";
const PHONE_DISPLAY = "+90 (532) 677 61 52";
const EMAIL = "muhasebe@egemenyapi.com";
const WHATSAPP = "https://wa.me/905326776152?text=Merhaba%2C%20teklif%20almak%20istiyorum.";

/* Tek fotoğraf 4x5 karoya bölünür; ortadaki bir karo henüz döşenmemiştir. */
const COLS = 4;
const ROWS = 5;
const EMPTY = 6;
const TILES = Array.from({ length: COLS * ROWS }, (_, n) => ({
  n,
  x: n % COLS,
  y: Math.floor(n / COLS),
}));

function Index() {
  return (
    <div className="page">
      <header>
        <img
          className="logo"
          src="/logo-egemen.png"
          width={1225}
          height={497}
          alt="Egemen Yapı, toptan seramik ve inşaat malzemeleri"
        />
        <p className="status">Yapım aşamasında</p>
      </header>

      <main>
        <section aria-labelledby="baslik">
          <h1 id="baslik">
            Trakya'nın lider seramikçisi <em>yenileniyor.</em>
          </h1>
          <p className="lead">
            Yeni web sitemizi karo karo döşüyoruz. Bu sırada mağazamız açık: seramik, granit ve
            porselen için bize ulaşın.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href={WHATSAPP} target="_blank" rel="noreferrer">
              <Icon path="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              WhatsApp'tan teklif al
            </a>
            <a className="btn btn-ghost" href={`tel:${PHONE}`}>
              <Icon path="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              Hemen ara
            </a>
          </div>
        </section>

        <div className="wall" aria-hidden="true">
          {TILES.map(({ n, x, y }) =>
            n === EMPTY ? (
              <div key={n} className="slot" />
            ) : (
              <div
                key={n}
                className="tile"
                /* alttan yukarı döşenir */
                style={{ "--x": x, "--y": y, "--i": (ROWS - 1 - y) * 2 + x } as CSSProperties}
              >
                <img src={heroInterior} alt="" />
              </div>
            ),
          )}
        </div>
      </main>

      <footer>
        <ul className="info">
          <li>
            <span>Telefon</span>
            <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
          </li>
          <li>
            <span>E-posta</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <span>Adres</span>
            <p>Yeniçiftlik, Marmaraereğlisi, Tekirdağ</p>
          </li>
          <li>
            <span>Çalışma saatleri</span>
            <p>Pazartesi - Cumartesi, 08:30 - 18:30</p>
          </li>
        </ul>
        <div className="credit">
          <p>© {new Date().getFullYear()} Egemen Yapı</p>
          <p>
            Yeni site{" "}
            <a href="https://bealstudio.com" target="_blank" rel="noreferrer">
              Beal Studio
            </a>{" "}
            tarafından hazırlanıyor
          </p>
        </div>
      </footer>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
