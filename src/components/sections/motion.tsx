import { useEffect, useRef } from "react";

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** [data-parallax] gorselleri kaydirirken kapsayicisinin icinde hafifce kayar. */
export function useParallax(strength = 48) {
  useEffect(() => {
    if (reduced()) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      for (const el of els) {
        const box = el.parentElement;
        if (!box) continue;
        const r = box.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(p * -strength).toFixed(1)}px, 0) scale(1.14)`;
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
      for (const el of els) el.style.transform = "";
    };
  }, [strength]);
}

/** "15+", "%100" gibi metinde sayiyi gorununce 0'dan sayarak yazar. */
export function CountText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    const m = /^(\D*)(\d+)(\D*)$/.exec(text);
    if (!el || !m || reduced() || !("IntersectionObserver" in window)) return;
    const [, pre, num, suf] = m;
    const target = Number(num);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1400);
          el.textContent = pre + Math.round(target * (1 - Math.pow(1 - k, 3))) + suf;
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);
  return <span ref={ref}>{text}</span>;
}
