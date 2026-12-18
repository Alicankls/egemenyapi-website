import { describe, expect, it } from "vitest";
import { HERO_RAIL, HERO_STAGES, PHONE_HREF, WHATSAPP_URL } from "./hero-stages";

describe("HERO_STAGES", () => {
  it("6 asama: 1 giris + 5 adim", () => {
    expect(HERO_STAGES).toHaveLength(6);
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
      if (s.kind === "step") expect((s.kick ?? "").trim().length).toBeGreaterThan(0);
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
  it("ray 5 etiket ve artan baslangic", () => {
    expect(HERO_RAIL).toHaveLength(5);
    for (let i = 1; i < HERO_RAIL.length; i++) {
      expect(HERO_RAIL[i].from).toBeGreaterThan(HERO_RAIL[i - 1].from);
    }
  });
  it("baglantilar dogru", () => {
    expect(WHATSAPP_URL.startsWith("https://wa.me/905326776152")).toBe(true);
    expect(PHONE_HREF).toBe("tel:+905326776152");
  });
});
