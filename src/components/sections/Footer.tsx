import { Link } from "@tanstack/react-router";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/hero/hero-stages";
import { useReveal } from "./useReveal";
import "./footer.css";

export function Footer() {
  const ref = useReveal<HTMLElement>(0.25);
  return (
    <footer ref={ref} className="ft" aria-label="Alt bilgi">
      <div className="ft__in">
        <p className="ft__mark" aria-label="Egemen Yapı">
          EGEMEN <span>YAPI</span>
        </p>
        <hr className="ft__rule" />
        <div className="ft__row">
          <p>Toptan seramik ve inşaat malzemeleri · Marmaraereğlisi</p>
          <p className="ft__mid">
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            <span className="ft__dot" aria-hidden="true"> · </span>
            <a href="mailto:muhasebe@egemenyapi.com">muhasebe@egemenyapi.com</a>
          </p>
          <p className="ft__end">Pazartesi - Cumartesi, 08:30 - 18:30</p>
        </div>
        <p className="ft__legal">
          <span>© 2026 Egemen Yapı</span>
          <Link to="/kvkk">KVKK Aydınlatma Metni</Link>
          <a href="https://bealstudio.com" target="_blank" rel="noopener noreferrer">Site: Beal Studio</a>
        </p>
      </div>
    </footer>
  );
}
