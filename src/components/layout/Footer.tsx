import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Shoal } from '../ui/shoal';
import { Link, ROUTES, useRouter } from '../../lib/router';
import { ORGANISATION } from '../../data/siteContent';

/**
 * Words the Shoal fish-swarm cycles through — split across two lines so the
 * short heavy letterforms fill the canvas nicely.
 * Click anywhere on the canvas to advance to the next word.
 */
const SHOAL_WORDS = [
  "TEN\nWORLD",
  "DIGITAL\nACCESS",
  "2035\nAMBITION",
  "AFRICA\nFIRST",
];

export function Footer() {
  const { openActionModal } = useRouter();

  return (
    <footer className="relative bg-[#102B49] text-white border-t border-white/10">
      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8 pt-16 pb-0 lg:pt-20">

        {/* Top grid: brand + links */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 pb-14 border-b border-white/10">

          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="24" height="24" rx="7" fill="#183B63" stroke="#A9D4F5" strokeOpacity="0.4" />
                <circle cx="14" cy="14" r="6.5" stroke="#A9D4F5" strokeWidth="1.5" />
                <path d="M8.5 14H19.5M14 7.5V20.5" stroke="#C9A34A" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em]">
                {ORGANISATION.name}
              </span>
            </Link>
            <p className="mt-4 text-base font-medium text-[#A9D4F5]">
              {ORGANISATION.positioning}
            </p>
            <p className="mt-3 text-sm leading-[1.7] text-white/75 max-w-md">
              {ORGANISATION.originSummary}
            </p>
            <div className="mt-6 inline-flex flex-wrap items-center gap-3 border-t border-[#C9A34A]/40 pt-3">
              <span className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.14em] uppercase text-[#C9A34A] tabular-nums">
                2035 Ambition
              </span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span className="text-xs text-[#A9D4F5]">
                1,000,000 people across Africa (target horizon)
              </span>
            </div>
          </div>

          {/* Platform links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Platform
            </h3>
            <ul className="mt-5 space-y-3">
              {ROUTES.slice(0, 4).map((route) => (
                <li key={route.path}>
                  <Link to={route.path} className="text-sm text-[#A9D4F5]/85 hover:text-white transition-colors">
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Action pathways */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Take Action
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <button type="button" onClick={() => openActionModal({ audience: 'schools', intent: 'School Technology Application' })}
                  className="text-sm text-[#A9D4F5]/85 hover:text-white transition-colors cursor-pointer text-left">
                  Apply for School Technology
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openActionModal({ audience: 'schools', intent: 'Digital Skills Training Request' })}
                  className="text-sm text-[#A9D4F5]/85 hover:text-white transition-colors cursor-pointer text-left">
                  Request Digital Training
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openActionModal({ audience: 'funders', intent: 'Institutional Funding & Sponsorship' })}
                  className="text-sm text-[#A9D4F5]/85 hover:text-white transition-colors cursor-pointer text-left">
                  Fund Technology Access
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openActionModal({ audience: 'individuals', intent: 'Equipment Donation & Project Support' })}
                  className="text-sm text-[#A9D4F5]/85 hover:text-white transition-colors cursor-pointer text-left">
                  Donate Technology / Sponsor
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Connect
            </h3>
            <p className="mt-5 text-sm leading-[1.7] text-[#A9D4F5]/80">
              Zimbabwe-founded social enterprise expanding digital access across Africa.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link to="/get-involved" className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#C9A34A] transition-colors">
                <span>Get Involved</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9A34A]" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A9D4F5] hover:text-white transition-colors">
                <span>Contact Desk</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9A34A]" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Shoal — full-bleed across the entire footer, texture edge to edge */}
      <div className="relative w-full overflow-hidden mt-10" style={{ height: 'clamp(260px, 38vw, 520px)' }}>
        <Shoal
          words={SHOAL_WORDS}
          interval={4}
          density={1.6}
          fear={1}
          ink="#102B49"
          paper="#102B49"
          weight={900}
          className="cursor-pointer font-[family-name:var(--font-display)]"
        />
      </div>

      {/* Bottom bar — back inside a constrained container */}
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 pb-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-white/55 border-t border-white/10 pt-6">
          <p>&copy; {new Date().getFullYear()} {ORGANISATION.name}. All rights reserved.</p>
          <p className="tracking-wide text-[#A9D4F5]/80">{ORGANISATION.positioning}</p>
        </div>
      </div>
    </footer>
  );
}
