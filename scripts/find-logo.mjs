// Scans fetched HTML files for logo image URLs.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
  const s = readFileSync(f, "latin1");
  const out = new Set();
  for (const m of s.matchAll(/(?:src|href)\s*=\s*["']([^"']*logo[^"']*)["']/gi)) out.add(m[1]);
  for (const m of s.matchAll(/og:image["']\s+content=["']([^"']+)["']/gi)) out.add("OG:" + m[1]);
  console.log("==== " + f);
  console.log([...out].slice(0, 20).join("\n") || "(nothing)");
}
