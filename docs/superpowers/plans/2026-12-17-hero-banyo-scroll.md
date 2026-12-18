# Hero banyo scroll Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Kaydırmayla ham odadan bitmiş banyoya dönüşen, Levanto yapısında, Egemen Yapı içerikli tam ekran hero'yu `/hero` rotasında kurmak.

**Architecture:** Tek all-intra MP4, kaydırma ilerlemesi `video.currentTime`'a yumuşatmayla bağlanır. Saf matematik `heroMath.ts`'te (testli), aşama verisi `hero-stages.ts`'te (testli), DOM döngüsü `useHeroScrub.ts` hook'unda (React state yok), görünüm `ScrollHero.tsx` + `hero.css`. Video, ffmpeg betiğiyle mevcut karelerden üretilir; gerçek Kling klipleri gelince aynı betik onları işler.

**Tech Stack:** React 19, TanStack Start (SSR), Tailwind v4 (yalnızca mevcut kurulum; hero kendi CSS dosyasını kullanır), Vitest, ffmpeg 9.

**Spec:** `docs/superpowers/specs/2026-12-17-hero-banyo-scroll-design.md`

## Global Constraints

- Hero rotası `/hero`; yayındaki `src/routes/index.tsx` ("yapım aşamasında") bu planda DEĞİŞTİRİLMEZ.
- Kaydırma sırasında React state güncellenmez (ref + doğrudan DOM).
- Başlıklar `DM Serif Display`, gövde `Fira Sans` (ikisi de `src/styles.css`'te kurulu). Başlık boyutu gövdenin en az 2,5 katı (gövde 15-17 px, başlık clamp(32px..48px) en az; açılış h1 clamp(52px..104px)).
- Marka kırmızısı `#e30613`; koyu zeminde kırmızı yazı yok, kırmızı yalnızca dolgulu düğme ve çizgi vurgusu. Beyaz yazı üstünde kırmızı düğme kontrastı 4,9:1.
- Emoji yok (metin, kod, yorum). İkon gerekirse inline SVG.
- Kanıtsız vaat yok: "kendi ustamız", "X günde teslim", "garanti", "lider" kullanılmaz.
- `prefers-reduced-motion: reduce`: video yüklenmez, final kare sabit, tüm aşama metinleri alt alta.
- Mobil (`max-width: 700px`): `hero-mobile.mp4`, video üstte 16:9, metin altta, aşama rayı gizli.
- Commit ve push YOK: kullanıcı istemedikçe commit atılmaz. Her görev sonunda `git status` ile değişen dosyalar gözden geçirilir.
- Çalışma ağacında zaten staged duran `public/markalar/*` ve `scripts/*` dosyalarına dokunulmaz.

## File Structure

- Create: `vitest.config.ts` — test yapılandırması (`@` alias)
- Create: `src/components/hero/heroMath.ts` — saf fonksiyonlar (ilerleme, yumuşatma, aralık)
- Create: `src/components/hero/heroMath.test.ts`
- Create: `src/components/hero/hero-stages.ts` — aşama verisi ve ray verisi
- Create: `src/components/hero/hero-stages.test.ts`
- Create: `scripts/build-hero-video.mjs` — ffmpeg ile video/poster/final/mobil üretimi
- Create: `src/components/hero/useHeroScrub.ts` — yükleme, seek döngüsü, DOM güncellemesi
- Create: `src/components/hero/hero.css`
- Create: `src/components/hero/ScrollHero.tsx`
- Create: `src/routes/hero.tsx`
- Create (üretilir): `public/hero/hero.mp4`, `hero-mobile.mp4`, `poster.jpg`, `final.jpg`
- Modify: `package.json` (vitest, `test` betiği)

---

### Task 1: Test altyapısı ve saf hero matematiği

**Files:**
- Create: `vitest.config.ts`, `src/components/hero/heroMath.ts`, `src/components/hero/heroMath.test.ts`
- Modify: `package.json`

**Interfaces:**
- Produces (`heroMath.ts`):
  - `clamp(x: number, a: number, b: number): number`
  - `scrollProgress(rectTop: number, heroHeight: number, viewportHeight: number): number` (0-1)
  - `videoTarget(p: number, tail?: number): number` — `clamp(p / tail, 0, 1)`, tail varsayılan 0.96
  - `easeToward(cur: number, target: number, k?: number): number` — k varsayılan 0.3, hedefe 0.0005'ten yakınsa hedefi döndürür
  - `clampToBuffered(want: number, bufferedEnd: number | null): number`
  - `isActive(p: number, from: number, to: number): boolean`
  - `activeIndex(p: number, starts: number[]): number` — p >= start olan son indeks, yoksa -1

- [ ] **Step 1: Vitest kur**

Run: `npm i -D vitest`
Expected: package.json devDependencies'e `vitest` eklenir.

- [ ] **Step 2: Yapılandırma ve test betiği**

`vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
```
`package.json` `scripts` içine ekle: `"test": "vitest run"`.

- [ ] **Step 3: Başarısız testi yaz**

`src/components/hero/heroMath.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import {
  activeIndex,
  clamp,
  clampToBuffered,
  easeToward,
  isActive,
  scrollProgress,
  videoTarget,
} from "./heroMath";

describe("clamp", () => {
  it("sinirlar", () => {
    expect(clamp(-1, 0, 1)).toBe(0);
    expect(clamp(2, 0, 1)).toBe(1);
    expect(clamp(0.4, 0, 1)).toBe(0.4);
  });
});

describe("scrollProgress", () => {
  it("hero ust kenari goruntu ustundeyken 0", () => {
    expect(scrollProgress(0, 3000, 1000)).toBe(0);
    expect(scrollProgress(300, 3000, 1000)).toBe(0);
  });
  it("yarida 0.5, sonda 1", () => {
    expect(scrollProgress(-1000, 3000, 1000)).toBeCloseTo(0.5);
    expect(scrollProgress(-2000, 3000, 1000)).toBe(1);
    expect(scrollProgress(-5000, 3000, 1000)).toBe(1);
  });
  it("hero goruntuden kisaysa 0", () => {
    expect(scrollProgress(-10, 800, 1000)).toBe(0);
  });
});

describe("videoTarget", () => {
  it("kuyruk payi birakir", () => {
    expect(videoTarget(0.96)).toBe(1);
    expect(videoTarget(1)).toBe(1);
    expect(videoTarget(0.48)).toBeCloseTo(0.5);
  });
});

describe("easeToward", () => {
  it("hedefe yaklasir", () => {
    expect(easeToward(0, 1, 0.3)).toBeCloseTo(0.3);
  });
  it("cok yakinsa hedefi dondurur", () => {
    expect(easeToward(0.9996, 1, 0.3)).toBe(1);
  });
});

describe("clampToBuffered", () => {
  it("tampon yoksa istegi korur", () => {
    expect(clampToBuffered(3, null)).toBe(3);
  });
  it("tamponu asarsa geri ceker", () => {
    expect(clampToBuffered(5, 2)).toBeCloseTo(1.95);
    expect(clampToBuffered(5, 0.01)).toBe(0);
  });
  it("tampon icindeyse dokunmaz", () => {
    expect(clampToBuffered(1, 2)).toBe(1);
  });
});

describe("isActive / activeIndex", () => {
  it("aralik sinirlari dahil", () => {
    expect(isActive(0.2, 0.2, 0.3)).toBe(true);
    expect(isActive(0.3, 0.2, 0.3)).toBe(true);
    expect(isActive(0.31, 0.2, 0.3)).toBe(false);
  });
  it("son baslamis indeksi bulur", () => {
    const s = [0.14, 0.27, 0.4];
    expect(activeIndex(0.05, s)).toBe(-1);
    expect(activeIndex(0.14, s)).toBe(0);
    expect(activeIndex(0.3, s)).toBe(1);
    expect(activeIndex(0.9, s)).toBe(2);
  });
});
```

- [ ] **Step 4: Testin başarısız olduğunu doğrula**

Run: `npx vitest run src/components/hero/heroMath.test.ts`
Expected: FAIL, "Failed to resolve import ./heroMath".

- [ ] **Step 5: Uygulamayı yaz**

`src/components/hero/heroMath.ts`:
```ts
export function clamp(x: number, a: number, b: number): number {
  return x < a ? a : x > b ? b : x;
}

/** Hero kabugunun kaydirma ilerlemesi (0-1). rectTop = hero.getBoundingClientRect().top */
export function scrollProgress(rectTop: number, heroHeight: number, viewportHeight: number): number {
  const total = heroHeight - viewportHeight;
  if (total <= 0) return 0;
  return clamp(-rectTop / total, 0, 1);
}

/** Videonun sonu, kaydirmanin son %4'unde sabit kalir. */
export function videoTarget(p: number, tail = 0.96): number {
  return clamp(p / tail, 0, 1);
}

export function easeToward(cur: number, target: number, k = 0.3): number {
  const next = cur + (target - cur) * k;
  return Math.abs(target - next) < 0.0005 ? target : next;
}

/** Henuz indirilmemis bir noktaya seek istemeyi onler. */
export function clampToBuffered(want: number, bufferedEnd: number | null): number {
  if (bufferedEnd === null) return want;
  return want > bufferedEnd ? Math.max(0, bufferedEnd - 0.05) : want;
}

export function isActive(p: number, from: number, to: number): boolean {
  return p >= from && p <= to;
}

export function activeIndex(p: number, starts: number[]): number {
  let idx = -1;
  for (let i = 0; i < starts.length; i++) if (p >= starts[i]) idx = i;
  return idx;
}
```

- [ ] **Step 6: Testin geçtiğini doğrula**

Run: `npx vitest run src/components/hero/heroMath.test.ts`
Expected: PASS (tüm testler yeşil).

---

### Task 2: Aşama verisi

**Files:**
- Create: `src/components/hero/hero-stages.ts`, `src/components/hero/hero-stages.test.ts`

**Interfaces:**
- Consumes: yok.
- Produces (`hero-stages.ts`):
  - `type HeroStage = { id: string; kind: "intro" | "step"; kick?: string; title: string; em?: string; body: string; from: number; to: number; rail?: string; cta?: boolean }`
  - `HERO_STAGES: HeroStage[]` (7 eleman: 1 intro + 6 step)
  - `HERO_RAIL: { label: string; from: number }[]` (`rail` alanı olan aşamalardan türetilir)
  - `WHATSAPP_URL: string`, `PHONE_HREF: string`, `PHONE_DISPLAY: string`

- [ ] **Step 1: Başarısız testi yaz**

`src/components/hero/hero-stages.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { HERO_RAIL, HERO_STAGES, PHONE_HREF, WHATSAPP_URL } from "./hero-stages";

describe("HERO_STAGES", () => {
  it("7 asama: 1 giris + 6 adim", () => {
    expect(HERO_STAGES).toHaveLength(7);
    expect(HERO_STAGES[0].kind).toBe("intro");
    expect(HERO_STAGES.slice(1).every((s) => s.kind === "step")).toBe(true);
  });
  it("araliklar 0-1 icinde, sirali ve ust uste binmez", () => {
    for (const s of HERO_STAGES) {
      expect(s.from).toBeGreaterThanOrEqual(0);
      expect(s.to).toBeLessThanOrEqual(1);
      expect(s.from).toBeLessThan(s.to);
    }
    for (let i = 1; i < HERO_STAGES.length; i++) {
      expect(HERO_STAGES[i].from).toBeGreaterThan(HERO_STAGES[i - 1].to);
    }
  });
  it("her asamada baslik ve metin var, adimlarda etiket var", () => {
    for (const s of HERO_STAGES) {
      expect(s.title.trim().length).toBeGreaterThan(0);
      expect(s.body.trim().length).toBeGreaterThan(0);
      if (s.kind === "step") expect(s.kick).toMatch(/^0\d · /);
    }
  });
  it("yalnizca son asamada CTA var", () => {
    expect(HERO_STAGES.filter((s) => s.cta)).toHaveLength(1);
    expect(HERO_STAGES[HERO_STAGES.length - 1].cta).toBe(true);
  });
  it("kanitsiz vaat ve emoji icermez", () => {
    const all = JSON.stringify(HERO_STAGES).toLowerCase();
    for (const bad of ["garanti", "lider", "kendi ustamız", "günde teslim"]) {
      expect(all).not.toContain(bad);
    }
    expect(/\p{Extended_Pictographic}/u.test(all)).toBe(false);
  });
});

describe("HERO_RAIL / iletisim", () => {
  it("ray 6 etiket ve artan baslangic", () => {
    expect(HERO_RAIL).toHaveLength(6);
    for (let i = 1; i < HERO_RAIL.length; i++) {
      expect(HERO_RAIL[i].from).toBeGreaterThan(HERO_RAIL[i - 1].from);
    }
  });
  it("baglantilar dogru", () => {
    expect(WHATSAPP_URL.startsWith("https://wa.me/905326776152")).toBe(true);
    expect(PHONE_HREF).toBe("tel:+905326776152");
  });
});
```

- [ ] **Step 2: Başarısızlığı doğrula**

Run: `npx vitest run src/components/hero/hero-stages.test.ts`
Expected: FAIL, "Failed to resolve import ./hero-stages".

- [ ] **Step 3: Uygulamayı yaz**

`src/components/hero/hero-stages.ts`:
```ts
export type HeroStage = {
  id: string;
  kind: "intro" | "step";
  kick?: string;
  title: string;
  em?: string;
  body: string;
  /** Kaydirma ilerlemesi araligi (0-1). Gercek klipler gelince videoya gore yeniden ayarlanir. */
  from: number;
  to: number;
  rail?: string;
  cta?: boolean;
};

export const PHONE_HREF = "tel:+905326776152";
export const PHONE_DISPLAY = "+90 (532) 677 61 52";
export const WHATSAPP_URL =
  "https://wa.me/905326776152?text=" +
  encodeURIComponent("Merhaba, banyo ürünleri için fiyat almak istiyorum.");

export const HERO_STAGES: HeroStage[] = [
  {
    id: "intro",
    kind: "intro",
    title: "Ham odadan hayalinizdeki banyoya.",
    body: "Duvar ve zemin karosundan armatüre, banyonuzun tüm malzemesi tek yerde.",
    from: 0,
    to: 0.1,
  },
  {
    id: "yalitim",
    kind: "step",
    kick: "01 · Yalıtım",
    title: "Önce su yalıtımı,",
    em: "sonra her şey.",
    body: "Islak hacimde karo kadar yalıtım da önemli. Yapı kimyasalları ve yalıtım ürünleri.",
    from: 0.14,
    to: 0.25,
    rail: "Yalıtım",
  },
  {
    id: "duvar",
    kind: "step",
    kick: "02 · Duvar",
    title: "Duvarda kesintisiz",
    em: "mermer dokusu.",
    body: "Büyük ebat, ince derzli mermer görünümlü porselen plakalar.",
    from: 0.27,
    to: 0.37,
    rail: "Duvar",
  },
  {
    id: "zemin",
    kind: "step",
    kick: "03 · Zemin",
    title: "Sağlam, kaymaz",
    em: "koyu zemin.",
    body: "Islak zeminler için kaymaz ve uzun ömürlü yer karoları.",
    from: 0.4,
    to: 0.5,
    rail: "Zemin",
  },
  {
    id: "dus",
    kind: "step",
    kick: "04 · Duş",
    title: "Cam kabin,",
    em: "robot duş takımı.",
    body: "Duşakabin, yağmur başlığı, robot duş takımı ve ışıklı niş.",
    from: 0.52,
    to: 0.62,
    rail: "Duş",
  },
  {
    id: "dolap",
    kind: "step",
    kick: "05 · Dolap ve ayna",
    title: "Taş lavabo,",
    em: "ışıklı ayna.",
    body: "Banyo dolabı, lavabo, armatür ve musluk seçenekleri.",
    from: 0.65,
    to: 0.75,
    rail: "Dolap",
  },
  {
    id: "hazir",
    kind: "step",
    kick: "06 · Hazır",
    title: "Banyonuz hazır.",
    em: "Fiyatı sorun.",
    body: "Metrajınıza ve seçtiğiniz ürünlere göre fiyat teklifi alın.",
    from: 0.79,
    to: 1,
    rail: "Işık",
    cta: true,
  },
];

export const HERO_RAIL = HERO_STAGES.filter((s) => s.rail).map((s) => ({
  label: s.rail as string,
  from: s.from,
}));
```

- [ ] **Step 4: Testin geçtiğini doğrula**

Run: `npx vitest run`
Expected: PASS (heroMath + hero-stages, tümü yeşil).

---

### Task 3: Video üretim betiği ve geçici test videosu

**Files:**
- Create: `scripts/build-hero-video.mjs`
- Create (üretilir): `public/hero/hero.mp4`, `hero-mobile.mp4`, `poster.jpg`, `final.jpg`

**Interfaces:**
- Produces: `node scripts/build-hero-video.mjs [--frames <dizin>] [--out <dizin>]`. Varsayılan `--frames taslak/banyo-kareleri`, `--out public/hero`. Kareler sırayla: `01-ham-oda.png, 02-kirmizi-yalitim.png, 03-duvar.png, 04-zemin.png, 05-dus-cam.png, 06-lavabo-kuvet.png, 07-final.png`. Her kare 2.5 sn, aralarında 1.0 sn çapraz geçiş (toplam 11.5 sn), 60 fps, tüm kareler keyframe (`-g 1`).

- [ ] **Step 1: Betiği yaz**

`scripts/build-hero-video.mjs`:
```js
// Gecici test videosu: mevcut sahne karelerinden all-intra MP4 uretir.
// Gercek Kling klipleri gelince Task 7'deki komutlar kullanilir.
import { spawnSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";

const arg = (name, def) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : def;
};
const framesDir = arg("--frames", "taslak/banyo-kareleri");
const outDir = arg("--out", "public/hero");
const FILES = [
  "01-ham-oda.png",
  "02-kirmizi-yalitim.png",
  "03-duvar.png",
  "04-zemin.png",
  "05-dus-cam.png",
  "06-lavabo-kuvet.png",
  "07-final.png",
];
const HOLD = 2.5;
const FADE = 1.0;

mkdirSync(outDir, { recursive: true });

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) {
    console.error("ffmpeg basarisiz:", args.join(" "));
    process.exit(1);
  }
}

function buildVideo(width, height, crf, outFile) {
  const inputs = FILES.flatMap((f) => ["-loop", "1", "-t", String(HOLD), "-i", path.join(framesDir, f)]);
  const scaled = FILES.map((_, i) => `[${i}:v]scale=${width}:${height},setsar=1,fps=60[s${i}]`);
  let chain = "s0";
  const xf = [];
  for (let i = 1; i < FILES.length; i++) {
    const offset = (HOLD - FADE) * i;
    const out = i === FILES.length - 1 ? "vout" : `x${i}`;
    xf.push(`[${chain}][s${i}]xfade=transition=fade:duration=${FADE}:offset=${offset}[${out}]`);
    chain = out;
  }
  ffmpeg([
    ...inputs,
    "-filter_complex",
    [...scaled, ...xf].join(";"),
    "-map",
    "[vout]",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    String(crf),
    "-g",
    "1",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-an",
    outFile,
  ]);
}

buildVideo(1280, 720, 20, path.join(outDir, "hero.mp4"));
buildVideo(854, 480, 24, path.join(outDir, "hero-mobile.mp4"));

ffmpeg(["-i", path.join(framesDir, FILES[0]), "-vf", "scale=1280:720", "-q:v", "3", path.join(outDir, "poster.jpg")]);
ffmpeg([
  "-i",
  path.join(framesDir, FILES[FILES.length - 1]),
  "-vf",
  "scale=1280:720",
  "-q:v",
  "3",
  path.join(outDir, "final.jpg"),
]);

for (const f of ["hero.mp4", "hero-mobile.mp4", "poster.jpg", "final.jpg"]) {
  const mb = statSync(path.join(outDir, f)).size / 1048576;
  console.log(`${f}: ${mb.toFixed(1)} MB`);
}
```

- [ ] **Step 2: Çalıştır**

Run: `node scripts/build-hero-video.mjs`
Expected: dört dosya yazılır ve boyutlar basılır. Masaüstü videosu 40 MB'ı aşarsa crf'yi 20'den 24'e çıkarıp tekrar çalıştır; boyutu rapor et (hedef ~25 MB, gerçek video için ayrıca ayarlanır).

- [ ] **Step 3: Videoyu doğrula**

Run: `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,duration -of default=nw=1 public/hero/hero.mp4`
Expected: width=1280, height=720, r_frame_rate=60/1, duration≈11.5, nb_frames≈690.

Run: `ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 public/hero/hero.mp4 | sort | uniq -c`
Expected: yalnızca `I` satırı (tüm kareler keyframe).

---

### Task 4: Seek döngüsü hook'u

**Files:**
- Create: `src/components/hero/useHeroScrub.ts`

**Interfaces:**
- Consumes: `heroMath.ts` (`clamp, scrollProgress, videoTarget, easeToward, clampToBuffered, isActive, activeIndex`).
- Produces: `useHeroScrub(rootRef: RefObject<HTMLElement | null>, handlers: { onLoadProgress: (pct: number) => void; onReady: () => void }): void`. `rootRef` hero kabuğudur (`<section>`). Hook içinde bulunacak DOM sözleşmesi:
  - `video[data-hero-video]`, `[data-hero-bar]`, `[data-hero-rail]` (içinde `[data-from]` öğeleri), `[data-hero-cue]`, `[data-cap]` öğeleri (`data-from`, `data-to`).

- [ ] **Step 1: Hook'u yaz**

`src/components/hero/useHeroScrub.ts`:
```ts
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

    function onScroll() {
      const r = root!.getBoundingClientRect();
      const p = scrollProgress(r.top, root!.offsetHeight, innerHeight);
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
```

- [ ] **Step 2: Tür denetimi**

Run: `npx tsc --noEmit -p tsconfig.json`
Expected: bu dosyadan kaynaklanan hata yok. (Başka dosyalardaki önceden var olan hatalar varsa not et, bu görevin kapsamı dışında.)

---

### Task 5: Görünüm (CSS) ve bileşen

**Files:**
- Create: `src/components/hero/hero.css`, `src/components/hero/ScrollHero.tsx`

**Interfaces:**
- Consumes: `HERO_STAGES, HERO_RAIL, WHATSAPP_URL, PHONE_HREF, PHONE_DISPLAY` (`hero-stages.ts`), `useHeroScrub` (Task 4).
- Produces: `export function ScrollHero(): JSX.Element`.

- [ ] **Step 1: Stil dosyasını yaz**

`src/components/hero/hero.css`:
```css
.hero-root {
  --h-bg: #120a08;
  --h-cream: #f3e8da;
  --h-sec: #cdbba8;
  --h-red: #e30613;
  --h-red-hover: #c20511;
  --h-brass: #c9a46a;
  --h-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --h-header: 66px;
  background: var(--h-bg);
  color: var(--h-cream);
  font-family: "Fira Sans", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.hero-root h1,
.hero-root h2 {
  font-family: "DM Serif Display", Georgia, serif;
  font-weight: 400;
  letter-spacing: 0.005em;
  margin: 0;
}

/* yukleme ekrani */
.hero-loader {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: var(--h-bg);
  display: grid;
  place-items: center;
  transition: opacity 0.8s var(--h-ease), transform 0.9s var(--h-ease);
}
.hero-loader.done {
  opacity: 0;
  transform: translateY(-3%);
  pointer-events: none;
}
.hero-loader__inner {
  display: grid;
  gap: 18px;
  justify-items: center;
  width: min(280px, 70vw);
}
.hero-loader__logo {
  width: 100%;
  height: auto;
  display: block;
}
.hero-loader__track {
  width: 100%;
  height: 2px;
  background: rgba(243, 232, 218, 0.16);
}
.hero-loader__fill {
  height: 100%;
  width: 0;
  background: var(--h-red);
  transition: width 0.25s linear;
}
.hero-loader__pct {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: var(--h-sec);
}

/* ust menu */
.hero-header {
  position: fixed;
  inset: 0 0 auto 0;
  height: var(--h-header);
  z-index: 90;
  display: flex;
  align-items: center;
  background: linear-gradient(to bottom, rgba(18, 10, 8, 0.7), transparent);
}
.hero-header__in {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.hero-header__logo img {
  height: 34px;
  width: auto;
  display: block;
}
.hero-header nav {
  display: flex;
  align-items: center;
  gap: 28px;
}
.hero-header nav a:not(.hero-btn) {
  color: var(--h-cream);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.02em;
  padding: 8px 2px;
  min-height: 24px;
}
.hero-header nav a:not(.hero-btn):hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 6px;
}

/* dugmeler */
.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  background: var(--h-red);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  border: 1px solid var(--h-red);
  transition: transform 0.3s var(--h-ease), background 0.3s;
}
.hero-btn:hover {
  background: var(--h-red-hover);
  border-color: var(--h-red-hover);
  transform: translateY(-2px);
}
.hero-btn:active {
  transform: translateY(0);
}
.hero-btn--ghost {
  background: transparent;
  border-color: rgba(243, 232, 218, 0.55);
  color: var(--h-cream);
}
.hero-btn--ghost:hover {
  background: rgba(243, 232, 218, 0.12);
  border-color: var(--h-cream);
}
.hero-root a:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
  box-shadow: 0 0 0 6px var(--h-red);
}

/* sahne */
.hero {
  position: relative;
  height: 400vh;
  background: var(--h-bg);
}
.hero__stage {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  background: var(--h-bg);
}
.hero__stage::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(to right, rgba(18, 10, 8, 0.82), rgba(18, 10, 8, 0.4) 45%, transparent 70%),
    linear-gradient(to top, rgba(18, 10, 8, 0.55), transparent 35%);
}
.hero__video-wrap,
.hero__video-wrap video,
.hero__final {
  width: 100%;
  height: 100%;
}
.hero__video-wrap video,
.hero__final {
  object-fit: cover;
  display: block;
}
.hero__final {
  display: none;
}
.hero__bar {
  position: absolute;
  left: 0;
  top: 0;
  height: 2px;
  width: 100%;
  background: var(--h-red);
  transform-origin: left;
  transform: scaleX(0);
  z-index: 5;
}

/* yazilar */
.hero__caps {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}
.hero__cap {
  position: absolute;
  inset: auto 0 12vh 0;
  visibility: hidden;
  transition: visibility 0s 0.6s;
}
.hero__cap.on {
  visibility: visible;
  transition-delay: 0s;
}
.hero__cap-in {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 28px;
}
.hero__block {
  max-width: 460px;
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.6s var(--h-ease), transform 0.9s var(--h-ease);
}
.hero__cap.on .hero__block {
  opacity: 1;
  transform: none;
}
.hero__cap--intro .hero__block {
  max-width: 720px;
}
.hero__eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--h-sec);
}
.hero__kick {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--h-sec);
}
.hero__h1 {
  font-size: clamp(52px, min(6.8vw, 11.5vh), 104px);
  line-height: 0.98;
  margin-top: 14px !important;
}
.hero__h1 .w {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  padding-bottom: 0.08em;
}
.hero__h1 .w > i {
  display: inline-block;
  font-style: normal;
  transform: translateY(110%);
  transition: transform 1.1s var(--h-ease);
  transition-delay: calc(var(--i, 0) * 80ms);
}
.hero-root.ready .hero__h1 .w > i {
  transform: none;
}
.hero__sub {
  margin: 18px 0 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--h-cream);
  max-width: 42ch;
}
.hero__h2 {
  font-size: clamp(32px, min(3.4vw, 5.6vh), 52px);
  line-height: 1.05;
  margin-top: 10px !important;
  color: #fff;
}
.hero__h2 em {
  font-style: italic;
  color: #f1d9a8;
}
.hero__body {
  margin: 14px 0 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--h-cream);
  max-width: 36ch;
}
.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
  pointer-events: auto;
}

/* ray */
.hero__rail {
  position: absolute;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 14px;
  z-index: 4;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.6s;
}
.hero__rail.live {
  opacity: 1;
}
.hero__rail div {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(243, 232, 218, 0.7);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
  transition: color 0.5s;
}
.hero__rail div i {
  display: block;
  width: 18px;
  height: 1px;
  background: currentColor;
  transition: width 0.6s var(--h-ease);
}
.hero__rail div.on {
  color: #fff;
}
.hero__rail div.on i {
  width: 44px;
  background: var(--h-red);
  height: 2px;
}

/* kaydirma ipucu */
.hero__cue {
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--h-cream);
  transition: opacity 0.5s;
}
.hero__cue i {
  width: 1px;
  height: 30px;
  background: linear-gradient(to bottom, var(--h-cream), transparent);
  animation: hero-cue 2s infinite;
}
@keyframes hero-cue {
  0% {
    transform: scaleY(0);
    transform-origin: top;
  }
  50% {
    transform: scaleY(1);
    transform-origin: top;
  }
  51% {
    transform-origin: bottom;
  }
  100% {
    transform: scaleY(0);
    transform-origin: bottom;
  }
}

/* mobil: video ustte 16:9, metin altta */
@media (max-width: 700px) {
  .hero-header nav a:not(.hero-btn) {
    display: none;
  }
  .hero-header__in {
    padding: 0 18px;
  }
  .hero__video-wrap,
  .hero__video-wrap video {
    height: auto;
  }
  .hero__video-wrap video {
    aspect-ratio: 16 / 9;
    object-fit: cover;
    margin-top: var(--h-header);
  }
  .hero__stage::after {
    background: linear-gradient(to bottom, rgba(18, 10, 8, 0.4), transparent 20%);
  }
  .hero__cap,
  .hero__cap--intro {
    inset: calc(var(--h-header) + 56.25vw + 24px) 0 auto 0;
  }
  .hero__cap-in {
    padding: 0 18px;
  }
  .hero__h1 {
    font-size: clamp(40px, 12vw, 56px);
  }
  .hero__h2 {
    font-size: 30px;
  }
  .hero__body {
    font-size: 15px;
  }
  .hero__bar {
    top: calc(var(--h-header) + 56.25vw - 2px);
  }
  .hero__rail,
  .hero__cue {
    display: none;
  }
}

/* hareketi azalt: final kare sabit, tum metinler alt alta */
@media (prefers-reduced-motion: reduce) {
  .hero {
    height: auto;
  }
  .hero__stage {
    position: relative;
    height: auto;
    overflow: visible;
  }
  .hero__stage::after,
  .hero__video-wrap,
  .hero__bar,
  .hero__rail,
  .hero__cue {
    display: none;
  }
  .hero__final {
    display: block;
    height: 56vw;
    max-height: 70vh;
    margin-top: var(--h-header);
  }
  .hero__caps {
    position: static;
    pointer-events: auto;
    padding: 28px 0 56px;
  }
  .hero__cap,
  .hero__cap--intro {
    position: static;
    visibility: visible;
    margin-bottom: 36px;
  }
  .hero__block,
  .hero__h1 .w > i {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .hero__cue i {
    animation: none;
  }
}
```

- [ ] **Step 2: Bileşeni yaz**

Logo dosyası `public/logo-horizontal.svg` yükleme ekranında ve menüde kullanılır. Koyu zeminde okunur olduğu Step 4'te doğrulanır; okunmuyorsa `public/logo-egemen.png` denenir.

`src/components/hero/ScrollHero.tsx`:
```tsx
import { useCallback, useRef, useState } from "react";
import "./hero.css";
import { HERO_RAIL, HERO_STAGES, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_URL } from "./hero-stages";
import { useHeroScrub } from "./useHeroScrub";

export function ScrollHero() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [pct, setPct] = useState(0);
  const [ready, setReady] = useState(false);

  const onLoadProgress = useCallback((v: number) => setPct((old) => (Math.round(v) === old ? old : Math.round(v))), []);
  const onReady = useCallback(() => setReady(true), []);
  useHeroScrub(heroRef, { onLoadProgress, onReady });

  return (
    <div ref={rootRef} className={"hero-root" + (ready ? " ready" : "")}>
      <div className={"hero-loader" + (ready ? " done" : "")} role="status" aria-live="polite" hidden={false}>
        <div className="hero-loader__inner">
          <img className="hero-loader__logo" src="/logo-horizontal.svg" alt="Egemen Yapı" />
          <div className="hero-loader__track">
            <div className="hero-loader__fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="hero-loader__pct">{`YÜKLENİYOR · ${pct}%`}</div>
        </div>
      </div>

      <header className="hero-header">
        <div className="hero-header__in">
          <a className="hero-header__logo" href="#hero" aria-label="Egemen Yapı ana sayfa">
            <img src="/logo-horizontal.svg" alt="Egemen Yapı" />
          </a>
          <nav aria-label="Ana menü">
            <a href="#urunler">Ürünler</a>
            <a href="#banyo">Banyo</a>
            <a href="#hakkimizda">Hakkımızda</a>
            <a href="#iletisim">İletişim</a>
            <a className="hero-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Fiyat sor
            </a>
          </nav>
        </div>
      </header>

      <section ref={heroRef} className="hero" id="hero" aria-label="Banyonun kurulumu">
        <div className="hero__stage">
          <div className="hero__video-wrap">
            <video data-hero-video playsInline muted preload="auto" poster="/hero/poster.jpg" aria-hidden="true" />
          </div>
          <img className="hero__final" src="/hero/final.jpg" alt="Tamamlanmış banyo" />
          <div className="hero__bar" data-hero-bar />

          <div className="hero__rail" data-hero-rail aria-hidden="true">
            {HERO_RAIL.map((r) => (
              <div key={r.label} data-from={r.from}>
                <i />
                {r.label}
              </div>
            ))}
          </div>

          <div className="hero__caps">
            {HERO_STAGES.map((s) => (
              <div
                key={s.id}
                className={"hero__cap" + (s.kind === "intro" ? " hero__cap--intro on" : "")}
                data-cap
                data-from={s.from}
                data-to={s.to}
              >
                <div className="hero__cap-in">
                  <div className="hero__block">
                    {s.kind === "intro" ? (
                      <>
                        <span className="hero__eyebrow">Egemen Yapı · Seramik, granit, banyo</span>
                        <h1 className="hero__h1">
                          {s.title.split(" ").map((w, i) => (
                            <span key={i}>
                              <span className="w">
                                <i style={{ ["--i" as string]: i }}>{w}</i>
                              </span>{" "}
                            </span>
                          ))}
                        </h1>
                        <p className="hero__sub">{s.body}</p>
                      </>
                    ) : (
                      <>
                        <div className="hero__kick">{s.kick}</div>
                        <h2 className="hero__h2">
                          {s.title}
                          {s.em ? (
                            <>
                              <br />
                              <em>{s.em}</em>
                            </>
                          ) : null}
                        </h2>
                        <p className="hero__body">{s.body}</p>
                        {s.cta ? (
                          <div className="hero__cta">
                            <a className="hero-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                              WhatsApp'tan fiyat sor
                            </a>
                            <a className="hero-btn hero-btn--ghost" href={PHONE_HREF}>
                              Hemen ara {PHONE_DISPLAY}
                            </a>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hero__cue" data-hero-cue>
            <span>Odanın kurulumunu izlemek için kaydırın</span>
            <i />
          </div>
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 3: Tür denetimi**

Run: `npx tsc --noEmit -p tsconfig.json`
Expected: hero dosyalarından kaynaklanan hata yok.

---

### Task 6: Rota ve tarayıcıda doğrulama

**Files:**
- Create: `src/routes/hero.tsx`
- Auto-regenerated: `src/routeTree.gen.ts`

**Interfaces:**
- Consumes: `ScrollHero` (Task 5).
- Produces: `/hero` rotası (noindex).

- [ ] **Step 1: Rotayı yaz**

`src/routes/hero.tsx`:
```tsx
import { createFileRoute } from "@tanstack/react-router";
import { ScrollHero } from "@/components/hero/ScrollHero";

export const Route = createFileRoute("/hero")({
  head: () => ({
    meta: [
      { title: "Egemen Yapı | Banyonun kurulumu" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ScrollHero,
});
```

- [ ] **Step 2: Derleme**

Run: `npm run build`
Expected: derleme hatasız biter; `src/routeTree.gen.ts` `/hero` rotasını içerir.

- [ ] **Step 3: Geliştirme sunucusunu aç**

`.claude/launch.json` içinde bir yapılandırma yoksa ekle (`name: "dev"`, `runtimeExecutable: "npm"`, `runtimeArgs: ["run","dev"]`, `port` Vite çıktısındaki port). `preview_start {name:"dev"}` ile aç, `/hero` adresine git.

- [ ] **Step 4: Davranışı doğrula (her biri gerçek ölçüm/ekran görüntüsü ile)**

1. Yükleme ekranı yüzde gösterir, video hazır olunca kalkar; `read_console_messages` hata yok.
2. `javascript_tool` ile `scrollTo` değerleri: `p=0.05, 0.20, 0.32, 0.45, 0.57, 0.70, 0.90`; her birinde `video.currentTime` artar, ekranda ilgili aşama metni görünür, diğerleri `visibility:hidden`.
3. Aşama başlıkları gövdenin ≥2,5 katı: `getComputedStyle` ile `h2` ve `.hero__body` yazı boyutları ölçülür.
4. Yazı okunurluğu: her aşamada ekran görüntüsü alınıp metin/zemin okunur mu bakılır (öznel; kullanıcıya gösterilir).
5. `resize_window` 414 px ve 320 px: yatay taşma yok (`document.documentElement.scrollWidth <= innerWidth`), video üstte, metin altta, ray gizli.
6. Klavye: Tab ile "Fiyat sor", son aşamadaki iki düğme odaklanır ve odak halkası görünür.
7. Hareketi azalt: `emulateMedia`/tarayıcı ayarı ile reduce; final kare ve tüm metinler alt alta görünür, video istenmez (`read_network_requests` içinde hero.mp4 yok).
8. Boyut: `public/hero/hero.mp4` ve `hero-mobile.mp4` MB değerleri rapora yazılır.

- [ ] **Step 5: Kapsam kontrolü**

Run: `git status --short`
Expected: yeni/değişen dosyalar yalnızca bu planın dosya listesindekiler (+ `package.json`, lock dosyaları, `routeTree.gen.ts`). `src/routes/index.tsx` değişmemiş olmalı.

---

### Task 7: Gerçek Kling kliplerinin işlenmesi (klipler gelince)

**Files:**
- Modify: `scripts/build-hero-video.mjs` (klip kipi ekle), `src/components/hero/hero-stages.ts` (aralıkları gerçek videoya göre ayarla)

Bu görev kullanıcı 7 klibi `taslak/kling-klipler/v1.mp4 ... v7.mp4` olarak koyduktan sonra yapılır. Komutlar (süre ve hız çarpanları gerçek kliplere göre ölçülerek seçilir, burada yöntem sabittir):

- [ ] **Step 1: Her klibi hızlandır ve ortak formata getir**

Run (her klip için, `S` = hız çarpanı, örn. 2.5):
`ffmpeg -y -i v1.mp4 -vf "setpts=PTS/S,scale=1280:720,fps=60" -an -c:v libx264 -crf 14 -pix_fmt yuv420p n1.mp4`

- [ ] **Step 2: Birleştir ve all-intra kodla**

Run: `ffmpeg -y -f concat -safe 0 -i list.txt -c:v libx264 -preset slow -crf 20 -g 1 -pix_fmt yuv420p -movflags +faststart -an public/hero/hero.mp4`
(`list.txt` içinde `file 'n1.mp4'` satırları.) Boyut 25 MB'ı aşarsa crf artır ya da `S` artır; ölçülen boyut rapor edilir.

- [ ] **Step 3: Aşama aralıklarını videoya göre ayarla**

Her aşamanın "parça yerine oturdu" zamanını videodan oku (`ffmpeg ... -vf select` ile kare sheet), `p = t / duration * 0.96` ile `from/to` değerlerini `hero-stages.ts`'te güncelle; `npx vitest run` yeşil kalmalı.

- [ ] **Step 4: Pars finali**

Son klibin bitiş karesi kullanıcının onayladığı pars karesi olmalı; `final.jpg` bu kareden üretilir: `ffmpeg -sseof -0.1 -i public/hero/hero.mp4 -frames:v 1 -q:v 3 public/hero/final.jpg`.

---

## Self-Review (spec kapsamı)

- Mekanizma (all-intra, currentTime, yumuşatma, `seeked` kapısı, yükleme, iOS prime, poster): Task 3, 4, 5.
- 7 aşama + etiket + ürün grubu: Task 2.
- Ekran öğeleri (etiket, başlık, metin, h1 kelime animasyonu, ray, çubuk, ipucu, kırmızı düğmeler, karartma): Task 5.
- Menü rengi parlaklığa göre dönmesi: bilinçli olarak çıkarıldı; tüm kareler koyu olduğundan menü sabit açık renkte, üstte gradyan karartma ile. Gerçek videoda parlak kare çıkarsa Task 7'de eklenir.
- Hero sonrası menünün dolu zemine dönmesi: hero tek başına sayfa olduğundan ertelendi (hero sonrası bölümler eklenince).
- Reduced-motion, mobil, erişilebilirlik: Task 5 (CSS) + Task 6 (doğrulama).
- Video üretim hattı: Task 3 (geçici) ve Task 7 (gerçek).
- Doğrulama ve boyut ölçümü: Task 3 Step 2-3, Task 6 Step 4.
- Gövde yazı tipi: spec "Outfit" diyordu; kurulu olan Fira Sans kullanıldı (ekstra bağımlılık yok). Spec buna göre not düşülecek.
- Tür tutarlılığı: `useHeroScrub(rootRef, {onLoadProgress, onReady})`, `HERO_STAGES/HERO_RAIL`, heroMath imzaları tüm görevlerde aynı.
