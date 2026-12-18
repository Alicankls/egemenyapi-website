// Identify image files: prints size + rough ASCII art with color hints.
// PNG: full decode (zlib + unfilter + PLTE/tRNS). JPEG/WebP: size only.
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

function decodePNG(buf) {
  let off = 8;
  let w, h, bitDepth, colorType;
  let plte = null,
    trns = null;
  const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "PLTE") plte = data;
    else if (type === "tRNS") trns = data;
    else if (type === "IDAT") idat.push(data);
    off += 12 + len;
  }
  if (bitDepth !== 8) throw new Error("bitDepth " + bitDepth);
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[colorType];
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * ch;
  const out = Buffer.alloc(w * h * ch);
  let pos = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[pos++];
    for (let x = 0; x < stride; x++) {
      const v = raw[pos++];
      const a = x >= ch ? out[y * stride + x - ch] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= ch && y > 0 ? out[(y - 1) * stride + x - ch] : 0;
      let r;
      if (f === 0) r = v;
      else if (f === 1) r = v + a;
      else if (f === 2) r = v + b;
      else if (f === 3) r = v + ((a + b) >> 1);
      else {
        const p = a + b - c;
        const pa = Math.abs(p - a),
          pb = Math.abs(p - b),
          pc = Math.abs(p - c);
        r = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
      }
      out[y * stride + x] = r & 255;
    }
  }
  // to RGBA
  const rgba = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    let r, g, b, a = 255;
    if (colorType === 0) { r = g = b = out[i]; }
    else if (colorType === 2) { r = out[i*3]; g = out[i*3+1]; b = out[i*3+2]; }
    else if (colorType === 3) {
      const idx = out[i];
      r = plte[idx*3]; g = plte[idx*3+1]; b = plte[idx*3+2];
      if (trns) a = trns[idx] ?? 255;
    }
    else if (colorType === 4) { r = g = b = out[i*2]; a = out[i*2+1]; }
    else { r = out[i*4]; g = out[i*4+1]; b = out[i*4+2]; a = out[i*4+3]; }
    rgba[i*4] = r; rgba[i*4+1] = g; rgba[i*4+2] = b; rgba[i*4+3] = a;
  }
  return { w, h, rgba };
}

function jpegSize(buf) {
  let off = 2;
  while (off < buf.length) {
    if (buf[off] !== 0xff) { off++; continue; }
    const m = buf[off + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
      return { w: buf.readUInt16BE(off + 7), h: buf.readUInt16BE(off + 5) };
    off += 2 + buf.readUInt16BE(off + 2);
  }
  return null;
}

function webpSize(buf) {
  const four = buf.toString("ascii", 12, 16);
  if (four === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  if (four === "VP8 ") {
    return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  }
  if (four === "VP8L") {
    const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
    const w = 1 + (((b1 & 0x3f) << 8) | b0);
    const h = 1 + (((b3 & 0xf) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
    return { w, h };
  }
  return null;
}

function classify(r, g, b, a) {
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) * (a / 255) + 255 * (1 - a / 255);
  if (a > 200) {
    if (r > 150 && g < 120 && b < 120) return "R"; // red
    if (b > 130 && r < 130 && g < 160) return "B"; // blue
    if (g > 120 && r < 130 && b < 130) return "G"; // green
    if (r > 160 && g > 110 && b < 90) return "O"; // orange/yellow
  }
  if (lum > 235) return " ";
  if (lum > 190) return ".";
  if (lum > 140) return ":";
  if (lum > 90) return "+";
  if (lum > 45) return "#";
  return "@";
}

for (const file of process.argv.slice(2)) {
  const buf = readFileSync(file);
  const sig = buf.subarray(0, 12);
  console.log("\n==== " + file);
  try {
    if (sig[0] === 0x89 && sig[1] === 0x50) {
      const { w, h, rgba } = decodePNG(buf);
      console.log(`PNG ${w}x${h}`);
      const cols = 100;
      const rows = Math.max(10, Math.min(34, Math.round((h / w) * cols * 0.5)));
      for (let ry = 0; ry < rows; ry++) {
        let line = "";
        for (let rx = 0; rx < cols; rx++) {
          const x0 = Math.floor((rx / cols) * w), x1 = Math.max(x0 + 1, Math.floor(((rx + 1) / cols) * w));
          const y0 = Math.floor((ry / rows) * h), y1 = Math.max(y0 + 1, Math.floor(((ry + 1) / rows) * h));
          let r = 0, g = 0, b = 0, a = 0, n = 0;
          for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
            const i = (y * w + x) * 4;
            r += rgba[i]; g += rgba[i+1]; b += rgba[i+2]; a += rgba[i+3]; n++;
          }
          line += classify(r / n, g / n, b / n, a / n);
        }
        console.log(line);
      }
    } else if (sig[0] === 0xff && sig[1] === 0xd8) {
      const s = jpegSize(buf);
      console.log("JPEG", s ? `${s.w}x${s.h}` : "?");
    } else if (sig.toString("ascii", 0, 4) === "RIFF") {
      const s = webpSize(buf);
      console.log("WebP", s ? `${s.w}x${s.h}` : "?");
    } else {
      console.log("unknown format");
    }
  } catch (e) {
    console.log("ERR", e.message);
  }
}
