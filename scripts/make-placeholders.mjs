// Generates placeholder images in /public. Run: node scripts/make-placeholders.mjs
// TODO: replace public/products/* with real artwork/photos.
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("public/products", { recursive: true });

const crest = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <path d="M256 24 L456 80 V250 C456 370 370 450 256 492 C142 450 56 370 56 250 V80 Z" fill="#111" stroke="#CFCFCD" stroke-width="14"/>
  <circle cx="256" cy="230" r="92" fill="none" stroke="#fff" stroke-width="14"/>
  <circle cx="256" cy="230" r="28" fill="#CFCFCD"/>
  <path d="M190 120 L212 160 L256 128 L300 160 L322 120 L312 180 H200 Z" fill="#fff"/>
  <text x="256" y="378" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="54" fill="#fff">QCR</text>
  <text x="256" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="22" fill="#CFCFCD" letter-spacing="4">PLACEHOLDER</text>
</svg>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111"/>
  <g transform="translate(90 115) scale(0.78)">${crest.replace(/<\/?svg[^>]*>/g, "")}</g>
  <text x="560" y="290" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="76" fill="#fff">QUEEN CITY</text>
  <text x="560" y="380" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="76" fill="#fff">ROUNDNET</text>
  <text x="562" y="440" font-family="Arial, sans-serif" font-size="30" fill="#CFCFCD">Regina's roundnet community.</text>
</svg>`;

function shirt({ body, ink, label, back = false }) {
  const line = `stroke="#8E8E8C" stroke-width="3" stroke-linejoin="round"`;
  const neck = back
    ? `<path d="M246 71 Q300 48 354 71 L360 92 Q300 114 240 92 Z" fill="${body}" ${line}/>`
    : `<path d="M246 71 Q300 48 354 71 L300 128 Z" fill="${body}" ${line}/>
       <path d="M288 118 H312 V212 H288 Z" fill="${body}" ${line}/>
       <path d="M246 71 L232 104 L272 142 L300 118 Z M354 71 L368 104 L328 142 L300 118 Z" fill="${body}" ${line}/>
       <g fill="${ink}"><circle cx="300" cy="150" r="4"/><circle cx="300" cy="174" r="4"/><circle cx="300" cy="198" r="4"/></g>`;
  const art = back
    ? `<text x="300" y="225" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="34" fill="${ink}" opacity=".35">NAME</text>
       <text x="300" y="350" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="120" fill="${ink}" opacity=".35">00</text>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 600 600">
  <rect width="600" height="600" fill="#F3F3F2"/>
  <path d="M250 70 L180 88 L90 160 L135 235 L185 205 L185 520 L415 520 L415 205 L465 235 L510 160 L420 88 L350 70 Q300 100 250 70 Z" fill="${body}" stroke="#8E8E8C" stroke-width="3"/>
  ${neck}${art}
  <text x="300" y="570" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="16" fill="#8E8E8C" letter-spacing="3">TODO: PRODUCT PHOTO · ${label}</text>
</svg>`;
}

const variants = [
  ["vintage-polo-black", "#111111", "#FFFFFF"],
  ["vintage-polo-white", "#FFFFFF", "#111111"],
  ["vintage-polo-grey", "#CFCFCD", "#111111"],
];

// The real crest and OG image now come from scripts/process-crest.mjs.
void crest;
void og;
const jobs = [];
for (const [slug, body, ink] of variants) {
  jobs.push(sharp(Buffer.from(shirt({ body, ink, label: "FRONT" }))).jpeg({ quality: 82 }).toFile(`public/products/${slug}-front.jpg`));
  jobs.push(sharp(Buffer.from(shirt({ body, ink, label: "BACK", back: true }))).jpeg({ quality: 82 }).toFile(`public/products/${slug}-back.jpg`));
}
await Promise.all(jobs);
writeFileSync("public/products/README.txt", "TODO: replace these placeholder images with real product photos (square, 1000x1000+).\n");
console.log("placeholders written");
