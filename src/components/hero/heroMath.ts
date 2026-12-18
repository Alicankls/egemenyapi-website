export function clamp(x: number, a: number, b: number): number {
  return x < a ? a : x > b ? b : x;
}

/** Hero kabugunun kaydirma ilerlemesi (0-1). rectTop = hero.getBoundingClientRect().top */
export function scrollProgress(rectTop: number, heroHeight: number, viewportHeight: number): number {
  const total = heroHeight - viewportHeight;
  if (total <= 0) return 0;
  // "0 - x" -0 yerine +0 uretir
  return clamp(0 - rectTop / total, 0, 1);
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
