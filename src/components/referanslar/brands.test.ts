import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BRANDS } from "./brands";

const pub = (p: string) => path.join(process.cwd(), "public", p);

describe("BRANDS", () => {
  it("Termal Seramik en basta", () => {
    expect(BRANDS[0].name).toBe("Termal Seramik");
  });

  it("isimler benzersiz", () => {
    const names = BRANDS.map((b) => b.name.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });

  it("her logo dosyasi public icinde var", () => {
    for (const b of BRANDS) {
      if (b.logo) expect(existsSync(pub(b.logo)), `${b.name}: ${b.logo}`).toBe(true);
    }
  });

  it("her marka logosuna sahip (yazi karti kalmadi)", () => {
    expect(BRANDS.filter((b) => !b.logo).map((b) => b.name)).toEqual([]);
  });

  it("Newarc var, Nivark yok", () => {
    const names = BRANDS.map((b) => b.name);
    expect(names).toContain("Newarc");
    expect(names).not.toContain("Nivark");
  });

  it("istenen markalarin hepsi listede", () => {
    const need = ["Duratiles", "Uşak Seramik", "Roca", "Tema", "Bien", "Rino", "Vitra", "Weber", "Kalekim"];
    const names = BRANDS.map((b) => b.name);
    for (const n of need) expect(names).toContain(n);
  });

  it("scale degerleri makul aralikta", () => {
    for (const b of BRANDS) if (b.scale !== undefined) expect(b.scale).toBeGreaterThan(0.5), expect(b.scale).toBeLessThan(2.5);
  });
});
