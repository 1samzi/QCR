// Turns assets/crest-source.png (crest on a flat grey background) into web-ready crests:
//   public/crest.png        transparent, original colours (for light backgrounds)
//   public/crest-light.png  transparent, inverted monochrome (for the black header, footer and hero)
//   public/crest-badge*.png badge only, without the decorations, for small sizes (header, favicon)
//   src/app/icon.png, src/app/apple-icon.png, public/og.png
// Run: node scripts/process-crest.mjs
import sharp from "sharp";

const SRC = "assets/crest-source.png";
const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const N = W * H;

const lum = new Float32Array(N);
for (let i = 0; i < N; i++) lum[i] = 0.299 * data[i * 3] + 0.587 * data[i * 3 + 1] + 0.114 * data[i * 3 + 2];

// Flood-fill the background from the image border. Stops at solid ink, so the grey
// band inside the badge (same colour as the background) is kept.
const exterior = new Uint8Array(N);
const stack = [];
const push = (i) => {
  if (!exterior[i] && lum[i] > 70) {
    exterior[i] = 1;
    stack.push(i);
  }
};
for (let x = 0; x < W; x++) {
  push(x);
  push((H - 1) * W + x);
}
for (let y = 0; y < H; y++) {
  push(y * W);
  push(y * W + W - 1);
}
while (stack.length) {
  const i = stack.pop();
  const x = i % W;
  if (x > 0) push(i - 1);
  if (x < W - 1) push(i + 1);
  if (i >= W) push(i - W);
  if (i < N - W) push(i + W);
}

// Background level: median of the exterior (robust to stray white edges in the source).
const hist = new Uint32Array(256);
let count = 0;
for (let i = 0; i < N; i++) if (exterior[i]) {
    hist[Math.round(lum[i])]++;
    count++;
  }
let BG = 0;
for (let acc = 0; BG < 255 && acc + hist[BG] < count / 2; BG++) acc += hist[BG];

// Exterior pixels are black ink over grey: recover alpha from how dark they are.
const INK = 12;
const rawAlpha = (i) => {
  if (!exterior[i]) return 1;
  const a = (BG - 10 - lum[i]) / (BG - 10 - INK);
  return a < 0.1 ? 0 : Math.min(1, a);
};

// Drop tiny specks of scan dust (connected blobs under MIN_BLOB pixels).
const MIN_BLOB = 40;
const speck = new Uint8Array(N);
const seen = new Uint8Array(N);
const blobs = [];
for (let start = 0; start < N; start++) {
  if (seen[start] || rawAlpha(start) === 0) continue;
  const blob = [start];
  seen[start] = 1;
  for (let k = 0; k < blob.length; k++) {
    const i = blob[k];
    const x = i % W;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
      if (j >= 0 && j < N && !seen[j] && rawAlpha(j) > 0) {
        seen[j] = 1;
        blob.push(j);
      }
    }
  }
  if (blob.length < MIN_BLOB) for (const i of blob) speck[i] = 1;
  if (blob.length >= MIN_BLOB) {
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (const i of blob) {
      const x = i % W, y = (i / W) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    blobs.push({ pixels: blob, size: blob.length, x0, y0, x1, y1 });
  }
}
// Badge = the big pieces (ring, ribbon, globe). Dots, flourish and wheat are all far smaller.
const BADGE_MIN = 4000;
const badge = new Uint8Array(N);
for (const b of blobs) if (b.size >= BADGE_MIN) for (const i of b.pixels) badge[i] = 1;
if (process.env.DEBUG_BLOBS) console.log(blobs.map((b) => ({ ...b, pixels: undefined })).sort((a, b) => b.size - a.size).slice(0, 25));
const alphaOf = (i) => (speck[i] ? 0 : rawAlpha(i));

function render(mode, mask) {
  const out = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) {
    const a = mask && !mask[i] ? 0 : alphaOf(i);
    let r, g, b;
    if (exterior[i]) {
      r = g = b = mode === "light" ? 255 : 0;
    } else if (mode === "light") {
      r = 255 - data[i * 3];
      g = 255 - data[i * 3 + 1];
      b = 255 - data[i * 3 + 2];
    } else {
      r = data[i * 3];
      g = data[i * 3 + 1];
      b = data[i * 3 + 2];
    }
    out[i * 4] = r;
    out[i * 4 + 1] = g;
    out[i * 4 + 2] = b;
    out[i * 4 + 3] = Math.round(a * 255);
  }
  return out;
}

// Crop box around every pixel that passes `keep`, padded; square if asked.
function bbox(keep, square) {
  let minX = W, minY = H, maxX = 0, maxY = 0;
  for (let i = 0; i < N; i++) {
    if (!keep(i)) continue;
    const x = i % W, y = (i / W) | 0;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const pad = 8;
  let w = maxX - minX + pad * 2, h = maxY - minY + pad * 2;
  if (square) w = h = Math.max(w, h);
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  const left = Math.max(0, Math.round(cx - w / 2)), top = Math.max(0, Math.round(cy - h / 2));
  return { left, top, width: Math.min(W - left, Math.round(w)), height: Math.min(H - top, Math.round(h)) };
}
const crop = bbox((i) => alphaOf(i) > 0.3, true);
const badgeCrop = bbox((i) => badge[i] === 1, true);

async function crest(mode, size) {
  return sharp(render(mode), { raw: { width: W, height: H, channels: 4 } })
    .extract(crop)
    .resize(size, size, { kernel: "lanczos3" })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Badge only (no surrounding dots, flourish or wheat): reads better at small sizes. */
async function badgeOnly(mode, size) {
  return sharp(render(mode, badge), { raw: { width: W, height: H, channels: 4 } })
    .extract(badgeCrop)
    .resize(size, size, { kernel: "lanczos3" })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

await sharp(await crest("dark", 768)).toFile("public/crest.png");
await sharp(await crest("light", 768)).toFile("public/crest-light.png");
await sharp(await badgeOnly("dark", 256)).toFile("public/crest-badge.png");
await sharp(await badgeOnly("light", 256)).toFile("public/crest-badge-light.png");

// Favicon / app icon: light crest on a black square reads well in both tab themes.
const iconCrest = await badgeOnly("light", 480);
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#111111" } })
  .composite([{ input: iconCrest, gravity: "center" }])
  .png()
  .toFile("src/app/icon.png");
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#111111" } })
  .composite([{ input: await badgeOnly("light", 168), gravity: "center" }])
  .png()
  .toFile("src/app/apple-icon.png");

// Open Graph image.
const ogText = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <text x="600" y="290" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="92" fill="#fff" letter-spacing="2">QUEEN CITY</text>
  <text x="600" y="390" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="92" fill="#fff" letter-spacing="2">ROUNDNET</text>
  <rect x="604" y="420" width="120" height="6" fill="#CFCFCD"/>
  <text x="604" y="475" font-family="Arial, sans-serif" font-size="32" fill="#CFCFCD">Regina's roundnet community.</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 4, background: "#111111" } })
  .composite([
    { input: await crest("light", 500), left: 60, top: 65 },
    { input: ogText, left: 0, top: 0 },
  ])
  .png()
  .toFile("public/og.png");

console.log("crest written", { BG, crop, badgeCrop });
