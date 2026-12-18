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
