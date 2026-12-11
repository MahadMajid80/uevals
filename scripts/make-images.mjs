// Generates the favicon, touch icon, placeholder logo PNG and the Open Graph image from the brand mark.
import sharp from "sharp";
import { writeFile, readFile } from "node:fs/promises";

const PIECE = "M0 0h3.4a2.1 2.1 0 1 1 4.2 0H11v3.4a2.1 2.1 0 1 1 0 4.2V11H0z";
const mark = (x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M5 23.5 24 8l19 15.5" fill="none" stroke="#231e1e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 20.5V42h28V20.5" fill="none" stroke="#231e1e" stroke-width="2" stroke-linejoin="round"/>
<g fill="#c9c6c0" stroke="#ffffff" stroke-width="1.1" stroke-linejoin="round"><path d="${PIECE}" transform="translate(13 22)"/><path d="${PIECE}" transform="translate(24.5 22)"/><path d="${PIECE}" transform="translate(13 31)"/></g>
<path d="${PIECE}" transform="translate(26.5 29.5) rotate(-9)" fill="#c2271b" stroke="#ffffff" stroke-width="1.1" stroke-linejoin="round"/></g>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#ffffff"/>${mark(0, -1)}</svg>`;
await writeFile("public/icon.svg", icon);
await sharp(Buffer.from(icon)).resize(180, 180).png().toFile("public/apple-icon.png");
await sharp(Buffer.from(icon)).resize(512, 512).png().toFile("public/images/uev-logo.png");

const serif = (await readFile("src/fonts/newsreader-latin-500-normal.woff2")).length; // fonts are not embeddable in sharp's SVG; use Georgia fallback
void serif;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#ffffff"/>
<rect x="0" y="0" width="1200" height="10" fill="#c2271b"/>
${mark(80, 84, 2.6)}
<text x="80" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="64" fill="#231e1e">Unit Entitlement Valuations</text>
<text x="80" y="370" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="34" fill="#a01f15">The last piece in the strata registration puzzle</text>
<text x="80" y="470" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#4a4444">Valuer's Certificates and Schedules of Unit Entitlement</text>
<text x="80" y="512" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#4a4444">for NSW strata and community plans. Qualified Valuers since 1984.</text>
<g transform="translate(830 120)">
 <rect x="0" y="0" width="290" height="300" fill="#f4f4f2" stroke="#c9c6c0"/>
 ${[0,1,2,3,4,5].map(i=>`<rect x="24" y="${40+i*32}" width="${[150,170,170,190,200,120][i]}" height="8" rx="4" fill="#1e2a5a" opacity="0.55"/>`).join("")}
 <rect x="20" y="236" width="250" height="44" fill="#fbefed" stroke="#c2271b" stroke-opacity="0.4"/>
 <path d="${PIECE}" transform="translate(34 246) scale(2)" fill="#c2271b"/>
</g>
<text x="80" y="580" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="bold" fill="#1e2a5a">uevals.com.au</text><text x="300" y="580" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="bold" fill="#c2271b">0418 259 750</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("public/images/og-uevals.png");
console.log("images done");
