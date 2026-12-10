import fs from 'fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#102B49"/>
      <stop offset="100%" stop-color="#183B63"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C9A34A"/>
      <stop offset="100%" stop-color="#E8C870"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>

  <!-- Subtle grid -->
  <g opacity="0.055" stroke="#A9D4F5" stroke-width="1" fill="none">
    <line x1="0" y1="105" x2="1200" y2="105"/>
    <line x1="0" y1="210" x2="1200" y2="210"/>
    <line x1="0" y1="315" x2="1200" y2="315"/>
    <line x1="0" y1="420" x2="1200" y2="420"/>
    <line x1="0" y1="525" x2="1200" y2="525"/>
    <line x1="200" y1="0" x2="200" y2="630"/>
    <line x1="400" y1="0" x2="400" y2="630"/>
    <line x1="600" y1="0" x2="600" y2="630"/>
    <line x1="800" y1="0" x2="800" y2="630"/>
    <line x1="1000" y1="0" x2="1000" y2="630"/>
  </g>

  <!-- TWI logo mark -->
  <rect x="72" y="68" width="52" height="52" rx="12" fill="#183B63" stroke="#A9D4F5" stroke-opacity="0.4" stroke-width="1.5"/>
  <circle cx="98" cy="94" r="12" stroke="#A9D4F5" stroke-width="1.5" fill="none"/>
  <line x1="86" y1="94" x2="110" y2="94" stroke="#C9A34A" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="98" y1="81" x2="98" y2="107" stroke="#C9A34A" stroke-width="1.5" stroke-linecap="round"/>

  <!-- Brand name -->
  <text x="140" y="106" font-family="Arial,Helvetica,sans-serif" font-size="21" font-weight="700" letter-spacing="2.5" fill="#F5F8FC" opacity="0.88">TEN WORLD INITIATIVE</text>

  <!-- Gold accent bar -->
  <rect x="72" y="148" width="128" height="4" rx="2" fill="url(#accent)"/>

  <!-- Headline line 1 -->
  <text x="72" y="284" font-family="Arial,Helvetica,sans-serif" font-size="88" font-weight="900" fill="#FFFFFF" letter-spacing="-3">One Million</text>

  <!-- Headline line 2 -->
  <text x="72" y="380" font-family="Arial,Helvetica,sans-serif" font-size="88" font-weight="900" fill="#FFFFFF" letter-spacing="-3">People.</text>

  <!-- Tagline -->
  <text x="72" y="456" font-family="Arial,Helvetica,sans-serif" font-size="38" font-weight="400" fill="#A9D4F5" letter-spacing="0.3">One Connected Africa.</text>

  <!-- Divider -->
  <rect x="72" y="510" width="1056" height="1" fill="#A9D4F5" opacity="0.18"/>

  <!-- Footer -->
  <text x="72" y="554" font-family="Arial,Helvetica,sans-serif" font-size="19" font-weight="400" fill="#A9D4F5" opacity="0.65">Zimbabwe-founded · Technology Within Everyone&#x2019;s Reach · 1,000,000 people by 2035</text>

  <!-- Decorative right circles -->
  <circle cx="1060" cy="315" r="190" fill="none" stroke="#A9D4F5" stroke-width="1" opacity="0.07"/>
  <circle cx="1060" cy="315" r="126" fill="none" stroke="#C9A34A" stroke-width="1" opacity="0.11"/>
  <circle cx="1060" cy="315" r="62" fill="#C9A34A" opacity="0.055"/>

  <!-- Year badge -->
  <rect x="966" y="262" width="188" height="106" rx="18" fill="#C9A34A" opacity="0.12"/>
  <text x="1060" y="306" font-family="Arial,Helvetica,sans-serif" font-size="48" font-weight="900" fill="#C9A34A" text-anchor="middle" opacity="0.9">2035</text>
  <text x="1060" y="338" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="600" fill="#A9D4F5" text-anchor="middle" letter-spacing="2" opacity="0.7">AMBITION</text>
</svg>`;

fs.writeFileSync('public/og-image.svg', svg);
console.log('og-image.svg written');
