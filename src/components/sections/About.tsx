import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { CountText, } from "./motion";
import "./about.css";

const FACTS = [
  { value: "15+", label: "yılı aşkın süredir" },
  { value: "800+", label: "tamamlanan proje" },
  { value: "%100", label: "müşteri memnuniyeti" },
];

export function About() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} data-header-light className="about" id="hakkimizda" aria-labelledby="hakkimizda-baslik">
      <div className="about__in">
        <div className="about__text">
          <span className="about__kick">Hakkımızda</span>
          <h2 id="hakkimizda-baslik" className="about__h2">
            Trakya'nın Lider Toptan Seramik
            <br />
            <em>ve İnşaat Malzemeleri Mağazası.</em>
          </h2>
          <p className="about__lead">
            Egemen Yapı, Marmara Ereğlisi'nde <strong>seramik, granit ve porselen</strong> ürünlerini toptan ve
            perakende sunar. Duvar ve zemin karosundan dolap, ayna ve armatüre kadar{" "}
            <strong>bütün ihtiyaçlarınızı</strong> tek yerden seçersiniz.
          </p>
          <dl className="about__facts">
            {FACTS.map((f) => (
              <div key={f.value} className="about__fact">
                <dt><CountText text={f.value} /></dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
          <Link to="/hakkimizda" className="about__more">
            Hakkımızda Daha Fazlası
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
        <figure className="about__fig">
          <img
            src="/hero/hakkimizda.jpg"
            width={736}
            height={736}
            loading="lazy"
            data-parallax
            alt="Mermer desenli duvarlı, cam duşakabinli ve ışıklı nişli modern banyo"
          />
        </figure>
      </div>
    </section>
  );
}
