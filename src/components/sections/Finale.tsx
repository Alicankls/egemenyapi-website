import { Marquee } from "./Marquee";
import { Why } from "./Why";
import "./finale.css";

/** Kayan bant + "Neden biz" tek ekrana sigar; sayfa sonunda ust kenar kesik kalmaz. */
export function Finale() {
  return (
    <div className="finale" data-header-light>
      <Marquee />
      <Why />
    </div>
  );
}
