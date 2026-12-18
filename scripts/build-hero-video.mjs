// Gercek Kling videosundan kaydirmaya uygun (12 karede bir anahtar kare) hero videolari uretir.
// Kullanim: node scripts/build-hero-video.mjs [--src taslak/kling-klipler/ana-video.mp4]
import { spawnSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";

const arg = (name, def) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : def;
};
const src = arg("--src", "taslak/kling-klipler/ana-video.mp4");
const outDir = arg("--out", "public/hero");
const crf = arg("--crf", "24");
const crfMobile = arg("--crf-mobile", "26");
// Anahtar kare araligi: her kare anahtar (-g 1) dosyayi 5 kat sisirir, 12 kare (0,5 sn) kaydirmada fark edilmez.
const gop = arg("--gop", "12"); // telefon dikey videosu icin --gop 4 (kaydirmada daha hizli arama)
// Dikey (9:16) telefon videosu: verilirse hero-mobile.mp4 bundan 720x1280 uretilir.
const srcMobile = arg("--src-mobile", "");
const onlyMobile = process.argv.includes("--only-mobile");

mkdirSync(outDir, { recursive: true });

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) {
    console.error("ffmpeg basarisiz:", args.join(" "));
    process.exit(1);
  }
}

function encode(width, height, quality, outFile, input = src) {
  ffmpeg([
    "-i", input,
    "-vf", `scale=${width}:${height}:flags=lanczos,setsar=1`,
    "-c:v", "libx264",
    "-preset", "slow",
    "-crf", String(quality),
    "-g", gop,
    "-keyint_min", gop,
    "-bf", "0",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-an",
    outFile,
  ]);
}

if (!onlyMobile) encode(1920, 1080, crf, path.join(outDir, "hero.mp4"));
if (srcMobile) {
  encode(720, 1280, crfMobile, path.join(outDir, "hero-mobile.mp4"), srcMobile);
  ffmpeg(["-i", srcMobile, "-vf", "select=eq(n\\,0),scale=720:1280", "-frames:v", "1", "-q:v", "2", path.join(outDir, "poster-mobile.jpg")]);
  ffmpeg(["-sseof", "-0.05", "-i", srcMobile, "-vf", "scale=720:1280", "-frames:v", "1", "-update", "1", "-q:v", "2", path.join(outDir, "final-mobile.jpg")]);
} else {
  encode(854, 480, crfMobile, path.join(outDir, "hero-mobile.mp4"));
}

if (!onlyMobile) ffmpeg(["-i", src, "-vf", "select=eq(n\\,0),scale=1920:1080", "-frames:v", "1", "-q:v", "2", path.join(outDir, "poster.jpg")]);
if (!onlyMobile) ffmpeg(["-sseof", "-0.05", "-i", src, "-vf", "scale=1920:1080", "-frames:v", "1", "-update", "1", "-q:v", "2", path.join(outDir, "final.jpg")]);

for (const f of ["hero.mp4", "hero-mobile.mp4", "poster.jpg", "final.jpg"]) {
  const mb = (statSync(path.join(outDir, f)).size / 1048576).toFixed(1);
  console.log(`${f}: ${mb} MB`);
}
