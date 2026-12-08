import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, FileText, Info, MapPin } from 'lucide-react';
import { QuantalParticleHero } from '../components/ui/quantal-hero';
import {
  EditorialImage,
  GlassSurface,
  IOSButton,
  Reveal,
  SectionHeader,
} from '../components/ui/Primitives';
import {
  IMPACT_PLACEHOLDERS,
  ORGANISATION,
  PROJECT_LOCATIONS,
  SITE_IMAGES,
} from '../data/siteContent';
import { useRouter } from '../lib/router';

const HORIZON_PHASES = [
  {
    id: 'foundation',
    phase: 'Phase I · Zimbabwe Foundation',
    title: 'Validating School-Ready Packages & Support',
    focus:
      'Establishing foundational school partnerships in Zimbabwe, refining hardware-plus-training packages, and proving continuing technical support.',
    status: 'Target Planning Horizon',
  },
  {
    id: 'regional',
    phase: 'Phase II · Network Expansion',
    title: 'Scaling Across Ten-School & District Clusters',
    focus:
      'Multiplying school cohorts through blended institutional financing, regional maintenance hubs, and educator peer networks.',
    status: 'Target Planning Horizon',
  },
  {
    id: 'continental',
    phase: 'Phase III · 2035 Continental Horizon',
    title: 'Toward 1,000,000 Learners Across Africa',
    focus:
      'Expanding cross-border institutional, OEM, and education partnerships to reach one million learners by 2035.',
    status: '2035 Target Ambition',
  },
];

export function ImpactPage() {
  const { navigate, openActionModal } = useRouter();
  const [selectedMetricId, setSelectedMetricId] = useState(IMPACT_PLACEHOLDERS[0].id);
  const [activePhaseId, setActivePhaseId] = useState<string>(HORIZON_PHASES[2].id);
  const selectedMetric =
    IMPACT_PLACEHOLDERS.find((m) => m.id === selectedMetricId) ?? IMPACT_PLACEHOLDERS[0];
  const activePhase = HORIZON_PHASES.find((hp) => hp.id === activePhaseId) ?? HORIZON_PHASES[2];

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. IMPACT HERO — Interactive 3D Particle Formation + Reporting Policy */}
      <div className="relative -mt-[74px] sm:-mt-[84px]">
        <QuantalParticleHero
          kicker="Our Impact · 2035 Continental Ambition"
          title="Measuring Real Access With Uncompromising Honesty."
          subtitle="Our ambition is to impact 1,000,000 people across Africa by 2035, starting in Zimbabwe. We publish verified metrics only—and label every baseline placeholder transparently."
          primaryCta={{
            label: 'Explore Reporting Ledger',
            href: '#reporting-ledger',
            onClick: (e) => {
              e?.preventDefault();
              document.getElementById('reporting-ledger')?.scrollIntoView({ behavior: 'smooth' });
            },
          }}
          secondaryCta={{
            label: 'Fund Technology Access',
            href: '/get-involved',
            onClick: (e) => {
              e?.preventDefault();
              navigate('/get-involved', { state: { tab: 'funders' } });
            },
          }}
          particleCount={2800}
          particleColor="#183B63"
          accentColor="#C9A34A"
          initialShape="torus"
          autoCycleShapes={true}
          shapeCycleInterval={4.5}
          showShapeSelector={false}
          interactive={true}
          className="pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-[#183B63]/8"
        />

        {/* Bottom-Center Primary Conversion CTA */}
        <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-30">
          <IOSButton
            onClick={() =>
              openActionModal({ audience: 'schools', intent: 'School Technology Application' })
            }
            variant="navy"
            size="lg"
          >
            <span>Get Technology</span>
            <ArrowRight className="h-4 w-4 text-[#A9D4F5]" />
          </IOSButton>
        </div>
      </div>

      {/* 2. ONE MILLION LEARNERS BY 2035 — Asymmetric Bento Composition */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#183B63]/8">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
              {/* Left Tall Photographic Card + Monumental Visible Target Numbers */}
              <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-[540px] overflow-hidden rounded-2xl bg-[#102B49]">
                <img
                  src={SITE_IMAGES.heroClassroom.src}
                  alt={SITE_IMAGES.heroClassroom.alt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#102B49]/95 via-[#102B49]/45 to-[#102B49]/15"
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A9D4F5]">
                      2035 Continental Target
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#C9A34A] tabular-nums">
                      01 / TARGET
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                      Future Ambition — Not a Current Achievement
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-[3.4rem] sm:text-[4.25rem] xl:text-[4.75rem] font-semibold leading-none tracking-[-0.04em] text-white tabular-nums">
                      1,000,000
                    </p>
                    <p className="mt-2.5 text-lg sm:text-xl font-medium text-[#A9D4F5] tabular-nums">
                      People by 2035
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 2-Row Asymmetric Grid */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                {/* Top Sub-Row: Warm Atmospheric 3-Row Stack + Minimal Geometric Mark Tile */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  {/* Top-Middle Atmospheric Gradient Phase Stack */}
                  <div className="sm:col-span-7 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F5F8FC] via-[#A9D4F5]/45 to-[#C9A34A]/40 p-5 sm:p-6 flex flex-col justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-[#C9A34A]/45 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#A9D4F5]/65 blur-3xl"
                    />

                    <div className="relative z-10 space-y-2.5">
                      {HORIZON_PHASES.map((hp, idx) => {
                        const isSelected = hp.id === activePhase.id;
                        const shortLabel =
                          idx === 0
                            ? 'Zimbabwe Foundation'
                            : idx === 1
                              ? 'Network Expansion'
                              : '1,000,000 People';
                        const rightCode =
                          idx === 0 ? 'PHASE I' : idx === 1 ? 'PHASE II' : '2035 TARGET';

                        return (
                          <button
                            key={hp.id}
                            type="button"
                            onClick={() => setActivePhaseId(hp.id)}
                            aria-pressed={isSelected}
                            className={`w-full flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? 'bg-[#102B49] text-white shadow-[0_10px_24px_-8px_rgba(16,43,73,0.45)]'
                                : 'bg-white/82 backdrop-blur-md text-[#183B63] hover:bg-white shadow-[0_4px_14px_-4px_rgba(24,59,99,0.08)]'
                            }`}
                          >
                            <span className="text-[13px] font-medium truncate">
                              {shortLabel}
                            </span>
                            <span
                              className={`font-[family-name:var(--font-mono)] text-[10.5px] font-semibold uppercase tracking-[0.14em] tabular-nums shrink-0 ${
                                isSelected ? 'text-[#C9A34A]' : 'text-[#64748B]'
                              }`}
                            >
                              {rightCode}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Top-Right Minimal Geometric Mark + Year Tile */}
                  <div className="sm:col-span-5 rounded-2xl bg-[#F5F8FC] border border-[#183B63]/8 p-6 flex flex-col items-center justify-center text-center min-h-[210px]">
                    <svg
                      width="76"
                      height="76"
                      viewBox="0 0 80 80"
                      fill="none"
                      aria-hidden="true"
                      className="text-[#183B63]"
                    >
                      <g transform="rotate(45 40 40)">
                        <rect x="34" y="10" width="12" height="12" rx="3" fill="#C9A34A" />
                        <rect x="22" y="22" width="12" height="12" rx="3" fill="#183B63" />
                        <rect x="46" y="22" width="12" height="12" rx="3" fill="#183B63" />
                        <rect x="10" y="34" width="12" height="12" rx="3" fill="#183B63" />
                        <rect x="58" y="34" width="12" height="12" rx="3" fill="#183B63" />
                        <rect x="34" y="28" width="12" height="38" rx="4" fill="#183B63" />
                      </g>
                    </svg>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.03em] text-[#183B63] tabular-nums">
                      2035
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#64748B]">
                      TARGET HORIZON
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Dark Feature Tile with Clean Numeric Horizon Card */}
                <div className="flex-1 rounded-2xl bg-[#102B49] p-5 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="mx-auto w-full rounded-xl bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_14px_34px_-8px_rgba(0,0,0,0.28)]">
                    <div className="flex items-center justify-between gap-3 border-b border-[#183B63]/10 pb-3">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183B63]">
                        <FileText className="h-3.5 w-3.5 text-[#C9A34A]" />
                        <span>2035 Continental Target</span>
                      </div>
                      <span className="font-[family-name:var(--font-mono)] text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#64748B] tabular-nums">
                        Not a Current Achievement
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-4 sm:gap-6">
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#183B63] tabular-nums">
                          1,000,000
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#64748B]">
                          People Target
                        </p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#183B63] tabular-nums">
                          2035
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#64748B]">
                          Target Horizon
                        </p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#C9A34A] tabular-nums">
                          03
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#64748B]">
                          Horizon Phases
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#A9D4F5]/80">
                      Ten World Initiative · Zimbabwe to Africa
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById('reporting-ledger')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Reporting Ledger</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C9A34A]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CURRENT IMPACT OVERVIEW & 4–8 METRIC PLACEHOLDERS */}
      <section
        id="reporting-ledger"
        className="relative overflow-hidden py-20 sm:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F5F8FC]/65 to-[#FFFFFF] scroll-mt-24"
      >
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#183B63]/10 pb-8">
              <SectionHeader
                kicker="Baseline Reporting Ledger"
                title="Current Impact Overview & Verification Slots."
                description="Each core indicator below will be populated strictly upon verified commissioning documentation and partner school sign-off."
              />
              <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#183B63] bg-[#F5F8FC] px-4 py-2.5 rounded-xl border border-[#183B63]/10 shrink-0">
                <Info className="h-4 w-4 text-[#C9A34A]" />
                <span>Baseline Placeholders · Pending Verification</span>
              </div>
            </div>

            {/* Centered Action Pill + Curved Clothesline Hanging Cards (Sections 4–8) */}
            <div className="relative mt-10 sm:mt-14 pt-2 pb-8">
              {/* Centered CTA above the arc */}
              <div className="relative z-20 flex justify-center mb-2 lg:mb-0">
                <IOSButton
                  onClick={() =>
                    openActionModal({
                      audience: 'funders',
                      intent: 'Institutional Funding & Sponsorship',
                    })
                  }
                  variant="navy"
                  size="md"
                >
                  <span>Partner on Verification</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A34A]" />
                </IOSButton>
              </div>

              <div className="relative lg:pt-8">
                {/* Curved Suspension Wire on Desktop */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1200 120"
                  preserveAspectRatio="none"
                  className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 w-full h-[120px] z-0"
                >
                  <path
                    d="M 0,10 Q 600,135 1200,10"
                    fill="none"
                    stroke="rgba(24,59,99,0.26)"
                    strokeWidth="1.75"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 items-start">
                  {IMPACT_PLACEHOLDERS.map((item, idx) => {
                    const isSelected = item.id === selectedMetric.id;
                    const cardImage =
                      item.id === 'schools'
                        ? SITE_IMAGES.ruralClassroom
                        : item.id === 'learners'
                          ? SITE_IMAGES.heroClassroom
                          : item.id === 'devices'
                            ? SITE_IMAGES.hardwareLab
                            : item.id === 'communities'
                              ? SITE_IMAGES.teacherGuidance
                              : SITE_IMAGES.institutionalPartners;

                    const hangClasses =
                      idx === 0
                        ? 'lg:translate-y-[4px] lg:-rotate-[6.5deg]'
                        : idx === 1
                          ? 'lg:translate-y-[34px] lg:-rotate-[3deg]'
                          : idx === 2
                            ? 'lg:translate-y-[44px] lg:rotate-0'
                            : idx === 3
                              ? 'lg:translate-y-[34px] lg:rotate-[3deg]'
                              : 'lg:translate-y-[4px] lg:rotate-[6.5deg]';

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedMetricId(item.id)}
                        aria-pressed={isSelected}
                        className={`group relative text-left rounded-[22px] bg-[#FFFFFF] p-2.5 sm:p-3 transition-all duration-300 cursor-pointer border origin-top ${hangClasses} ${
                          isSelected
                            ? 'border-[#C9A34A] ring-2 ring-[#C9A34A]/65 shadow-[0_28px_56px_-14px_rgba(24,59,99,0.28)] lg:scale-[1.03] z-20'
                            : 'border-[#183B63]/10 shadow-[0_18px_40px_-14px_rgba(24,59,99,0.16)] hover:border-[#183B63]/30 hover:shadow-[0_24px_48px_-14px_rgba(24,59,99,0.22)] hover:lg:rotate-0 hover:z-20'
                        }`}
                      >
                        {/* Top Clip Pin attaching card to wire */}
                        <span
                          aria-hidden="true"
                          className={`absolute -top-3.5 left-1/2 -translate-x-1/2 flex flex-col items-center justify-start pt-1.5 w-3.5 h-6 rounded-[4px] shadow-sm transition-colors ${
                            isSelected ? 'bg-[#183B63]' : 'bg-[#C9A34A]'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-white/95" />
                        </span>

                        {/* Rounded Photo Window */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#EAF4FC]">
                          <img
                            src={cardImage.src}
                            alt={cardImage.alt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                        </div>

                        {/* Polaroid Caption & Placeholder Status */}
                        <div className="px-1.5 pt-3 pb-1.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="text-[15.5px] font-semibold leading-snug text-[#183B63]">
                              {item.metricLabel}
                            </h3>
                            <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#C9A34A] tabular-nums shrink-0">
                              —
                            </span>
                          </div>
                          <p className="mt-1 text-[12px] leading-snug text-[#64748B]">
                            {item.unit} · {item.value}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Metric Methodology Inspector */}
            <div className="mt-12 lg:mt-16">
              <GlassSurface variant="blue" className="p-8 sm:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                      Measurement Protocol
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold text-[#183B63]">
                      {selectedMetric.metricLabel}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#64748B]">
                      Status: {selectedMetric.value}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-[15.5px] leading-[1.75] text-[#172B43]/85">
                      {selectedMetric.definition}
                    </p>
                  </div>
                  <div className="lg:col-span-3 lg:border-l border-[#183B63]/12 lg:pl-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183B63]/70">
                      Verification Cadence
                    </span>
                    <p className="mt-1.5 text-sm font-medium text-[#183B63]">
                      {selectedMetric.cadence}
                    </p>
                  </div>
                </div>
              </GlassSurface>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. PROJECT LOCATIONS & PROGRAMME STORIES */}
      <section className="py-20 sm:py-28 bg-[#F5F8FC] border-y border-[#183B63]/6">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              kicker="Project Locations & Geographic Rollout"
              title="Starting in Underserved Zimbabwean Schools. Scaling Across Africa."
              description="Every regional expansion builds on validated readiness, local technical hubs, and verified school partnerships."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 mb-20">
              {PROJECT_LOCATIONS.map((loc, idx) => (
                <div
                  key={loc.id}
                  className={`rounded-3xl p-7 border flex flex-col justify-between ${
                    idx === 0
                      ? 'bg-[#183B63] text-white border-[#183B63] shadow-[0_20px_44px_-14px_rgba(24,59,99,0.28)]'
                      : 'bg-white text-[#183B63] border-[#183B63]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <MapPin className="h-5 w-5 text-[#C9A34A]" />
                      <span
                        className={`font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          idx === 0 ? 'text-[#A9D4F5]' : 'text-[#64748B]'
                        }`}
                      >
                        {loc.status}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{loc.region}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        idx === 0 ? 'text-[#A9D4F5]/90' : 'text-[#64748B]'
                      }`}
                    >
                      {loc.focus}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-current/15 text-xs font-semibold text-[#C9A34A]">
                    {loc.schoolsFocus}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center pt-10 border-t border-[#183B63]/10">
              <div className="lg:col-span-6">
                <EditorialImage
                  src={SITE_IMAGES.ruralClassroom.src}
                  alt={SITE_IMAGES.ruralClassroom.alt}
                  caption={SITE_IMAGES.ruralClassroom.caption}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  <FileText className="h-4 w-4" />
                  <span>Programme Stories · Future Impact Reporting</span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#183B63]">
                  Field Documentation Reserved for Verified School Voices.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.78] text-[#64748B]">
                  We never publish synthetic testimonials or present illustrative imagery as
                  completed projects. As partner school cohorts complete commissioning and provide
                  consent, verified dispatches will populate here.
                </p>
                <div className="mt-8 rounded-2xl bg-white p-6 border border-[#183B63]/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#183B63]">
                    Founding Reference
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {ORGANISATION.foundingStoryNote}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. THE 2035 AMBITION & 11. FINAL CTA */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] bg-[#102B49] px-8 py-14 sm:px-14 sm:py-20 text-white">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                    Build Verified Impact With Us
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white">
                    Help Establish the First Verified School Cohorts Toward 2035.
                  </h2>
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#A9D4F5]">
                    {[
                      'Transparent baseline reporting',
                      'School-level accountability',
                      'Long-term technical stewardship',
                    ].map((point) => (
                      <div key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#C9A34A]" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5">
                  <IOSButton to="/get-involved" variant="gold" size="lg">
                    <span>Get Involved</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </IOSButton>
                  <IOSButton to="/contact" variant="glass" size="lg">
                    <span>Request Briefing</span>
                    <ArrowRight className="h-4 w-4" />
                  </IOSButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
