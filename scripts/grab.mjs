// Fetches brand homepages, finds logo URLs, downloads the best candidate.
// usage: node scripts/grab.mjs name=https://site ...
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("scripts/tmp", { recursive: true });

for (const arg of process.argv.slice(2)) {
  const eq = arg.indexOf("=");
  const name = arg.slice(0, eq);
  const base = arg.slice(eq + 1);
  console.log("==== " + name + " " + base);
  try {
    const res = await fetch(base, {
      headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const html = await res.text();
    const urls = [];
    for (const m of html.matchAll(/(?:src|href)\s*=\s*["']([^"']*logo[^"']*\.(?:svg|png|webp|jpg|jpeg))["']/gi)) {
      try {
        urls.push(new URL(m[1], res.url).href);
      } catch {}
    }
    const uniq = [...new Set(urls)];
    console.log("candidates:", uniq.slice(0, 5).join("  "));
    const svg = uniq.find((u) => u.endsWith(".svg")) || uniq[0];
    if (!svg) {
      console.log("  no logo found");
      continue;
    }
    const r2 = await fetch(svg, {
      headers: { "user-agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(15000),
    });
    const buf = Buffer.from(await r2.arrayBuffer());
    const ext = svg.split(".").pop().split("?")[0];
    const out = `scripts/tmp/${name}.${ext}`;
    writeFileSync(out, buf);
    console.log("  saved", out, buf.length, "bytes");
    if (ext === "svg") {
      const txt = buf.toString("utf8");
      const fills = [...txt.matchAll(/(?:fill|stop-color)[=:]"?\s*(#[0-9a-fA-F]{3,8})/g)].map((x) => x[1]);
      const vb = (txt.match(/viewBox="([^"]+)"/) || [])[1];
      console.log("  viewBox:", vb, " colors:", [...new Set(fills)].slice(0, 10).join(" "));
    }
  } catch (e) {
    console.log("  ERR", e.message);
  }
}
