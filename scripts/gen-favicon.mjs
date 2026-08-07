// Generates the Egemen Yapı favicon (PNG + ICO) from the real brand mark:
// isometric building corner (black face + red tiled face), roof chevron
// and red window, on a white rounded chip. No native deps; 4x supersampled.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const OUT = 256;
const SS = 4; // supersample factor
const SIZE = OUT * SS;
const px = new Float32Array(SIZE * SIZE * 4); // alpha in [0,1]

// Brand palette
const BLACK = [33, 30, 31]; // #211e1f
const RED = [227, 6, 19]; // #e30613
const WHITE = [255, 255, 255];
const CHIP_TOP = [255, 255, 255];
const CHIP_BOT = [244, 241, 236];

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

// Point-in-polygon fill (nonzero), relies on 4x supersampling for AA
function fillPoly(points, color) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.max(0, Math.floor(Math.min(...xs)));
  const x1 = Math.min(SIZE - 1, Math.ceil(Math.max(...xs)));
  const y0 = Math.max(0, Math.floor(Math.min(...ys)));
  const y1 = Math.min(SIZE - 1, Math.ceil(Math.max(...ys)));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      let inside = false;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [xi, yi] = points[i];
        const [xj, yj] = points[j];
        if (yi > y + 0.5 !== yj > y + 0.5 && x + 0.5 < ((xj - xi) * (y + 0.5 - yi)) / (yj - yi) + xi)
          inside = !inside;
      }
      if (inside) blend(x, y, color, 1);
    }
  }
}

// Thick line as a polygon quad
function lineQuad(x1, y1, x2, y2, w, color) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * (w / 2);
  const ny = (dx / len) * (w / 2);
  fillPoly(
    [
      [x1 + nx, y1 + ny],
      [x2 + nx, y2 + ny],
      [x2 - nx, y2 - ny],
      [x1 - nx, y1 - ny],
    ],
    color,
  );
}

// ================= Composition =================
// White rounded chip
fillRoundedRectGrad(10 * SS, 10 * SS, 236 * SS, 236 * SS, 52 * SS, CHIP_TOP, CHIP_BOT);

// Mark geometry is designed in a 410x400 box; map it onto the chip.
const K = (212 / 372) * SS; // scale to supersampled px
const OX = (10 + (236 - (354 * 212) / 372) / 2) * SS;
const OY = (10 + (236 - 212) / 2) * SS;
const X = (v) => (v - 28) * K + OX;
const Y = (v) => (v - 15) * K + OY;
const P = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);

const A = [205, 15],
  B = [85, 80],
  C = [85, 215],
  D = [205, 275],
  E = [325, 80],
  F = [325, 215];
const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

// Left face (black) with window slits
fillPoly(P([B, A, D, C]), BLACK);
const faceP = (u, v) => [
  85 + 120 * u,
  80 - 65 * u + 135 * v + 125 * u * v,
];
for (let k = 0; k < 3; k++) {
  const u0 = 0.18 + 0.26 * k;
  const w = 0.1;
  const lean = 0.06;
  fillPoly(
    P([faceP(u0 + lean, 0.16), faceP(u0 + w + lean, 0.16), faceP(u0 + w, 0.88), faceP(u0, 0.88)]),
    WHITE,
  );
}

// Right face (red tiles) with white grid
fillPoly(P([A, E, F, D]), RED);
const gw = 7;
for (const t of [1 / 3, 2 / 3]) {
  const tp = lerp(A, E, t);
  const bp = lerp(D, F, t);
  lineQuad(X(tp[0]), Y(tp[1]), X(bp[0]), Y(bp[1]), gw * K, WHITE);
  const lp = lerp(A, D, t);
  const rp = lerp(E, F, t);
  lineQuad(X(lp[0]), Y(lp[1]), X(rp[0]), Y(rp[1]), gw * K, WHITE);
}

// Roof chevron (black)
fillPoly(
  P([
    [28, 378],
    [205, 296],
    [382, 378],
    [350, 378],
    [205, 326],
    [58, 378],
  ]),
  BLACK,
);

// Small red window
for (const [wx, wy] of [
  [191, 348],
  [212, 348],
  [191, 369],
  [212, 369],
]) {
  fillPoly(
    P([
      [wx, wy],
      [wx + 16, wy],
      [wx + 16, wy + 16],
      [wx, wy + 16],
    ]),
    RED,
  );
}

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
