// Generates an Egemen Yapı favicon (PNG + ICO) without native deps.
// Design: ember-orange rounded square with "EY" monogram + "EGEMEN YAPI" wordmark feel.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const SIZE = 256;
const px = new Uint8Array(SIZE * SIZE * 4);

// Colors
const EMBER = [232, 93, 58]; // #e85d3a
const EMBER_DEEP = [200, 70, 40];
const INK = [26, 26, 26];
const BONE = [250, 247, 242];

function setPx(x, y, [r, g, b], a = 255) {
  if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
  const i = (y * SIZE + x) * 4;
  // alpha blend
  const srcA = a / 255;
  const dstA = px[i + 3] / 255;
  const outA = srcA + dstA * (1 - srcA);
  if (outA === 0) return;
  px[i] = Math.round((r * srcA + px[i] * dstA * (1 - srcA)) / outA);
  px[i + 1] = Math.round((g * srcA + px[i + 1] * dstA * (1 - srcA)) / outA);
  px[i + 2] = Math.round((b * srcA + px[i + 2] * dstA * (1 - srcA)) / outA);
  px[i + 3] = Math.round(outA * 255);
}

function fillRect(x0, y0, w, h, color, alpha = 255) {
  for (let y = y0; y < y0 + h; y++)
    for (let x = x0; x < x0 + w; x++) setPx(x, y, color, alpha);
}

function fillCircle(cx, cy, r, color, alpha = 255) {
  for (let y = cy - r; y <= cy + r; y++)
    for (let x = cx - r; x <= cx + r; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d <= r - 0.5) setPx(x, y, color, alpha);
      else if (d <= r + 0.5) setPx(x, y, color, Math.round(alpha * (r + 0.5 - d)));
    }
}

function fillRoundedRect(x0, y0, w, h, rad, color) {
  for (let y = y0; y < y0 + h; y++)
    for (let x = x0; x < x0 + w; x++) {
      const dx = Math.max(x0 + rad - x, 0, x - (x0 + w - 1 - rad));
      const dy = Math.max(y0 + rad - y, 0, y - (y0 + h - 1 - rad));
      const d = Math.hypot(dx, dy);
      if (d <= rad - 0.5) setPx(x, y, color);
      else if (d <= rad + 0.5) setPx(x, y, color, Math.round(255 * (rad + 0.5 - d)));
    }
}

// --- 5x7 bitmap font (only chars we need) ---
const FONT = {
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
};

function drawText(text, x0, y0, scale, color, spacing = 1) {
  let cx = x0;
  for (const ch of text) {
    const glyph = FONT[ch] || FONT[" "];
    for (let gy = 0; gy < 7; gy++)
      for (let gx = 0; gx < 5; gx++)
        if (glyph[gy][gx] === "1") fillRect(cx + gx * scale, y0 + gy * scale, scale, scale, color);
    cx += (5 + spacing) * scale;
  }
  return cx;
}

// ================= Composition =================
// Background: ember rounded square with subtle diagonal depth
fillRoundedRect(8, 8, SIZE - 16, SIZE - 16, 48, EMBER);

// subtle darker triangle bottom-right for depth
for (let y = 0; y < SIZE; y++)
  for (let x = 0; x < SIZE; x++) {
    const t = (x + y) / (SIZE * 2);
    if (t > 0.55) {
      const a = Math.min(60, Math.round((t - 0.55) * 220));
      setPx(x, y, EMBER_DEEP, a);
    }
  }

// thin inner border (bone)
for (let i = 0; i < 3; i++) {
  const inset = 20 + i;
  const w = SIZE - inset * 2;
  for (let x = inset; x < inset + w; x++) {
    setPx(x, inset, BONE, 90);
    setPx(x, inset + w - 1, BONE, 90);
  }
  for (let y = inset; y < inset + w; y++) {
    setPx(inset, y, BONE, 90);
    setPx(inset + w - 1, y, BONE, 90);
  }
}

// Monogram "EY" big, centered
{
  const scale = 16;
  const glyphW = 5 * scale;
  const gap = 6 * 1 * scale; // spacing 1
  const totalW = glyphW * 2 + gap;
  const x0 = Math.round((SIZE - totalW) / 2);
  const y0 = Math.round((SIZE - 7 * scale) / 2) - 14;
  // shadow
  drawText("EY", x0 + 5, y0 + 5, scale, INK, 1);
  drawText("EY", x0, y0, scale, BONE, 1);
}

// wordmark "EGEMEN YAPI" small under
{
  const scale = 3;
  const text = "EGEMEN YAPI";
  const glyphW = 5 * scale;
  const gap = 1 * scale;
  const totalW = text.length * glyphW + (text.length - 1) * gap;
  const x0 = Math.round((SIZE - totalW) / 2);
  const y0 = SIZE - 46;
  drawText(text, x0, y0, scale, BONE, 1);
}

// accent dot
fillCircle(SIZE / 2, SIZE - 62, 4, INK);

// ================= PNG encode =================
function crc32(buf) {
  let c, table = crc32.table;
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
    raw[y * (size * 4 + 1)] = 0; // filter none
    Buffer.from(rgba.buffer, y * size * 4, size * 4).copy(raw, y * (size * 4 + 1) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const png = encodePNG(SIZE, px);
writeFileSync("public/favicon.png", png);

// ================= ICO encode (contains PNG) =================
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry[0] = 0; // 256
entry[1] = 0;
entry[2] = 0;
entry[3] = 0;
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12);
writeFileSync("public/favicon.ico", Buffer.concat([icoHeader, entry, png]));

console.log("favicon.png + favicon.ico written,", png.length, "bytes png");
