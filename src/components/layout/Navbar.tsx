import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, ROUTES, useRouter } from '../../lib/router';
import { IOSButton } from '../ui/Primitives';

export function Navbar() {
  const { currentPath, openActionModal } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <div className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <header
          className={`pointer-events-auto mx-auto max-w-[1340px] rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-nav shadow-[0_14px_40px_-10px_rgba(24,59,99,0.14)]'
              : 'glass-nav'
          }`}
        >
          <div className="flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 h-[60px] sm:h-[66px]">
            {/* Zone 1: Clean Single-Line Brand Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-2.5 text-[#183B63] whitespace-nowrap shrink-0 group"
              aria-label="Ten World Initiative Home"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              >
                <rect x="2" y="2" width="24" height="24" rx="7" fill="#183B63" />
                <circle cx="14" cy="14" r="6.5" stroke="#A9D4F5" strokeWidth="1.5" />
                <path
                  d="M8.5 14H19.5M14 7.5V20.5"
                  stroke="#C9A34A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-[family-name:var(--font-display)] text-[15px] sm:text-[16px] font-semibold tracking-[-0.02em] text-[#183B63]">
                Ten World Initiative
              </span>
            </Link>

            {/* Zone 2: Concise 6-Item Single-Line Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-5 xl:gap-7"
            >
              {ROUTES.map((route) => {
                const isActive = currentPath === route.path;
                return (
                  <Link
                    key={route.path}
                    to={route.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive ? 'text-[#183B63]' : 'text-[#64748B] hover:text-[#183B63]'
                    }`}
                  >
                    {route.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-line"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#C9A34A]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Primary CTA "Get Started" + Mobile Menu Trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="hidden sm:block">
                <IOSButton onClick={() => openActionModal()} variant="navy" size="sm">
                  <span>Get Started</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A34A]" />
                </IOSButton>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#183B63] border border-[#183B63]/10 transition-colors hover:bg-[#EAF4FC] active:scale-95 cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Frosted iOS Mobile Menu Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#102B49]/25 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-3 top-[82px] z-50 rounded-3xl glass-panel p-5 lg:hidden"
            >
              <nav aria-label="Mobile Primary Navigation" className="flex flex-col divide-y divide-[#183B63]/8">
                {ROUTES.map((route) => {
                  const isActive = currentPath === route.path;
                  return (
                    <Link
                      key={route.path}
                      to={route.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between py-3.5 px-2 text-[15px] font-medium transition-colors ${
                        isActive ? 'text-[#183B63]' : 'text-[#64748B] hover:text-[#183B63]'
                      }`}
                    >
                      <span>{route.label}</span>
                      {isActive && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9A34A]">
                          Current
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-5 pt-4 border-t border-[#183B63]/10">
                <IOSButton
                  onClick={() => {
                    setMobileOpen(false);
                    openActionModal();
                  }}
                  variant="navy"
                  className="w-full justify-center"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A34A]" />
                </IOSButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
