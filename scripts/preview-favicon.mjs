// Quick ASCII preview of public/favicon.png (decoder assumes our own encoder output: filter 0, RGBA8)
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

const buf = readFileSync("public/favicon.png");
let off = 8;
let w = 0,
  h = 0;
const idat = [];
while (off < buf.length) {
  const len = buf.readUInt32BE(off);
  const type = buf.toString("ascii", off + 4, off + 8);
  const data = buf.subarray(off + 8, off + 8 + len);
  if (type === "IHDR") {
    w = data.readUInt32BE(0);
    h = data.readUInt32BE(4);
  }
  if (type === "IDAT") idat.push(data);
  off += 12 + len;
}
const raw = inflateSync(Buffer.concat(idat));
const stride = w * 4 + 1;

const chars = " .:-=+*#%@";
const rows = 40;
const cols = 80;
for (let ry = 0; ry < rows; ry++) {
  let line = "";
  for (let rx = 0; rx < cols; rx++) {
    // average block
    let r = 0,
      g = 0,
      b = 0,
      a = 0,
      n = 0;
    const y0 = Math.floor((ry / rows) * h);
    const y1 = Math.floor(((ry + 1) / rows) * h);
    const x0 = Math.floor((rx / cols) * w);
    const x1 = Math.floor(((rx + 1) / cols) * w);
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        const i = y * stride + 1 + x * 4;
        r += raw[i];
        g += raw[i + 1];
        b += raw[i + 2];
        a += raw[i + 3];
        n++;
      }
    r /= n;
    g /= n;
    b /= n;
    a /= n;
    // composite over mid-gray page
    const alpha = a / 255;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) * alpha + 128 * (1 - alpha);
    // mark ember pixels distinctly
    const isEmber = r > 150 && g < 140 && b < 110 && alpha > 0.5;
    line += isEmber ? "O" : chars[Math.min(9, Math.floor((lum / 256) * 10))];
  }
  console.log(line);
}
