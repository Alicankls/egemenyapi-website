import { useEffect, type RefObject } from "react";
import {
  activeIndex,
  clamp,
  clampToBuffered,
  easeToward,
  isActive,
  scrollProgress,
  videoTarget,
} from "./heroMath";

type Handlers = { onLoadProgress: (pct: number) => void; onReady: () => void };

export function useHeroScrub(rootRef: RefObject<HTMLElement | null>, handlers: Handlers) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const video = root.querySelector<HTMLVideoElement>("video[data-hero-video]");
    if (!video) return;

    const bar = root.querySelector<HTMLElement>("[data-hero-bar]");
    const rail = root.querySelector<HTMLElement>("[data-hero-rail]");
    const cue = root.querySelector<HTMLElement>("[data-hero-cue]");
    const caps = Array.from(root.querySelectorAll<HTMLElement>("[data-cap]"));
    const railItems = rail ? Array.from(rail.querySelectorAll<HTMLElement>("[data-from]")) : [];
    const railStarts = railItems.map((el) => Number(el.dataset.from));

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let released = false;
    let cur = 0;
    let target = 0;
    let inflight = false;
    let inflightSince = 0;
    let primed = false;
    let primeUntil = 0;
    let raf = 0;
    let objectUrl = "";
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const release = () => {
      if (released || disposed) return;
      released = true;
      handlers.onReady();
      onScroll();
    };

    const stage = root!.querySelector<HTMLElement>(".hero__stage");

    function onScroll() {
      const r = root!.getBoundingClientRect();
      // iPhone'da adres cubugu kayinca innerHeight degisir ve ilerleme sicrar;
      // bunun yerine sabit (svh) yukseklikli sahnenin kendi yuksekligini kullan.
      const view = stage ? stage.offsetHeight : innerHeight;
      const p = scrollProgress(r.top, root!.offsetHeight, view);
      target = videoTarget(p);
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (cue) cue.style.opacity = p > 0.04 ? "0" : "1";
      for (const c of caps) {
        const on = isActive(p, Number(c.dataset.from), Number(c.dataset.to));
        c.classList.toggle("on", on);
        c.inert = !on;
      }
      const ci = activeIndex(p, railStarts);
      railItems.forEach((el, i) => el.classList.toggle("on", i === ci));
      if (rail) rail.classList.toggle("live", ci >= 0);
    }

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();

    if (reduce) {
      // Hareket azaltma: video yuklenmez, final kare ve metinler CSS ile gosterilir.
      release();
      return () => {
        disposed = true;
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", onScroll);
      };
    }

    const src = matchMedia("(max-width: 700px)").matches ? "/hero/hero-mobile.mp4" : "/hero/hero.mp4";

    const prime = () => {
      if (primed) return;
      primed = true;
      primeUntil = performance.now() + 350;
      let done = false;
      const stop = () => {
        if (done) return;
        done = true;
        try {
          video.pause();
        } catch {
          /* yoksay */
        }
        try {
          video.currentTime = 0.001;
        } catch {
          /* yoksay */
        }
      };
      try {
        const pr = video.play();
        if (pr && pr.then) {
          pr.then(() => {
            if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(() => stop());
            else later(stop, 120);
          }).catch(stop);
        } else later(stop, 120);
      } catch {
        stop();
      }
      later(stop, 300);
    };

    const onLoadedData = () => {
      handlers.onLoadProgress(100);
      prime();
      release();
    };
    const onSeeked = () => {
      inflight = false;
    };
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("error", release);
    video.addEventListener("seeked", onSeeked);

    const fallbackToDirect = () => {
      video.src = src;
      video.preload = "auto";
      video.load();
      later(release, 3000);
    };

    (async () => {
      try {
        const res = await fetch(src);
        if (!res.ok || !res.body) throw new Error("fetch");
        const total = Number(res.headers.get("content-length") || 0);
        const reader = res.body.getReader();
        const chunks: Uint8Array[] = [];
        let got = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (disposed) return;
          if (done) break;
          chunks.push(value);
          got += value.length;
          if (total) handlers.onLoadProgress(clamp((got / total) * 97, 0, 97));
        }
        objectUrl = URL.createObjectURL(new Blob(chunks as BlobPart[], { type: "video/mp4" }));
        handlers.onLoadProgress(99);
        video.src = objectUrl;
        video.preload = "auto";
        video.load();
        later(release, 15000);
      } catch {
        if (!disposed) fallbackToDirect();
      }
    })();
    later(release, 60000);

    const tick = () => {
      if (disposed) return;
      if (!video.paused && performance.now() > primeUntil) {
        try {
          video.pause();
        } catch {
          /* yoksay */
        }
      }
      cur = easeToward(cur, target, 0.3);
      const d = video.duration;
      if (d && isFinite(d)) {
        const buffered = video.buffered;
        const be = buffered && buffered.length ? buffered.end(buffered.length - 1) : null;
        const want = clampToBuffered(clamp(cur, 0, 1) * d, be);
        if (inflight && performance.now() - inflightSince > 250) inflight = false;
        if (!inflight && video.readyState >= 2 && Math.abs(want - video.currentTime) > 0.006) {
          inflight = true;
          inflightSince = performance.now();
          try {
            video.currentTime = want;
          } catch {
            inflight = false;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      timers.forEach((t) => clearTimeout(t));
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("error", release);
      video.removeEventListener("seeked", onSeeked);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // handlers sabit referanslarla verilir (bkz. ScrollHero)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
