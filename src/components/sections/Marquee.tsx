import "./band.css";

const ITEMS = [
  "Seramik",
  "Granit",
  "Porselen karo",
  "Banyo dolabı",
  "Duşakabin",
  "Armatür",
  "Mermer desenli karo",
  "Yer karosu",
  "Küvet",
  "Işıklı ayna",
  "Klozet",
  "Yapı kimyasalları",
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="band__row" aria-hidden={hidden || undefined}>
      {ITEMS.map((t, i) => (
        <li key={t} className={i % 2 ? "alt" : undefined}>
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="band" aria-label="Ürün gruplarımız">
      <div className="band__track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
