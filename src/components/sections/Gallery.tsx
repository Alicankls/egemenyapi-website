import { useReveal } from "./useReveal";
import "./gallery.css";

const SIDE = [
  {
    src: "/referanslar/dus-basligi.jpg",
    width: 1333,
    height: 2000,
    pos: "50% 30%",
    lead: "Duş",
    text: "Yağmur başlığı, koyu taş duvar",
    alt: "Koyu taş duvarda yağmur duş başlığı ve el duşu",
  },
  {
    src: "/referanslar/armatur.jpg",
    width: 1400,
    height: 1866,
    pos: "50% 62%",
    lead: "Armatür",
    text: "Duvar armatürü, beyaz lavabo",
    alt: "Beyaz lavaboya su akıtan duvar armatürü",
  },
];

export function Gallery() {
  const ref = useReveal<HTMLElement>(0.15);
  return (
    <section ref={ref} data-header-light className="gal" id="referanslar" aria-labelledby="referans-baslik">
      <div className="gal__in">
        <header className="gal__head">
          <h2 id="referans-baslik" className="gal__h2">
            Yeniliğe <em>Hazır mısınız</em>
          </h2>
        </header>
        <div className="gal__grid">
          <figure className="gal__main">
            <img
              src="/referanslar/lavabo-ayna.jpg"
              width={1400}
              height={1634}
              loading="lazy"
              data-parallax
              alt="Taş tezgâhlı çift lavabo, ışıklı ribli panel ve geniş ayna ile tamamlanmış banyo"
            />
          </figure>
          {SIDE.map((p, i) => (
            <figure key={p.src} className={"gal__side gal__side--" + (i + 1)}>
              <img
                src={p.src}
                width={p.width}
                height={p.height}
                loading="lazy"
                alt={p.alt}
                style={{ objectPosition: p.pos }}
              />
              <figcaption>
                <strong>{p.lead}</strong> {p.text}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
