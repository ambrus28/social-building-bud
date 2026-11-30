// Statikus megosztási kép (public/og.png) generálása. Futtatás: node scripts/make-og-image.mjs
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#dfe9f2"/>
  <rect x="80" y="72" width="64" height="64" rx="16" fill="#14283a"/>
  <circle cx="112" cy="104" r="15" fill="#d6402a"/>
  <circle cx="106.5" cy="98.5" r="4.7" fill="#ffffff" opacity="0.85"/>
  <text x="166" y="115" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#2b6ca3">sociallybudapest.hu</text>
  <text x="80" y="390" font-family="Helvetica, Arial, sans-serif" font-size="96" font-weight="800" letter-spacing="-2" fill="#14283a">Budapesti Közösségek</text>
  <text x="80" y="452" font-family="Helvetica, Arial, sans-serif" font-size="38" fill="#14283a" fill-opacity="0.75">Kézzel gondozott lista budapesti közösségi klubokról</text>
  <text x="80" y="560" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#14283a" fill-opacity="0.6">Futás, nyelvcsere, könyvklub, túra, társasjáték  |  Budapest Communities</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("public/og.png kész");
