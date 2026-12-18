import { describe, expect, it } from "vitest";
import { formatPhone } from "./Contact";

describe("formatPhone", () => {
  it("bos girdi bos doner", () => expect(formatPhone("")).toBe(""));
  it("harfleri ve isaretleri atar", () => expect(formatPhone("abc0532-677")).toBe("0532 677"));
  it("11 haneyi 4-3-2-2 gruplar", () => expect(formatPhone("05326776152")).toBe("0532 677 61 52"));
  it("11 haneden fazlasini keser", () => expect(formatPhone("053267761529999")).toBe("0532 677 61 52"));
  it("kismi girdiyi gruplar", () => expect(formatPhone("05326")).toBe("0532 6"));
});
