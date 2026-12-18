import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { SiteHeader } from "@/components/hero/SiteHeader";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/hero/hero-stages";
import { Footer } from "@/components/sections/Footer";
import { formatPhone } from "@/components/sections/Contact";
import { useReveal } from "@/components/sections/useReveal";
import "./iletisim.css";

const WA_NUMBER = PHONE_HREF.replace(/\D/g, "");
const ADDRESS = "Yeniçiftlik, Marmaraereğlisi, Tekirdağ";
const MAP_Q = encodeURIComponent("Termal Seramik Egemen Yapı, Yeniçiftlik, Marmaraereğlisi, Tekirdağ");
const SUBJECTS = ["Fiyat teklifi", "Perakende alışveriş", "Toptan satış", "Proje desteği", "Diğer"];
const MAX_MSG = 500;

const I = {
  pin: <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  mail: <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3 7l9 6 9-6" />,
  clock: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2" />,
  send: <path d="M22 2 11 13 M22 2l-7 20-4-9-9-4 20-7z" />,
  wa: <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" />,
  route: <path d="M9 3 3 5.5v15L9 18l6 3 6-2.5v-15L15 6z M9 3v15 M15 6v15" />,
};

function Icon({ d, size = 20 }: { d: ReactNode; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}

type Errors = { name?: string; phone?: string };

export function IletisimPage() {
  const r1 = useReveal<HTMLElement>(0.1);
  const r2 = useReveal<HTMLElement>(0.15);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Adınızı yazın, size nasıl hitap edeceğimizi bilelim.";
    if (phone.replace(/\D/g, "").length < 10)
      next.phone = "Telefon numarası eksik. Başında 0 ile 11 haneli yazın, örneğin 0532 123 45 67.";
    setErrors(next);
    if (next.name || next.phone) {
      document.getElementById(next.name ? "ic-name" : "ic-phone")?.focus();
      return;
    }
    const lines = [
      "Merhaba, Egemen Yapı web sitesinden yazıyorum.",
      `Ad: ${name.trim()}`,
      `Telefon: ${phone}`,
      subject ? `Konu: ${subject}` : "",
      msg.trim() ? `Mesaj: ${msg.trim()}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setName("");
    setPhone("");
    setSubject("");
    setMsg("");
    setErrors({});
    setLink(null);
  };

  return (
    <div className="hero-root ic">
      <SiteHeader />
      <main>
        <section ref={r1} className="ic-hero" aria-labelledby="ic-h1">
          <figure className="ic-photo">
            <img src="/hero/magaza.jpg" alt="Termal Seramik ve Egemen Yapı mağazasının tabelalı ön cephesi" width="1000" height="2165" decoding="async" fetchPriority="high" />
            <figcaption>Mağazamız · Marmaraereğlisi</figcaption>
          </figure>
          <div className="ic-info">
            <span className="ic-kick">İletişim</span>
            <h1 id="ic-h1" className="ic-h1">
              Mekânınızı Birlikte <em>Güzelleştirelim</em>
            </h1>
            <p className="ic-lead">
              Ürün, fiyat ya da proje için yazın veya arayın. <strong>Toptan ve perakende</strong> taleplerin ikisine de aynı özenle dönüyoruz.
            </p>
            <ul className="ic-list">
              <li className="ic-wide">
                <span className="ic-ico"><Icon d={I.pin} /></span>
                <div><small>Adres</small><span>{ADDRESS}</span></div>
              </li>
              <li>
                <span className="ic-ico"><Icon d={I.phone} /></span>
                <div><small>Telefon</small><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></div>
              </li>
              <li>
                <span className="ic-ico"><Icon d={I.clock} /></span>
                <div><small>Çalışma saatleri</small><span>Pazartesi - Cumartesi, 08:30 - 18:30</span></div>
              </li>
              <li className="ic-wide">
                <span className="ic-ico"><Icon d={I.mail} /></span>
                <div><small>E-posta</small><a href="mailto:muhasebe@egemenyapi.com">muhasebe@egemenyapi.com</a></div>
              </li>
            </ul>
            <div className="ic-acts">
              <a className="ic-btn ic-btn--red" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                <Icon d={I.wa} size={18} /> WhatsApp ile yazın
              </a>
              <a className="ic-btn ic-btn--line" href={`https://www.google.com/maps/search/?api=1&query=${MAP_Q}`} target="_blank" rel="noopener noreferrer">
                <Icon d={I.route} size={18} /> Yol tarifi al
              </a>
            </div>
          </div>
        </section>

        <section ref={r2} data-header-light className="ic-form" aria-labelledby="ic-h2">
          <div className="ic-form__in">
            <div className="ic-card">
              <header>
                <span className="ic-kick">Bize yazın</span>
                <h2 id="ic-h2" className="ic-h2">Formu <em>Doldurun</em></h2>
              </header>
              {link ? (
                <div className="ic-done" role="status">
                  <span className="ic-tick" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  </span>
                  <h3>Mesajınız hazır</h3>
                  <p>WhatsApp açıldı. Mesajı orada gönder'e basarak bize iletin. Açılmadıysa aşağıdaki düğmeyi kullanın.</p>
                  <a className="ic-btn ic-btn--red" href={link} target="_blank" rel="noopener noreferrer">WhatsApp'ı aç</a>
                  <button type="button" className="ic-ghost" onClick={reset}>Yeni mesaj yaz</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="ic-row">
                    <div className="ic-f">
                      <input id="ic-name" autoComplete="name" placeholder=" " value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "ic-name-err" : undefined} />
                      <label htmlFor="ic-name">Adınız soyadınız</label>
                      {errors.name && <p id="ic-name-err" className="ic-err">{errors.name}</p>}
                    </div>
                    <div className="ic-f">
                      <input id="ic-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder=" " value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "ic-phone-err" : undefined} />
                      <label htmlFor="ic-phone">Telefon numaranız</label>
                      {errors.phone && <p id="ic-phone-err" className="ic-err">{errors.phone}</p>}
                    </div>
                  </div>
                  <div className="ic-f">
                    <select id="ic-subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={subject ? "has" : ""}>
                      <option value=""></option>
                      {SUBJECTS.map((s) => (<option key={s} value={s}>{s}</option>))}
                    </select>
                    <label htmlFor="ic-subject">Konu</label>
                  </div>
                  <div className="ic-f">
                    <textarea id="ic-msg" rows={3} maxLength={MAX_MSG} placeholder=" " value={msg} onChange={(e) => setMsg(e.target.value)} />
                    <label htmlFor="ic-msg">Mesajınız</label>
                    <span className="ic-count" aria-hidden="true">{msg.length}/{MAX_MSG}</span>
                  </div>
                  <button type="submit" className="ic-btn ic-btn--red ic-send">GÖNDER <Icon d={I.send} size={16} /></button>
                  <p className="ic-fine">Gönder'e basınca WhatsApp'ta hazır bir mesaj açılır. Bilgileriniz bu sitede saklanmaz. <Link to="/kvkk">KVKK aydınlatma metni</Link></p>
                </form>
              )}
            </div>
            <div className="ic-map">
              <iframe
                title="Egemen Yapı konumu, Marmaraereğlisi"
                src={`https://www.google.com/maps?q=${MAP_Q}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
