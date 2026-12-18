import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/hero/hero-stages";
import { useReveal } from "./useReveal";
import "./contact.css";

const WA_NUMBER = PHONE_HREF.replace(/\D/g, "");
const PRODUCTS = ["Seramik", "Granit", "Porselen karo", "Banyo dolabı", "Duşakabin", "Armatür", "Küvet", "Diğer"];
const MAX_NOTE = 400;

/** 0532 677 61 52 biciminde gosterir; yalnizca rakam tutar. */
export function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  const parts = [d.slice(0, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)].filter(Boolean);
  return parts.join(" ");
}

type Errors = { name?: string; phone?: string };

export function Contact() {
  const ref = useReveal<HTMLElement>(0.15);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [kind, setKind] = useState<"Perakende" | "Toptan">("Perakende");
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);

  const toggle = (p: string) =>
    setPicked((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Adınızı yazın, size nasıl hitap edeceğimizi bilelim.";
    if (phone.replace(/\D/g, "").length < 10)
      next.phone = "Telefon numarası eksik. Başında 0 ile 11 haneli yazın, örneğin 0532 123 45 67.";
    setErrors(next);
    if (next.name || next.phone) {
      document.getElementById(next.name ? "ct-name" : "ct-phone")?.focus();
      return;
    }
    const lines = [
      "Merhaba, Egemen Yapı web sitesinden yazıyorum.",
      `Ad: ${name.trim()}`,
      `Telefon: ${phone}`,
      `Satın alma türü: ${kind}`,
      picked.length ? `İlgilendiğim ürünler: ${picked.join(", ")}` : "",
      note.trim() ? `Not: ${note.trim()}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setName("");
    setPhone("");
    setPicked([]);
    setNote("");
    setKind("Perakende");
    setErrors({});
    setLink(null);
  };

  return (
    <section ref={ref} className="ct" id="iletisim" aria-labelledby="iletisim-baslik">
      <div className="ct__in">
        <div className="ct__lead">
          <span className="ct__kick">İletişim</span>
          <h2 id="iletisim-baslik" className="ct__h2">
            Hayalinizdeki Mekân <em>Bir Mesaj Uzağınızda</em>
          </h2>
          <p className="ct__p">
            İhtiyacınızı yazın, ürün ve fiyat bilgisiyle size dönelim. <strong>Toptan ve perakende</strong> taleplerin ikisine de açığız.
          </p>
          <ul className="ct__list">
            <li>
              <span className="ct__ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
              </span>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </li>
            <li>
              <span className="ct__ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" /></svg>
              </span>
              <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                WhatsApp ile yazın
              </a>
            </li>
            <li>
              <span className="ct__ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              </span>
              <a href="mailto:muhasebe@egemenyapi.com">muhasebe@egemenyapi.com</a>
            </li>
            <li>
              <span className="ct__ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </span>
              <span>Yeniçiftlik, Marmaraereğlisi, Tekirdağ</span>
            </li>
            <li>
              <span className="ct__ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              </span>
              <span>Pazartesi - Cumartesi, 08:30 - 18:30</span>
            </li>
          </ul>
        </div>

        <div className="ct__card">
          {link ? (
            <div className="ct__done" role="status">
              <span className="ct__tick" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <h3>Mesajınız hazır</h3>
              <p>WhatsApp açıldı. Mesajı orada gönder'e basarak bize iletin. Açılmadıysa aşağıdaki düğmeyi kullanın.</p>
              <a className="ct__btn" href={link} target="_blank" rel="noopener noreferrer">
                WhatsApp'ı aç
              </a>
              <button type="button" className="ct__ghost" onClick={reset}>
                Yeni mesaj yaz
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3 className="ct__cardh">Ne arıyorsunuz?</h3>

              <div className="ct__row">
                <div className="ct__field">
                  <label htmlFor="ct-name">Ad soyad</label>
                  <input
                    id="ct-name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "ct-name-err" : undefined}
                    placeholder="Adınız"
                  />
                  {errors.name && <p id="ct-name-err" className="ct__err">{errors.name}</p>}
                </div>
                <div className="ct__field">
                  <label htmlFor="ct-phone">Telefon</label>
                  <input
                    id="ct-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "ct-phone-err" : undefined}
                    placeholder="05XX XXX XX XX"
                  />
                  {errors.phone && <p id="ct-phone-err" className="ct__err">{errors.phone}</p>}
                </div>
              </div>

              <fieldset className="ct__seg">
                <legend>Satın alma türü</legend>
                {(["Perakende", "Toptan"] as const).map((k) => (
                  <label key={k} className={kind === k ? "on" : ""}>
                    <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
                    {k}
                  </label>
                ))}
              </fieldset>

              <fieldset className="ct__chips">
                <legend>İlgilendiğiniz ürünler</legend>
                {PRODUCTS.map((p) => {
                  const on = picked.includes(p);
                  return (
                    <button key={p} type="button" aria-pressed={on} className={on ? "on" : ""} onClick={() => toggle(p)}>
                      {on && (
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                      )}
                      {p}
                    </button>
                  );
                })}
              </fieldset>

              <div className="ct__field">
                <label htmlFor="ct-note">Notunuz <span>(isteğe bağlı)</span></label>
                <textarea
                  id="ct-note"
                  rows={2}
                  maxLength={MAX_NOTE}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Metrekare, model ya da teslimat yeri gibi bilgiler"
                />
                <span className="ct__count" aria-hidden="true">{note.length}/{MAX_NOTE}</span>
              </div>

              <button type="submit" className="ct__btn">WhatsApp ile gönder</button>
              <p className="ct__fine">Gönder'e basınca WhatsApp'ta hazır bir mesaj açılır. Bilgileriniz bu sitede saklanmaz. <Link to="/kvkk">KVKK aydınlatma metni</Link></p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
