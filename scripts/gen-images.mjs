import fs from 'fs';
import sharp from 'sharp';

const svgOg = fs.readFileSync('public/og-image.svg');

// Convert OG image SVG → PNG 1200x630
await sharp(svgOg)
  .resize(1200, 630)
  .png()
  .toFile('public/og-image.png');
console.log('public/og-image.png written (1200x630)');

// Apple touch icon SVG (180x180) — TWI mark on navy
const svgTouch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="40" fill="#183B63"/>
  <rect x="20" y="20" width="140" height="140" rx="30" fill="#102B49" stroke="#A9D4F5" stroke-opacity="0.3" stroke-width="2"/>
  <circle cx="90" cy="90" r="38" stroke="#A9D4F5" stroke-width="4" fill="none"/>
  <line x1="52" y1="90" x2="128" y2="90" stroke="#C9A34A" stroke-width="5" stroke-linecap="round"/>
  <line x1="90" y1="52" x2="90" y2="128" stroke="#C9A34A" stroke-width="5" stroke-linecap="round"/>
</svg>`;

await sharp(Buffer.from(svgTouch))
  .resize(180, 180)
  .png()
  .toFile('public/apple-touch-icon.png');
console.log('public/apple-touch-icon.png written (180x180)');

// Favicon SVG (stays as SVG — browsers support it natively)
const svgFavicon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#183B63"/>
  <circle cx="16" cy="16" r="7" stroke="#A9D4F5" stroke-width="1.5" fill="none"/>
  <line x1="9" y1="16" x2="23" y2="16" stroke="#C9A34A" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="16" y1="9" x2="16" y2="23" stroke="#C9A34A" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

fs.writeFileSync('public/favicon.svg', svgFavicon);
console.log('public/favicon.svg written');

console.log('\nAll images generated successfully.');
