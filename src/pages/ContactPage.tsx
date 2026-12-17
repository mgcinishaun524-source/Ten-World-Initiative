import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { ORGANISATION, SITE_IMAGES } from '../data/siteContent';
import { IOSButton } from '../components/ui/Primitives';
import { Link, useRouter } from '../lib/router';

const ENQUIRY_TYPES = [
  'School Technology Application',
  'Digital Skills Training Request',
  'Institutional Funding & Sponsorship',
  'Equipment Donation & Project Support',
  'General Enquiry',
];

const CONTACT_CARDS = [
  {
    id: 'hub',
    icon: MapPin,
    title: 'Visit Our Hub',
    line1: 'Zimbabwe · Starting Operations Hub',
    line2: 'Official physical address published upon verification',
    enquiryType: 'General Enquiry',
  },
  {
    id: 'email',
    icon: Mail,
    title: 'Send Email Desk',
    line1: 'Schools: Technology & Training Applications',
    line2: 'Partners: Institutional Funding & Sponsorships',
    enquiryType: 'Institutional Funding & Sponsorship',
  },
  {
    id: 'support',
    icon: MessageSquare,
    title: 'Direct Support Desk',
    line1: 'Customised school kits & ongoing technical care',
    line2: 'Direct channels published once formally confirmed',
    enquiryType: 'School Technology Application',
  },
] as const;

export function ContactPage() {
  const { routeState, openActionModal } = useRouter();
  const [selectedCardId, setSelectedCardId] = useState<string>('email');
  const [mapFocus, setMapFocus] = useState<'zimbabwe' | 'munyoro' | 'africa'>('zimbabwe');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organisation: '',
    enquiryType: routeState?.enquiryType || ENQUIRY_TYPES[0],
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (routeState?.enquiryType) {
      setFormData((prev) => ({ ...prev, enquiryType: routeState.enquiryType }));
    }
  }, [routeState]);

  const handleCardSelect = (cardId: string, enquiryType: string) => {
    setSelectedCardId(cardId);
    setFormData((prev) => ({ ...prev, enquiryType }));
    document.getElementById('drop-message-form')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMsg('Please provide your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (formData.message.trim().length < 12) {
      setStatus('error');
      setErrorMsg('Please include a brief note explaining how we can assist you.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. HERO BANNER WITH CHEVRON V-NOTCH RIBBON */}
      <section className="relative -mt-[74px] sm:-mt-[84px] min-h-[330px] sm:min-h-[390px] flex items-center justify-center overflow-hidden bg-[#102B49] pt-24 pb-20 sm:pt-28 sm:pb-24">
        <img
          src={SITE_IMAGES.institutionalPartners.src}
          alt={SITE_IMAGES.institutionalPartners.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Deep Navy Contrast Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#102B49]/85 via-[#102B49]/75 to-[#102B49]/88"
        />

        {/* Centered Breadcrumb Chip + Contact Us Title */}
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#C9A34A] px-3.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#102B49] shadow-sm">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span>Contact Us</span>
          </div>

          <h1 className="mt-4 text-[2.35rem] sm:text-[3.3rem] lg:text-[3.75rem] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            Contact Us
          </h1>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#A9D4F5]/90 max-w-lg mx-auto">
            Connect with Ten World Initiative for technology applications, teacher training, and
            institutional partnerships.
          </p>

          {/* Bottom-Center Primary Conversion CTA */}
          <div className="mt-7 flex justify-center">
            <IOSButton
              onClick={() =>
                openActionModal({ audience: 'schools', intent: 'School Technology Application' })
              }
              variant="glass"
              size="lg"
            >
              <span>Apply for a Tech Package</span>
              <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
            </IOSButton>
          </div>
        </div>

        {/* Bottom Architectural V-Chevron Ribbon & White Transition */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[44px] sm:h-[68px] w-full"
        >
          {/* Gold Slanted Chevron Ribbon */}
          <polygon points="0,0 720,52 1440,0 1440,34 720,74 0,34" fill="#C9A34A" />
          {/* Crisp White Lower Wedge */}
          <polygon points="0,28 720,72 1440,28 1440,76 0,76" fill="#FFFFFF" />
        </svg>
      </section>

      {/* 2. CONTACT CARDS + ANGLED-TOP MESSAGE FORM */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* LEFT COLUMN: 3 Stacked Contact Cards with Overhanging Gold Icon Tabs */}
            <div className="lg:col-span-5 space-y-8 pt-4">
              {CONTACT_CARDS.map((card) => {
                const Icon = card.icon;
                const isDark = selectedCardId === card.id;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleCardSelect(card.id, card.enquiryType)}
                    aria-pressed={isDark}
                    className={`relative w-full text-left rounded-[6px] px-7 pt-10 pb-7 transition-all duration-200 cursor-pointer border ${
                      isDark
                        ? 'bg-[#102B49] text-white border-[#102B49] shadow-[0_22px_44px_-14px_rgba(16,43,73,0.34)]'
                        : 'bg-[#FFFFFF] text-[#102B49] border-[#183B63]/10 shadow-[0_14px_34px_-14px_rgba(24,59,99,0.12)] hover:border-[#183B63]/30'
                    }`}
                  >
                    {/* Overhanging Architectural Icon Tab */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-5 left-7 flex h-12 w-12 items-center justify-center rounded-t-xl rounded-b-[4px] bg-[#C9A34A] text-[#102B49] shadow-[0_10px_20px_-6px_rgba(201,163,74,0.45)]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <h2
                      className={`text-xl font-bold tracking-[-0.015em] ${
                        isDark ? 'text-white' : 'text-[#102B49]'
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={`mt-2.5 text-[13.5px] leading-[1.6] ${
                        isDark ? 'text-[#A9D4F5]' : 'text-[#64748B]'
                      }`}
                    >
                      {card.line1}
                    </p>
                    <p
                      className={`mt-0.5 text-[13px] leading-[1.6] ${
                        isDark ? 'text-white/75' : 'text-[#64748B]'
                      }`}
                    >
                      {card.line2}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Angled-Top Cotton White Form Container */}
            <div id="drop-message-form" className="lg:col-span-7 scroll-mt-24">
              <div className="relative bg-[#F5F8FC] border border-[#183B63]/8 [clip-path:polygon(0_24px,100%_0,100%_100%,0_100%)] px-6 pt-14 pb-9 sm:px-11 sm:pt-16 sm:pb-11 shadow-[0_20px_50px_-18px_rgba(24,59,99,0.1)]">
                {status === 'success' ? (
                  <div className="py-10 text-center max-w-md mx-auto">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#102B49] shadow-sm">
                      <CheckCircle2 className="h-7 w-7 text-[#C9A34A]" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#102B49]">Message Details Validated</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      Thank you, <strong className="text-[#102B49]">{formData.fullName}</strong>.
                      Your <strong className="text-[#102B49]">{formData.enquiryType}</strong>{' '}
                      message passed validation. This website has no configured submission destination yet, so the message was not sent.
                    </p>
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => {
                          setStatus('idle');
                          setFormData({
                            fullName: '',
                            email: '',
                            phone: '',
                            organisation: '',
                            enquiryType: ENQUIRY_TYPES[0],
                            message: '',
                          });
                        }}
                        className="rounded-[6px] bg-[#102B49] px-7 py-3 text-sm font-medium text-white hover:bg-[#183B63] transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2 className="text-2xl sm:text-[1.9rem] font-bold tracking-[-0.02em] text-[#102B49]">
                      Drop Your Message
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#64748B] max-w-lg">
                      Share your school requirements, training interest, or partnership scope and
                      our team will follow up directly.
                    </p>

                    {status === 'error' && (
                      <div
                        role="alert"
                        className="mt-5 rounded-[6px] bg-[#102B49] text-white px-4 py-3 text-xs sm:text-sm"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="mt-7 space-y-4">
                      {/* Row 1: Name & Email */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-name" className="sr-only">
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="Name *"
                            className="w-full rounded-[4px] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/10 placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#C9A34A] transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="sr-only">
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="Email *"
                            className="w-full rounded-[4px] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/10 placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#C9A34A] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Row 2: Phone & School/Organisation */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-phone" className="sr-only">
                            Phone
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="Phone (optional)"
                            className="w-full rounded-[4px] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/10 placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#C9A34A] transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-org" className="sr-only">
                            School or Organisation
                          </label>
                          <input
                            id="contact-org"
                            type="text"
                            value={formData.organisation}
                            onChange={(e) =>
                              setFormData({ ...formData, organisation: e.target.value })
                            }
                            placeholder="School or Organisation"
                            className="w-full rounded-[4px] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/10 placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#C9A34A] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Row 3: Enquiry Type Select */}
                      <div>
                        <label htmlFor="contact-type" className="sr-only">
                          Enquiry Type
                        </label>
                        <select
                          id="contact-type"
                          value={formData.enquiryType}
                          onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                          className="w-full rounded-[4px] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/10 focus:outline-none focus:border-[#C9A34A] transition-colors"
                        >
                          {ENQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Row 4: Message */}
                      <div>
                        <label htmlFor="contact-message" className="sr-only">
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Message..."
                          className="w-full rounded-[4px] bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/10 placeholder:text-[#64748B]/75 focus:outline-none focus:border-[#C9A34A] transition-colors resize-y"
                        />
                      </div>

                      {/* Row 5: Full-Width Navy Submit Button */}
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full rounded-[4px] bg-[#102B49] hover:bg-[#183B63] px-6 py-4 min-h-[50px] text-[14px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(16,43,73,0.35)] transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <span>Send A Message</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* 3. BOTTOM HORIZONTAL AVAILABILITY & CHANNELS STRIP */}
          <div className="mt-14 pt-8 border-t border-[#183B63]/10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-[#64748B] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#102B49]">Monday to Friday</p>
                  <p className="text-xs text-[#64748B]">Standard School & Partner Desk (CAT)</p>
                </div>
              </div>
              <div className="border-l border-[#183B63]/12 pl-6">
                <p className="text-xs font-bold text-[#102B49]">Weekends</p>
                <p className="text-xs text-[#64748B]">By Scheduled Appointment</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="text-xs font-bold text-[#102B49]">Quick Actions :</span>
              <button
                type="button"
                onClick={() => openActionModal()}
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#F5F8FC] hover:bg-[#EAF4FC] border border-[#183B63]/12 px-3.5 py-2 text-xs font-semibold text-[#102B49] transition-colors cursor-pointer"
              >
                <span>Open Get Started Flow</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C9A34A]" />
              </button>
              <Link
                to="/get-involved"
                className="text-xs font-semibold text-[#183B63] hover:text-[#C9A34A] transition-colors"
              >
                Explore Pathways &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH MONOCHROME CARTOGRAPHIC MAP BAND */}
      <section aria-label="Regional operations corridor map" className="relative w-full h-[360px] sm:h-[430px] overflow-hidden bg-[#ECEFF3] border-y border-[#183B63]/10">
        {/* Monochrome Cartographic Vector Map matching greyscale map aesthetic */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 430"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect width="1440" height="430" fill="#EAECEF" />

          {/* Urban & Regional District Blocks */}
          <g fill="#E1E4E8">
            <rect x="40" y="30" width="170" height="110" rx="6" />
            <rect x="250" y="25" width="210" height="90" rx="6" />
            <rect x="510" y="35" width="160" height="105" rx="6" />
            <rect x="720" y="20" width="220" height="115" rx="6" />
            <rect x="980" y="40" width="190" height="95" rx="6" />
            <rect x="1210" y="25" width="180" height="120" rx="6" />
            <rect x="60" y="185" width="190" height="135" rx="6" />
            <rect x="300" y="160" width="180" height="120" rx="6" />
            <rect x="530" y="175" width="170" height="135" rx="6" />
            <rect x="760" y="175" width="200" height="125" rx="6" />
            <rect x="1010" y="180" width="210" height="110" rx="6" />
            <rect x="1250" y="190" width="150" height="130" rx="6" />
            <rect x="140" y="340" width="230" height="75" rx="6" />
            <rect x="420" y="335" width="280" height="80" rx="6" />
            <rect x="750" y="330" width="240" height="85" rx="6" />
            <rect x="1040" y="330" width="260" height="80" rx="6" />
          </g>

          {/* Diagonal Primary Arterials & Minor Street Grid */}
          <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
            <path d="M-40 150 L 520 120 L 980 150 L 1480 95" strokeWidth="10" />
            <path d="M-40 295 L 480 325 L 920 280 L 1480 340" strokeWidth="11" />
            <path d="M220 -20 L 295 450" strokeWidth="8" />
            <path d="M495 -20 L 455 450" strokeWidth="9" />
            <path d="M720 -20 L 740 450" strokeWidth="10" />
            <path d="M975 -20 L 1010 450" strokeWidth="8" />
            <path d="M1200 -20 L 1235 450" strokeWidth="8" />
          </g>

          <g stroke="#F8F9FA" strokeWidth="4" fill="none">
            <path d="M0 78 L 1440 72" />
            <path d="M0 225 L 1440 218" />
            <path d="M0 375 L 1440 385" />
            <path d="M115 0 L 165 430" />
            <path d="M365 0 L 345 430" />
            <path d="M615 0 L 605 430" />
            <path d="M855 0 L 875 430" />
            <path d="M1110 0 L 1095 430" />
            <path d="M1340 0 L 1365 430" />
            <circle cx="728" cy="148" r="28" stroke="#FFFFFF" strokeWidth="8" fill="#EAECEF" />
          </g>

          {/* Subtle Greyscale Street / Corridor Names */}
          <g fill="#7B8492" fontSize="11" fontFamily="Chillax, sans-serif" fontWeight="500">
            <text x="275" y="114">ZIMBABWE PRIORITY CORRIDOR</text>
            <text x="530" y="210">MUNYORO ORIGIN LINK</text>
            <text x="995" y="142">SOUTHERN AFRICA HUB</text>
            <text x="775" y="316">AFRICA 2035 DIGITAL NETWORK</text>
          </g>
        </svg>

        {/* Centered Interactive Location Pin Marker */}
        <div
          className={`pointer-events-none absolute transition-all duration-500 -translate-x-1/2 -translate-y-full ${
            mapFocus === 'zimbabwe'
              ? 'left-1/2 top-[58%]'
              : mapFocus === 'munyoro'
                ? 'left-[42%] top-[52%]'
                : 'left-[62%] top-[54%]'
          }`}
        >
          <div className="relative flex flex-col items-center">
            <span className="mb-2 rounded-full bg-[#102B49] px-3 py-1 text-[11px] font-semibold text-white shadow-md whitespace-nowrap">
              {mapFocus === 'zimbabwe'
                ? 'Zimbabwe · Starting Hub'
                : mapFocus === 'munyoro'
                  ? 'Munyoro Secondary Origin'
                  : 'Africa 2035 Corridor'}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C9A34A] text-[#102B49] shadow-[0_12px_24px_-4px_rgba(16,43,73,0.45)] ring-4 ring-white">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="mt-1 h-2.5 w-6 rounded-full bg-[#102B49]/25 blur-[2px]" />
          </div>
        </div>

        {/* Clean Corridor Selector Overlay Bar */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-2 py-1.5 border border-[#183B63]/12 shadow-lg">
          {[
            { id: 'zimbabwe' as const, label: 'Zimbabwe Starting Hub' },
            { id: 'munyoro' as const, label: 'Munyoro Origin' },
            { id: 'africa' as const, label: 'Africa 2035' },
          ].map((item) => {
            const active = mapFocus === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMapFocus(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active ? 'bg-[#102B49] text-white' : 'text-[#64748B] hover:text-[#102B49]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Quiet Policy Note Strip */}
      <section className="py-10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#64748B]">
          <span>{ORGANISATION.tagline}</span>
          <span>
            Verified direct addresses and office coordinates will be published once confirmed.
          </span>
        </div>
      </section>
    </div>
  );
}
