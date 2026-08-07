// Generates a premium Egemen Yapı favicon (PNG + ICO) without native deps.
// Design: deep-ink rounded tile, architectural "E" monogram built from
// stacked bars (like layered tiles), ember accent bar, hairline keyline.
// Rendered at 4x and box-downsampled for smooth anti-aliased edges.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const OUT = 256;
const SS = 4; // supersample factor
const SIZE = OUT * SS;
const px = new Float32Array(SIZE * SIZE * 4); // linear accumulate, alpha in [0,1]

// Palette
const INK_TOP = [36, 36, 36];
const INK_BOT = [22, 22, 22];
const EMBER = [232, 93, 58];
const EMBER_DEEP = [198, 70, 40];
const BONE = [246, 242, 235];

function blend(x, y, [r, g, b], a) {
  if (x < 0 || y < 0 || x >= SIZE || y >= SIZE || a <= 0) return;
  const i = (y * SIZE + x) * 4;
  const sa = Math.min(1, a);
  const da = px[i + 3];
  const oa = sa + da * (1 - sa);
  if (oa === 0) return;
  px[i] = (r * sa + px[i] * da * (1 - sa)) / oa;
  px[i + 1] = (g * sa + px[i + 1] * da * (1 - sa)) / oa;
  px[i + 2] = (b * sa + px[i + 2] * da * (1 - sa)) / oa;
  px[i + 3] = oa;
}

// Coverage-antialiased rounded-rect fill with vertical gradient
function fillRoundedRectGrad(x0, y0, w, h, rad, top, bot) {
  for (let y = Math.floor(y0); y < y0 + h; y++) {
    const t = (y - y0) / h;
    const col = [
      Math.round(top[0] + (bot[0] - top[0]) * t),
      Math.round(top[1] + (bot[1] - top[1]) * t),
      Math.round(top[2] + (bot[2] - top[2]) * t),
    ];
    for (let x = Math.floor(x0); x < x0 + w; x++) {
      // distance outside the rounded rect (negative inside)
      const cx = Math.max(x0 + rad - x, 0, x - (x0 + w - 1 - rad));
      const cy = Math.max(y0 + rad - y, 0, y - (y0 + h - 1 - rad));
      const d = Math.hypot(cx, cy) - rad;
      const cov = Math.max(0, Math.min(1, 0.5 - d));
      if (cov > 0) blend(x, y, col, cov);
    }
  }
}

// Coverage-antialiased axis-aligned rect
function fillRectAA(x0, y0, w, h, color, alpha = 1) {
  for (let y = Math.floor(y0) - 1; y < y0 + h + 1; y++) {
    for (let x = Math.floor(x0) - 1; x < x0 + w + 1; x++) {
      const covX = Math.max(0, Math.min(x + 1, x0 + w) - Math.max(x, x0));
      const covY = Math.max(0, Math.min(y + 1, y0 + h) - Math.max(y, y0));
      const cov = covX * covY;
      if (cov > 0) blend(x, y, color, cov * alpha);
    }
  }
}

// Hairline ring just inside the rounded square
function strokeRoundedRect(x0, y0, w, h, rad, thick, color, alpha) {
  for (let y = Math.floor(y0) - 2; y < y0 + h + 2; y++) {
    for (let x = Math.floor(x0) - 2; x < x0 + w + 2; x++) {
      const cx = Math.max(x0 + rad - x, 0, x - (x0 + w - 1 - rad));
      const cy = Math.max(y0 + rad - y, 0, y - (y0 + h - 1 - rad));
      const d = Math.hypot(cx, cy) - rad; // <0 inside
      const dist = Math.abs(d + thick / 2) - thick / 2; // ring centered inside edge
      const cov = Math.max(0, Math.min(1, 0.5 - dist));
      if (cov > 0 && d < 0.5) blend(x, y, color, cov * alpha);
    }
  }
}

const S = SS; // shorthand: multiply design coords (in 256 space) by S
const d = (v) => v * S;

// ================= Composition (designed in 256-space) =================
// Base tile
fillRoundedRectGrad(d(10), d(10), d(236), d(236), d(52), INK_TOP, INK_BOT);

// Soft ember glow bottom-right for depth
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const gx = (x / SIZE - 0.85) * SIZE;
    const gy = (y / SIZE - 0.9) * SIZE;
    const dist = Math.hypot(gx, gy) / SIZE;
    const a = Math.max(0, 0.35 - dist) * 0.55;
    if (a > 0.004) blend(x, y, EMBER_DEEP, a);
  }
}

// Hairline keyline
strokeRoundedRect(d(22), d(22), d(212), d(212), d(40), d(2.2), BONE, 0.16);

// ---- Monogram "E" : stacked tile bars ----
// Geometry in 256-space
const spineX = 66;
const barH = 21;
const spineW = 21;
const topY = 70;
const midY = 117.5;
const botY = 165;
const longBar = 108; // top & bottom length from spineX
const midBar = 84; // accent bar length

// subtle drop shadow for the monogram
const sh = [0, 0, 0];
fillRectAA(d(spineX + 2.5), d(topY + 3), d(spineW), d(botY + barH - topY), sh, 0.35);
// bars' shadow
fillRectAA(d(spineX + 2.5), d(topY + 3), d(longBar), d(barH), sh, 0.35);
fillRectAA(d(spineX + 2.5), d(midY + 3), d(midBar), d(barH), sh, 0.35);
fillRectAA(d(spineX + 2.5), d(botY + 3), d(longBar), d(barH), sh, 0.35);

// spine + top + bottom bars in bone
fillRectAA(d(spineX), d(topY), d(spineW), d(botY + barH - topY), BONE);
fillRectAA(d(spineX), d(topY), d(longBar), d(barH), BONE);
fillRectAA(d(spineX), d(botY), d(longBar), d(barH), BONE);

// middle accent bar in ember
fillRectAA(d(spineX), d(midY), d(midBar), d(barH), EMBER);

// small ember square capping the bottom bar's right end (signature detail)
fillRectAA(d(spineX + longBar + 8), d(botY), d(barH), d(barH), EMBER);

// ================= Downsample to 256 =================
const outPx = new Uint8Array(OUT * OUT * 4);
for (let y = 0; y < OUT; y++) {
  for (let x = 0; x < OUT; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const i = ((y * SS + sy) * SIZE + (x * SS + sx)) * 4;
        r += px[i];
        g += px[i + 1];
        b += px[i + 2];
        a += px[i + 3];
      }
    }
    const n = SS * SS;
    const o = (y * OUT + x) * 4;
    outPx[o] = Math.round(r / n);
    outPx[o + 1] = Math.round(g / n);
    outPx[o + 2] = Math.round(b / n);
    outPx[o + 3] = Math.round((a / n) * 255);
  }
}

// ================= PNG encode =================
function crc32(buf) {
  let c,
    table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  c = -1;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePNG(size, rgba) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    Buffer.from(rgba.buffer, y * size * 4, size * 4).copy(raw, y * (size * 4 + 1) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const png = encodePNG(OUT, outPx);
writeFileSync("public/favicon.png", png);

// ================= ICO (wraps the PNG) =================
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12);
writeFileSync("public/favicon.ico", Buffer.concat([icoHeader, entry, png]));

console.log("favicon.png + favicon.ico written,", png.length, "bytes png");
