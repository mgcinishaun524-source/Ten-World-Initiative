import React from 'react';
import { LiquidGlassWordmarkFooter } from '../ui/liquid-glass-wordmark-footer';
import { useRouter } from '../../lib/router';
import { ORGANISATION } from '../../data/siteContent';

/** Ten World Initiative brand icon – matches the Navbar's SVG mark */
const BrandIcon = (
  <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="24" height="24" rx="7" fill="#183B63" stroke="#A9D4F5" strokeOpacity="0.4" />
    <circle cx="14" cy="14" r="6.5" stroke="#A9D4F5" strokeWidth="1.5" />
    <path d="M8.5 14H19.5M14 7.5V20.5" stroke="#C9A34A" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const LINK_GROUPS = [
  {
    title: 'Platform',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Our Solutions', href: '/solutions' },
      { label: 'Our Impact', href: '/impact' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Get Involved', href: '/get-involved' },
      { label: 'Contact', href: '/contact' },
      { label: 'Fund Technology Access', href: '/get-involved' },
      { label: 'Apply for School Tech', href: '/get-involved' },
    ],
  },
  {
    title: '2035 Mission',
    links: [
      { label: '1,000,000 People by 2035', href: '/impact' },
      { label: 'Reporting Ledger', href: '/impact' },
      { label: 'Zimbabwe Foundation', href: '/about' },
      { label: 'Partnership Tracks', href: '/get-involved' },
    ],
  },
];

export function Footer() {
  return (
    <div className="bg-[#102B49] px-4 py-4 sm:px-8 sm:py-5">
      <LiquidGlassWordmarkFooter
        wordmark="Ten World"
        brand={ORGANISATION.name}
        brandIcon={BrandIcon}
        brandHref="/"
        title={ORGANISATION.positioning}
        description={ORGANISATION.originSummary}
        groups={LINK_GROUPS}
        copyright={`© ${new Date().getFullYear()} ${ORGANISATION.name}. All rights reserved.`}
        depth={0.3}
        motionIntensity={1}
        rippleStrength={1}
        cursorSize={32}
        showCursor={true}
        motion={true}
        theme="dark"
        glass={{
          blur: 18,
          opacity: 0.18,
          saturation: 1.2,
          tint: "#102B49",
          edge: 0.72,
          distortion: 28,
        }}
        accent="#C9A34A"
        className="text-white"
        style={{ color: 'white' }}
      />
    </div>
  );
}
