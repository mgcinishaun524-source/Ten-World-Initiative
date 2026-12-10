import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Layers,
  Network,
  School,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Wrench,
} from 'lucide-react';
import { FractureHero } from '../components/ui/fracture-hero';
import { ArcCardCarousel, type ArcCardItem } from '../components/ui/arc-card-carousel';
import { GeoGlobe, type GeoGlobeHandle } from '../components/ui/geo-globe';
import { MissionArchShowcase } from '../components/ui/mission-arch-showcase';
import {
  EditorialImage,
  GlassSurface,
  IOSButton,
  Reveal,
  SectionHeader,
} from '../components/ui/Primitives';
import {
  AUDIENCE_PATHWAYS,
  CHALLENGES,
  HOW_IT_WORKS_STEPS,
  ORGANISATION,
  SITE_IMAGES,
} from '../data/siteContent';
import { Link, useRouter } from '../lib/router';

const MISSION_ARC_ITEMS: ArcCardItem[] = [
  {
    src: SITE_IMAGES.heroClassroom.src,
    alt: SITE_IMAGES.heroClassroom.alt,
    title: '1,000,000 People by 2035',
    meta: 'Target Horizon · Zimbabwe to Connected Africa',
  },
  {
    src: SITE_IMAGES.teacherGuidance.src,
    alt: SITE_IMAGES.teacherGuidance.alt,
    title: 'Digital Skills Training',
    meta: 'Educator Coaching & Classroom Fluency',
  },
  {
    src: SITE_IMAGES.ruralClassroom.src,
    alt: SITE_IMAGES.ruralClassroom.alt,
    title: 'Munyoro Origin',
    meta: 'Founding Spark · From One School to Ten and Beyond',
  },
  {
    src: SITE_IMAGES.hardwareLab.src,
    alt: SITE_IMAGES.hardwareLab.alt,
    title: 'Technology Access',
    meta: 'Customised Packages & Offline Learning Kits',
  },
  {
    src: SITE_IMAGES.collaborativeStem.src,
    alt: SITE_IMAGES.collaborativeStem.alt,
    title: 'Student Opportunity',
    meta: 'STEM Labs & Digital Inquiry Across Africa',
  },
  {
    src: SITE_IMAGES.institutionalPartners.src,
    alt: SITE_IMAGES.institutionalPartners.alt,
    title: 'Aligned Partnerships',
    meta: 'Blended Capital & Commercially Sustainable Access',
  },
];

const TECH_PREVIEW_OPTIONS = [
  {
    id: 'starter',
    name: 'Classroom Starter Pack',
    scale: '10–15 Units · Entry Cohort',
    summary: 'Student & teacher laptops paired with an offline digital curriculum server and charging dock.',
    specs: ['Pre-loaded curriculum resources', 'Surge-protected charging bay', 'Multi-term technical cover'],
  },
  {
    id: 'lab',
    name: 'Connected Learning Lab',
    scale: '20–40 Units · Full Subject Lab',
    summary: 'Complete classroom computing lab designed for digital literacy, STEM research, and examinations.',
    specs: ['Managed classroom workstations', 'Local campus Wi-Fi & caching', 'Preventative technician visits'],
  },
  {
    id: 'solar',
    name: 'Solar Campus Hub',
    scale: 'Off-Grid Resilient Deployment',
    summary: 'Power-independent infrastructure kit built specifically for rural and off-grid schools.',
    specs: ['Solar battery backup ready', 'Low-bandwidth gateway readiness', 'Dedicated regional spares pool'],
  },
];

const TRAINING_TRACKS = [
  {
    id: 'educator',
    title: 'Educator Digital Fluency',
    audience: 'Primary & Secondary Teachers',
    detail:
      'Hands-on onboarding converting core lesson plans into engaging digital-assisted classes within existing school timetables.',
  },
  {
    id: 'pedagogy',
    title: 'Classroom Tool Integration',
    audience: 'Department Heads & Subject Leads',
    detail:
      'Practical workflows for offline libraries, interactive STEM simulations, and learner digital safety.',
  },
  {
    id: 'youth',
    title: 'Youth & Learner Digital Skills',
    audience: 'Participating Student Cohorts',
    detail:
      'Foundational computing fluency, structured research habits, and real-world digital problem solving.',
  },
  {
    id: 'mentorship',
    title: 'Ongoing Peer Mentorship',
    audience: 'School Champions & Cluster Leads',
    detail:
      'Continuous regional peer support and refresher workshops keeping school staff confident term after term.',
  },
];

export function HomePage() {
  const { navigate, openActionModal } = useRouter();
  const [activeChallengeId, setActiveChallengeId] = useState(CHALLENGES[0].id);
  const [activeStepId, setActiveStepId] = useState(HOW_IT_WORKS_STEPS[0].id);
  const [activeTechOptionId, setActiveTechOptionId] = useState(TECH_PREVIEW_OPTIONS[0].id);
  const [activeTrainingId, setActiveTrainingId] = useState(TRAINING_TRACKS[0].id);

  const globeRef = useRef<GeoGlobeHandle>(null);
  const globeStageRef = useRef<HTMLDivElement>(null);
  const globeOverlayTopRef = useRef<HTMLDivElement>(null);
  const globeOverlayBottomRef = useRef<HTMLDivElement>(null);
  const portalGlowRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroAtmosphereRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const lastProgressRef = useRef(-1);

  const settleHeroImmediate = useCallback(() => {
    if (heroCopyRef.current) {
      heroCopyRef.current.style.opacity = '1';
      heroCopyRef.current.style.transform = 'none';
    }
    if (heroMediaRef.current) {
      heroMediaRef.current.style.opacity = '1';
      heroMediaRef.current.style.transform = 'none';
    }
    if (heroAtmosphereRef.current) {
      heroAtmosphereRef.current.style.opacity = '1';
    }
  }, []);

  const handleFractureProgress = useCallback(
    (p: number) => {
      if (Math.abs(p - lastProgressRef.current) < 0.0012) return;
      lastProgressRef.current = p;

      const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
      const smoothstep = (v: number) => v * v * (3 - 2 * v);

      const zoomT = smoothstep(clamp01((p - 0.2) / 0.72));
      const zoom = 1 + zoomT * 2.45;
      const lat = -4 + zoomT * -12;
      const lon = 22 + zoomT * 7;
      globeRef.current?.setScrollView(zoom, { lat, lon });

      const u = clamp01((p - 0.53) / 0.47);
      const uEase = smoothstep(u);

      if (globeStageRef.current) {
        globeStageRef.current.style.transform = `scale(${(1 + uEase * 0.24).toFixed(4)})`;
        globeStageRef.current.style.opacity = (1 - uEase * 0.88).toFixed(3);
        globeStageRef.current.style.filter = uEase > 0.02 ? `blur(${(uEase * 7).toFixed(1)}px)` : 'none';
      }

      const overlayOpacity = clamp01(1 - u / 0.34);
      if (globeOverlayTopRef.current) {
        globeOverlayTopRef.current.style.opacity = overlayOpacity.toFixed(3);
        globeOverlayTopRef.current.style.transform = `translate3d(0,${(-u * 26).toFixed(1)}px,0)`;
      }
      if (globeOverlayBottomRef.current) {
        globeOverlayBottomRef.current.style.opacity = overlayOpacity.toFixed(3);
        globeOverlayBottomRef.current.style.transform = `translate3d(0,${(u * 22).toFixed(1)}px,0)`;
      }

      if (portalGlowRef.current) {
        const pulse = Math.sin(clamp01(u * 1.15) * Math.PI);
        portalGlowRef.current.style.opacity = (pulse * 0.88).toFixed(3);
        portalGlowRef.current.style.transform = `scale(${(0.72 + uEase * 0.68).toFixed(4)})`;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        settleHeroImmediate();
        return;
      }

      if (u >= 0.995) {
        settleHeroImmediate();
        return;
      }

      if (heroAtmosphereRef.current) {
        heroAtmosphereRef.current.style.opacity = (0.76 + 0.24 * uEase).toFixed(3);
      }

      const copyEase = smoothstep(clamp01((u - 0.04) / 0.86));
      if (heroCopyRef.current) {
        heroCopyRef.current.style.opacity = (0.14 + 0.86 * copyEase).toFixed(3);
        heroCopyRef.current.style.transform = `translate3d(0,${((1 - copyEase) * 42).toFixed(1)}px,0) scale(${(0.96 + 0.04 * copyEase).toFixed(4)})`;
      }

      const mediaEase = smoothstep(clamp01((u - 0.1) / 0.86));
      if (heroMediaRef.current) {
        heroMediaRef.current.style.opacity = (0.1 + 0.9 * mediaEase).toFixed(3);
        heroMediaRef.current.style.transform = `translate3d(0,${((1 - mediaEase) * 60).toFixed(1)}px,0) scale(${(0.945 + 0.055 * mediaEase).toFixed(4)})`;
      }
    },
    [settleHeroImmediate]
  );

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncSafeguard = () => {
      if (mq.matches || heroEl.getBoundingClientRect().top <= 80) {
        settleHeroImmediate();
      }
    };
    syncSafeguard();
    mq.addEventListener('change', syncSafeguard);
    window.addEventListener('scroll', syncSafeguard, { passive: true });
    return () => {
      mq.removeEventListener('change', syncSafeguard);
      window.removeEventListener('scroll', syncSafeguard);
    };
  }, [settleHeroImmediate]);

  const activeChallenge = CHALLENGES.find((c) => c.id === activeChallengeId) ?? CHALLENGES[0];
  const activeStep = HOW_IT_WORKS_STEPS.find((s) => s.id === activeStepId) ?? HOW_IT_WORKS_STEPS[0];
  const activeTechOption =
    TECH_PREVIEW_OPTIONS.find((t) => t.id === activeTechOptionId) ?? TECH_PREVIEW_OPTIONS[0];
  const activeTraining =
    TRAINING_TRACKS.find((t) => t.id === activeTrainingId) ?? TRAINING_TRACKS[0];

  return (
    <div className="bg-[#FFFFFF]">
      {/* PRE-HERO — Fracture Hero + Scroll-Zooming Globe Transition */}
      <div className="relative z-10 -mt-[74px] sm:-mt-[84px]">
        <FractureHero
          brand=""
          nav={[]}
          eyebrow="Ten World Initiative · Zimbabwe to Africa"
          title="Technology Within Everyone's Reach."
          subtitle="A Zimbabwean social enterprise working toward 1,000,000 people across Africa by 2035 through affordable computers, digital skills training, and ongoing technical support."
          primaryAction={{
            label: 'Get Technology',
            href: '#hero-section',
            onClick: (e) => {
              e.preventDefault();
              openActionModal({ audience: 'schools', intent: 'School Technology Application' });
            },
          }}
          secondaryAction={{
            label: 'Fund Access',
            href: '/get-involved',
            onClick: (e) => {
              e.preventDefault();
              openActionModal({ audience: 'funders', intent: 'Institutional Funding & Sponsorship' });
            },
          }}
          image={SITE_IMAGES.ruralClassroom.src}
          accent="#C9A34A"
          rows={5}
          cols={5}
          spread={1}
          rippleDelay={0.13}
          tileDuration={1.15}
          scrollLength={310}
          replayLabel="Replay"
          scrollHint="Scroll to enter"
          fontFamily="var(--font-display)"
          onProgress={handleFractureProgress}
          backdrop={
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#EAF4FC]/75 via-[#F5F8FC] to-[#F5F8FC]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(169,212,245,0.38),transparent_64%)]"
              />

              {/* Concentric Portal Pulse Ring during Globe-to-Hero Dive */}
              <div
                ref={portalGlowRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
              >
                <div className="h-[min(78vw,78svh)] w-[min(78vw,78svh)] rounded-full border border-[#C9A34A]/35 bg-[radial-gradient(circle,rgba(169,212,245,0.32)_0%,rgba(201,163,74,0.12)_48%,transparent_72%)] shadow-[0_0_90px_rgba(169,212,245,0.45)]" />
              </div>

              {/* Top Editorial Context Over Soft Scrim */}
              <div
                ref={globeOverlayTopRef}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-[#F5F8FC]/95 via-[#F5F8FC]/75 to-transparent px-4 pt-[78px] sm:pt-[88px] pb-8 text-center will-change-transform"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A34A]">
                  1,000,000 People by 2035 · Our Ambition
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#183B63]">
                  Starting With Underserved Schools in Zimbabwe
                </h2>
              </div>

              {/* Full-Scale Scroll-Zooming GeoGlobe */}
              <div
                ref={globeStageRef}
                className="relative z-10 w-[min(96vw,calc(86svh*1.45),1120px)] flex items-center justify-center will-change-transform"
              >
                <GeoGlobe
                  ref={globeRef}
                  className="w-full max-w-none"
                  defaultCenter={{ lat: -4, lon: 22 }}
                  autoRotate={true}
                  coastline={true}
                  density="fine"
                  label="Ten World Initiative African digital inclusion network"
                />
              </div>

              {/* Bottom Navigation Cue Over Soft Scrim */}
              <div
                ref={globeOverlayBottomRef}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#F5F8FC]/95 via-[#F5F8FC]/75 to-transparent px-4 pt-8 pb-4 text-center will-change-transform"
              >
                <p className="text-xs text-[#64748B]">
                  Scroll to enter platform · Drag globe to explore · Click to inspect
                </p>
              </div>
            </div>
          }
        />
      </div>

      {/* 1. HERO SECTION — "Technology Within Everyone's Reach." + "1,000,000 PEOPLE BY 2035" */}
      <section
        id="hero-section"
        ref={heroSectionRef}
        className="relative z-20 motion-safe:-mt-[100svh] overflow-x-clip pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-28 h-28 bg-gradient-to-b from-transparent via-[#F5F8FC]/55 to-[#F5F8FC]/92"
        />

        <div
          ref={heroAtmosphereRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#F5F8FC]/94 via-[#F5F8FC] to-[#FFFFFF] backdrop-blur-xl"
        >
          <div className="absolute -top-28 right-[-8%] h-[520px] w-[520px] rounded-full bg-[#A9D4F5]/30 blur-[110px]" />
          <div className="absolute top-40 left-[-10%] h-[380px] w-[380px] rounded-full bg-[#EAF4FC] blur-[90px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A34A]/35 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[1340px] px-5 sm:px-8">
          <div className="flex flex-col items-center gap-12 lg:gap-14">
            {/* Centered Editorial Hero Copy + Dual Action CTAs */}
            <div
              ref={heroCopyRef}
              className="mx-auto max-w-6xl text-center flex flex-col items-center will-change-transform"
            >
              <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                <span>Zimbabwean Social Enterprise</span>
                <span aria-hidden="true" className="text-[#183B63]/25">
                  /
                </span>
                <span className="text-[#183B63]/75">Africa Focus</span>
              </div>

              <h1 className="mt-5 text-[2.35rem] sm:text-[3.3rem] lg:text-[3.9rem] xl:text-[4.25rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#183B63]">
                <span className="lg:whitespace-nowrap">Technology Within Everyone&apos;s</span>
                <br className="hidden lg:inline" />{' '}
                <span>Reach.</span>
              </h1>

              <p className="mt-6 text-[17px] sm:text-[18.5px] leading-[1.68] text-[#64748B] max-w-2xl mx-auto">
                Connecting schools and underserved communities to affordable technology packages,
                funding partnerships, digital-skills training, and reliable technical support.
              </p>

              {/* Prominent Dual Conversion CTAs */}
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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

                <IOSButton
                  onClick={() =>
                    openActionModal({
                      audience: 'funders',
                      intent: 'Institutional Funding & Sponsorship',
                    })
                  }
                  variant="glass"
                  size="lg"
                >
                  <span>Fund Access</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A34A]" />
                </IOSButton>
              </div>

              <div className="mt-10 pt-7 border-t border-[#183B63]/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-[#64748B]">
                <div>
                  <span className="font-semibold text-[#183B63]">Origin</span>
                  <span className="mx-2 text-[#183B63]/25">·</span>
                  <span>Munyoro Secondary School to underserved communities across Africa</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/solutions')}
                  className="font-semibold text-[#183B63] hover:text-[#C9A34A] transition-colors cursor-pointer"
                >
                  Explore Solutions &rarr;
                </button>
              </div>
            </div>

            {/* Layered Photography + Centered "1,000,000 PEOPLE BY 2035" Explicit Ambition Panel */}
            <div
              ref={heroMediaRef}
              className="relative w-full max-w-[1040px] mx-auto pb-4 sm:pb-12 will-change-transform"
            >
              <EditorialImage
                src={SITE_IMAGES.heroClassroom.src}
                alt={SITE_IMAGES.heroClassroom.alt}
                aspectClass="aspect-[16/10] sm:aspect-[16/9]"
                objectPosition="object-center"
              />

              <GlassSurface
                variant="light"
                className="mt-5 sm:mt-0 sm:absolute sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2 sm:w-[400px] p-6 sm:p-7 text-center"
              >
                <div className="flex items-center justify-center gap-3 border-b border-[#183B63]/10 pb-3">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                    Our Ambition
                  </span>
                  <span aria-hidden="true" className="text-[#183B63]/25">
                    ·
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-[#183B63]/70">
                    Future Target
                  </span>
                </div>
                <p className="mt-3.5 font-[family-name:var(--font-display)] text-3xl sm:text-[2.3rem] font-semibold leading-none tracking-[-0.03em] text-[#183B63] tabular-nums">
                  1,000,000
                </p>
                <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#102B49]">
                  1,000,000 PEOPLE BY 2035
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  {ORGANISATION.ambitionTarget.disclaimer}
                </p>
              </GlassSurface>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE AUDIENCE PATHWAYS — Immediate Action Participation */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#183B63]/8">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center text-center gap-6">
              <SectionHeader
                kicker="Choose Your Pathway"
                title="Built for Action Across Three Audiences."
                description="Less reading, more experiencing. Step directly into technology access, cohort funding, or supporter action."
                align="center"
              />
              <IOSButton to="/get-involved" variant="pale-blue" size="sm">
                <span>View Full Action Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </IOSButton>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-start lg:pb-14">
              {AUDIENCE_PATHWAYS.map((pathway, idx) => {
                const Icon =
                  pathway.id === 'schools'
                    ? School
                    : pathway.id === 'funders'
                      ? Landmark
                      : HeartHandshake;
                const isFeatured = idx === 1;

                return (
                  <div
                    key={pathway.id}
                    className={`rounded-3xl p-8 sm:p-9 lg:min-h-[460px] flex flex-col justify-between text-center transition-all duration-300 border ${
                      isFeatured
                        ? 'lg:translate-y-12 bg-[#102B49] text-white border-[#183B63] shadow-[0_26px_54px_-16px_rgba(16,43,73,0.34)]'
                        : 'lg:-translate-y-2 bg-[#F5F8FC] text-[#183B63] border-[#183B63]/10 hover:bg-[#EAF4FC]/65'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                          isFeatured
                            ? 'bg-[#C9A34A] text-[#102B49]'
                            : 'bg-white text-[#183B63] shadow-xs'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`mt-4 text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                          isFeatured ? 'text-[#C9A34A]' : 'text-[#64748B]'
                        }`}
                      >
                        {pathway.kicker}
                      </span>

                      <h3
                        className={`mt-3 text-2xl font-semibold ${
                          isFeatured ? 'text-white' : 'text-[#183B63]'
                        }`}
                      >
                        {pathway.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isFeatured ? 'text-[#A9D4F5]/90' : 'text-[#64748B]'
                        }`}
                      >
                        {pathway.summary}
                      </p>

                      <ul className="mt-6 w-full space-y-2.5 border-t border-current/10 pt-5 text-left">
                        {pathway.needs.map((need) => (
                          <li key={need} className="flex items-center justify-center gap-2.5 text-xs sm:text-[13px] text-center">
                            <Check
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isFeatured ? 'text-[#C9A34A]' : 'text-[#183B63]'
                              }`}
                            />
                            <span className={isFeatured ? 'text-white/90' : 'text-[#172B43]'}>
                              {need}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2 flex flex-wrap items-center justify-center gap-3">
                      <IOSButton
                        onClick={() =>
                          openActionModal({
                            audience: pathway.id,
                            intent: pathway.presetIntent,
                          })
                        }
                        variant={isFeatured ? 'gold' : 'navy'}
                        size="sm"
                      >
                        <span>{pathway.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </IOSButton>
                      <button
                        type="button"
                        onClick={() => navigate('/get-involved', { state: { tab: pathway.id } })}
                        className={`text-xs font-semibold transition-colors cursor-pointer ${
                          isFeatured
                            ? 'text-[#A9D4F5] hover:text-white'
                            : 'text-[#183B63]/75 hover:text-[#C9A34A]'
                        }`}
                      >
                        Full Details &rarr;
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR MISSION — Scroll-Driven Radial Photo Arch & Snow Vanish Showcase */}
      <MissionArchShowcase />

      {/* B2. FULL-SCREEN SCROLL-DRIVEN ARC CARD CAROUSEL */}
      <section aria-label="Ten World Initiative visual showcase">
        <ArcCardCarousel
          items={MISSION_ARC_ITEMS}
          height="100svh"
          scrollPerCard={0.55}
          step={14}
          radius={14}
          caption={true}
          loop={false}
          ariaLabel="Ten World Initiative mission card wheel"
        />
      </section>

      {/* 3. THE DIGITAL DIVIDE — Minimal Text, Visual Clarity */}
      <section
        id="digital-divide-section"
        className="py-20 sm:py-28 bg-[#F5F8FC] border-y border-[#183B63]/6"
      >
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center text-center gap-4">
              <SectionHeader
                kicker="The Digital Divide"
                title="Talent Is Everywhere. Access Isn't."
                description="Four structural gaps keep underserved classrooms offline."
                align="center"
              />
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#64748B]">
                Inspect Each Barrier
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {CHALLENGES.map((item) => {
                  const selected = item.id === activeChallenge.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveChallengeId(item.id)}
                      aria-pressed={selected}
                      className={`group w-full text-left rounded-2xl px-5 py-4 transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer border ${
                        selected
                          ? 'bg-[#183B63] text-white border-[#183B63] shadow-[0_14px_30px_-10px_rgba(24,59,99,0.3)]'
                          : 'bg-white text-[#183B63] border-[#183B63]/8 hover:border-[#183B63]/25'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums ${
                            selected ? 'text-[#C9A34A]' : 'text-[#64748B]'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span className="text-[15px] font-medium truncate">{item.title}</span>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          selected
                            ? 'text-[#A9D4F5] translate-x-0.5'
                            : 'text-[#64748B]/50 group-hover:translate-x-1'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                <EditorialImage
                  src={SITE_IMAGES.ruralClassroom.src}
                  alt={SITE_IMAGES.ruralClassroom.alt}
                  aspectClass="aspect-[16/9]"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/85 via-[#102B49]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white text-center">
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                        Barrier {activeChallenge.index}
                      </span>
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                      <span className="text-[11px] font-medium text-[#A9D4F5]">
                        {activeChallenge.implication}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
                      {activeChallenge.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#EAF4FC]/90 max-w-xl mx-auto">
                      {activeChallenge.summary}
                    </p>
                  </div>
                </EditorialImage>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. OUR SOLUTION — Four Pillars + Structured Programmes Bento Collage & Dark 2x2 Grid */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <SectionHeader
                kicker="Our Solution"
                title="Four Integrated Pillars That Make Access Last."
                description="We combine hardware procurement, digital skills, institutional partnerships, and continuing support into one operating system."
                align="center"
              />
              <div className="mt-7">
                <IOSButton to="/solutions" variant="pale-blue">
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="h-4 w-4" />
                </IOSButton>
              </div>
            </div>

            <div className="mt-12 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                <div className="sm:col-span-7 rounded-3xl bg-[#F5F8FC] p-7 sm:p-8 border border-[#183B63]/8 text-center flex flex-col items-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#C9A34A] tabular-nums">
                      01.
                    </span>
                    <Layers className="h-5 w-5 text-[#183B63]/65" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#183B63]">Technology Access</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#64748B] max-w-lg">
                    Customised classroom computers, offline content libraries, and resilient campus
                    networking tailored to real budgets.
                  </p>
                </div>

                <div className="sm:col-span-5 rounded-3xl bg-[#EAF4FC] p-7 sm:p-8 border border-[#A9D4F5]/50 text-center flex flex-col items-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#183B63] tabular-nums">
                      02.
                    </span>
                    <GraduationCap className="h-5 w-5 text-[#183B63]" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#183B63]">Digital Skills</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#172B43]/80 max-w-md">
                    Hands-on educator workshops and student fluency programmes ensuring confident
                    daily adoption.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                <div className="sm:col-span-5 rounded-3xl bg-[#183B63] text-white p-7 sm:p-8 shadow-[0_20px_44px_-14px_rgba(24,59,99,0.3)] text-center flex flex-col items-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#C9A34A] tabular-nums">
                      03.
                    </span>
                    <Users className="h-5 w-5 text-[#A9D4F5]" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">Partnerships</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#A9D4F5]/90 max-w-md">
                    Blending corporate sponsors, foundations, technology OEMs, and community
                    leadership around shared school access.
                  </p>
                </div>

                <div className="sm:col-span-7 rounded-3xl bg-[#FFFFFF] p-7 sm:p-8 border border-[#183B63]/12 shadow-[0_12px_32px_-12px_rgba(24,59,99,0.08)] text-center flex flex-col items-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#C9A34A] tabular-nums">
                      04.
                    </span>
                    <Wrench className="h-5 w-5 text-[#183B63]/65" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#183B63]">
                    Continuing Support
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#64748B] max-w-lg">
                    Ongoing hardware servicing, spare-parts logistics, and preventative maintenance
                    protecting uptime year after year.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. HOW IT WORKS — 4 Interactive Execution Steps */}
      <section className="py-20 sm:py-28 bg-[#F5F8FC] border-y border-[#183B63]/6">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            {/* Notch-Card Header — Earth globe nestled in a semicircular cutout */}
            <div className="relative mt-16 sm:mt-20">
              <div className="relative overflow-hidden rounded-[2.25rem] sm:rounded-[2.75rem] bg-[#183B63] px-6 sm:px-10 pt-36 sm:pt-44 pb-12 sm:pb-16 text-center shadow-[0_40px_90px_-40px_rgba(16,43,73,0.55)]">
                {/* Semicircular Notch — a section-bg circle centred on the card's top edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[110px] sm:-top-[140px] h-[220px] w-[220px] sm:h-[280px] sm:w-[280px] rounded-full bg-[#F5F8FC]"
                />
                {/* Soft Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-10 h-64 w-64 rounded-full bg-[#A9D4F5]/10 blur-[80px]"
                />

                <div className="relative z-10 mx-auto max-w-3xl">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A34A]">
                    How It Works
                  </span>
                  <h2 className="mt-4 font-[family-name:var(--font-display)] text-[1.7rem] sm:text-[2.35rem] font-bold uppercase leading-[1.14] tracking-[0.005em] text-white text-balance">
                    From School Reality to Connected Classroom in Four Steps.
                  </h2>
                  <p className="mt-5 text-sm sm:text-[15px] leading-[1.75] text-[#A9D4F5]/85 max-w-2xl mx-auto">
                    Click each stage to see how we discover needs, tailor hardware &amp; training,
                    align funding, and sustain performance.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('how-it-works-steps')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 hover:bg-white/12 px-7 py-3 min-h-[44px] text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap"
                    >
                      <span>Explore the Process</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A9D4F5]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Earth Globe Nestled In The Notch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 z-20 h-[190px] w-[190px] sm:h-[240px] sm:w-[240px] -translate-x-1/2 -translate-y-1/2"
              >
                <img
                  src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=photorealistic%20planet%20Earth%20globe%20seen%20from%20space%2C%20vivid%20blue%20oceans%20and%20green%20continents%20with%20soft%20white%20cloud%20swirls%2C%20centered%20and%20filling%20the%20frame%2C%20plain%20pure%20white%20background%2C%20soft%20studio%20lighting%2C%20highly%20detailed%203d%20render&image_size=square_hd"
                  alt=""
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover scale-[1.06] drop-shadow-[0_28px_46px_rgba(16,43,73,0.5)]"
                />
              </div>
            </div>

            <div
              id="how-it-works-steps"
              className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center scroll-mt-28"
            >
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {HOW_IT_WORKS_STEPS.map((stepItem) => {
                  const isActive = stepItem.id === activeStep.id;
                  return (
                    <button
                      key={stepItem.id}
                      type="button"
                      onClick={() => setActiveStepId(stepItem.id)}
                      className={`group text-center rounded-3xl p-6 transition-all duration-200 cursor-pointer border ${
                        isActive
                          ? 'bg-white border-[#C9A34A] shadow-[0_20px_40px_-14px_rgba(24,59,99,0.14)]'
                          : 'bg-white/65 border-[#183B63]/10 hover:bg-white hover:border-[#183B63]/25'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2.5">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#C9A34A] tabular-nums">
                          Step {stepItem.step}
                        </span>
                        <span aria-hidden="true" className="text-[#183B63]/25">
                          ·
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
                          {stepItem.role}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-[#183B63] group-hover:text-[#102B49]">
                        {stepItem.label}
                      </h3>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-5">
                <GlassSurface variant="navy" className="p-8 sm:p-10 text-center">
                  <span className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Stage {activeStep.step}</span>
                  </span>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-white">
                    {activeStep.label}
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-[1.72] text-[#A9D4F5]/90">
                    {activeStep.description}
                  </p>
                  <div className="mt-6 pt-5 border-t border-white/15">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                      Direct Output
                    </span>
                    <p className="mt-1.5 text-sm font-medium text-white">{activeStep.deliverable}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <IOSButton
                      onClick={() =>
                        openActionModal({
                          audience: activeStep.id === 'funding' ? 'funders' : 'schools',
                          intent:
                            activeStep.id === 'funding'
                              ? 'Institutional Funding & Sponsorship'
                              : 'School Technology Application',
                        })
                      }
                      variant="gold"
                      size="sm"
                    >
                      <span>Start Step {activeStep.step}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </IOSButton>
                    <IOSButton to="/solutions" variant="glass" size="sm">
                      <span>See Solutions</span>
                    </IOSButton>
                  </div>
                </GlassSurface>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bento Gallery Showcase — Structured Programmes Built for Real Schools */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center justify-center gap-2.5">
                <span className="inline-flex items-center" aria-hidden="true">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#C9A34A]" />
                  <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#102B49] ring-2 ring-white" />
                </span>
                <span className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#64748B]">
                  Solution Architecture
                </span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[#102B49] text-balance">
                Structured Programmes Built
                <br className="hidden sm:inline" /> for Real Schools.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5 grid grid-cols-12 grid-rows-2 gap-3.5 min-h-[380px] sm:min-h-[430px]">
                <div className="col-span-6 row-span-2 relative overflow-hidden rounded-[1.5rem] bg-[#EAF4FC] border border-[#183B63]/10">
                  <img
                    src={SITE_IMAGES.teacherGuidance.src}
                    alt={SITE_IMAGES.teacherGuidance.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale contrast-110"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 36"
                    className="pointer-events-none absolute bottom-3 left-2.5 h-8 w-8 text-[#C9A34A] drop-shadow-sm"
                    fill="currentColor"
                  >
                    <path d="M18 0 C19.5 11.5 24.5 16.5 36 18 C24.5 19.5 19.5 24.5 18 36 C16.5 24.5 11.5 19.5 0 18 C11.5 16.5 16.5 11.5 18 0 Z" />
                  </svg>
                </div>

                <div className="col-span-6 row-span-1 overflow-hidden rounded-[1.5rem] bg-[#EAF4FC] border border-[#183B63]/10">
                  <img
                    src={SITE_IMAGES.collaborativeStem.src}
                    alt={SITE_IMAGES.collaborativeStem.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale contrast-110"
                  />
                </div>

                <div className="col-span-6 row-span-1 relative overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-gradient-to-b from-[#EAF4FC] to-[#A9D4F5]/75 border border-[#A9D4F5]/65 flex items-center justify-center p-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 140"
                    className="h-full w-auto max-h-[165px]"
                    fill="none"
                  >
                    <path
                      d="M60 8 C 86 18, 34 34, 60 48 C 86 62, 34 78, 60 92 C 86 106, 34 122, 60 134"
                      stroke="#102B49"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <circle cx="69" cy="39" r="5" fill="#102B49" />
                    <circle cx="51" cy="84" r="5" fill="#C9A34A" stroke="#102B49" strokeWidth="2" />
                    <circle cx="60" cy="134" r="4" fill="#102B49" />
                  </svg>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-[1.75rem] bg-[#102B49] text-white overflow-hidden border border-[#183B63] shadow-[0_26px_56px_-16px_rgba(16,43,73,0.3)] grid grid-cols-1 sm:grid-cols-2">
                {[
                  {
                    icon: Cpu,
                    title: 'Classroom Packages',
                    body: 'Customised student laptop sets, offline-ready content servers, and charging infrastructure built for school budgets.',
                    cellClass: 'bg-[#102B49] border-b border-white/10 sm:border-r',
                  },
                  {
                    icon: GraduationCap,
                    title: 'Educator Enablement',
                    body: 'Structured teacher digital-skills training and peer coaching so devices improve everyday classroom instruction.',
                    cellClass: 'bg-[#143459] border-b border-white/10',
                  },
                  {
                    icon: Network,
                    title: 'Campus Readiness',
                    body: 'Pre-deployment diagnostics covering local campus networking, solar power resilience, and safe storage.',
                    cellClass: 'bg-[#143459] border-b sm:border-b-0 border-white/10 sm:border-r',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Continuing Support',
                    body: 'Scheduled servicing, remote diagnostics, and accountable maintenance keeping every lab operational across terms.',
                    cellClass: 'bg-[#102B49]',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      to="/solutions"
                      className={`group relative p-7 sm:p-8 flex flex-col items-center justify-center text-center transition-colors duration-200 hover:bg-[#183B63] ${item.cellClass}`}
                    >
                      <ArrowUpRight className="absolute top-6 right-6 h-4 w-4 text-white/30 group-hover:text-[#A9D4F5] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C9A34A] text-[#102B49] shadow-[0_6px_16px_-4px_rgba(201,163,74,0.45)] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 text-[17px] font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-[13px] leading-[1.65] text-[#A9D4F5]/80">
                        {item.body}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. TECHNOLOGY ACCESS FEATURE — Interactive Package Preview + Apply CTA */}
      <section className="py-20 sm:py-28 bg-[#F5F8FC] border-t border-[#183B63]/8">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                Technology Access Feature
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#183B63] leading-tight text-balance">
                Preview Classroom Technology Packages.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#64748B]">
                Select a turnkey tier below to preview included hardware, offline learning tools,
                and support coverage—then start your school application in seconds.
              </p>

              {/* Interactive Option Selector Pills */}
              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {TECH_PREVIEW_OPTIONS.map((opt) => {
                  const active = opt.id === activeTechOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setActiveTechOptionId(opt.id)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#183B63] text-white border-[#183B63] shadow-sm'
                          : 'bg-white text-[#183B63] border-[#183B63]/15 hover:border-[#183B63]/40'
                      }`}
                    >
                      {opt.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <GlassSurface variant="light" className="p-7 sm:p-8 text-center">
                  <div className="border-b border-[#183B63]/10 pb-4">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#C9A34A]">
                      {activeTechOption.scale}
                    </span>
                    <h3 className="mt-1.5 text-xl font-semibold text-[#183B63]">
                      {activeTechOption.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-[#64748B] max-w-md mx-auto">
                    {activeTechOption.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {activeTechOption.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center justify-center gap-2.5 text-sm text-[#172B43]"
                      >
                        <Check className="h-4 w-4 text-[#C9A34A] shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-[#183B63]/10 flex flex-wrap justify-center gap-3">
                    <IOSButton
                      onClick={() =>
                        openActionModal({
                          audience: 'schools',
                          intent: 'School Technology Application',
                        })
                      }
                      variant="navy"
                      size="sm"
                    >
                      <span>Apply for Technology</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A9D4F5]" />
                    </IOSButton>
                    <IOSButton to="/solutions" variant="pale-blue" size="sm">
                      <span>Full Package Specs</span>
                    </IOSButton>
                  </div>
                </GlassSurface>
              </div>

              <div className="lg:col-span-6">
                <EditorialImage
                  src={SITE_IMAGES.hardwareLab.src}
                  alt={SITE_IMAGES.hardwareLab.alt}
                  caption={SITE_IMAGES.hardwareLab.caption}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. DIGITAL SKILLS FEATURE — Editorial Collage + Interactive Strip */}
      <section className="relative overflow-hidden bg-[#F9FBFE] pt-20 sm:pt-24 border-t border-[#183B63]/8">
        {/* Subtle Decorative Micro-Dot Clusters (top-center & bottom-left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 60"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 h-12 w-40 text-[#183B63]/14"
          fill="currentColor"
        >
          {[
            [18, 12], [36, 8], [54, 16], [72, 10], [90, 22], [108, 12], [126, 18], [144, 9],
            [28, 30], [48, 28], [66, 36], [86, 34], [104, 30], [122, 38], [140, 28],
            [42, 48], [62, 50], [82, 48], [102, 52], [118, 46],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="1.6" />
          ))}
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 180 60"
          className="pointer-events-none hidden md:block absolute bottom-20 left-[12%] h-12 w-40 text-[#183B63]/14"
          fill="currentColor"
        >
          {[
            [16, 14], [34, 22], [52, 12], [72, 24], [92, 16], [112, 26], [132, 14],
            [24, 38], [44, 42], [64, 36], [84, 46], [104, 38], [124, 44],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="1.6" />
          ))}
        </svg>

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 pb-16 sm:pb-20">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center mb-12">
              <div className="inline-flex items-center justify-center gap-2.5">
                <span className="inline-flex items-center" aria-hidden="true">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#C9A34A]" />
                  <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#102B49] ring-2 ring-[#F9FBFE]" />
                </span>
                <span className="text-[13px] font-medium tracking-[0.02em] text-[#183B63]">
                  Digital Skills Training
                </span>
              </div>

              <h2 className="mt-4 text-[2.25rem] sm:text-[3rem] lg:text-[3.35rem] font-semibold leading-[1.09] tracking-[-0.03em] text-[#102B49] text-balance">
                Empowering Educators and Learners With Real Fluency.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Centered Active Track Copy, Primary CTA & Link */}
              <div className="lg:col-span-6 lg:pr-4 flex flex-col items-center text-center">
                <div className="max-w-lg rounded-3xl bg-white/80 backdrop-blur-md border border-[#183B63]/10 p-7 sm:p-8 shadow-[0_14px_34px_-14px_rgba(24,59,99,0.1)]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9A34A]">
                    {activeTraining.audience}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold text-[#102B49]">
                    {activeTraining.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.68] text-[#64748B]">
                    {activeTraining.detail}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        openActionModal({
                          audience: 'schools',
                          intent: 'Digital Skills Training Request',
                        })
                      }
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#102B49] px-7 py-3.5 min-h-[46px] text-[14px] font-medium text-white shadow-[0_14px_28px_-8px_rgba(16,43,73,0.4)] hover:bg-[#183B63] transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Request Training</span>
                      <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate('/solutions', { hash: 'digital-skills-training' })}
                      className="text-[14px] font-medium text-[#102B49] underline decoration-[#183B63]/25 underline-offset-4 hover:decoration-[#C9A34A] hover:text-[#183B63] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
                    >
                      Training Programmes
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Layered Monochrome Photo Collage + Rotating Stamp Seal + Gold Sparkles */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[540px] flex items-center justify-center gap-3 sm:gap-4 py-4">
                  {/* Left Vertical Monochrome Frame */}
                  <div className="relative w-[36%] shrink-0 self-center mt-10">
                    <div className="aspect-[3/4.1] overflow-hidden rounded-[1.4rem] sm:rounded-[1.75rem] bg-[#EAF4FC] shadow-[0_20px_44px_-16px_rgba(16,43,73,0.2)] border border-[#183B63]/8">
                      <img
                        src={SITE_IMAGES.collaborativeStem.src}
                        alt={SITE_IMAGES.collaborativeStem.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover grayscale contrast-[1.08]"
                      />
                    </div>

                    {/* Circular Scalloped Navy & Gold Stamp Seal */}
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-6 -left-6 sm:-bottom-7 sm:-left-7 z-20 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#102B49] shadow-[0_14px_30px_-8px_rgba(16,43,73,0.45)] ring-4 ring-[#F9FBFE]"
                    >
                      <svg viewBox="0 0 100 100" className="h-full w-full">
                        <defs>
                          <path
                            id="skillsSealPath"
                            d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                          />
                        </defs>
                        <circle
                          cx="50"
                          cy="50"
                          r="46"
                          fill="none"
                          stroke="#C9A34A"
                          strokeWidth="1.5"
                          strokeDasharray="3 4"
                        />
                        <text
                          fill="#FFFFFF"
                          fontSize="7.4"
                          fontWeight="600"
                          letterSpacing="2.2"
                        >
                          <textPath href="#skillsSealPath">
                            DIGITAL FLUENCY • TEN WORLD •
                          </textPath>
                        </text>
                        <circle cx="50" cy="50" r="14" fill="#C9A34A" />
                        <path
                          d="M45 50h10m-3.5-3.5L55 50l-3.5 3.5"
                          stroke="#102B49"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Right 3-Slice Stacked Monochrome Collage with Soft Curved Outer Contours */}
                  <div className="relative w-[62%] flex flex-col gap-2.5 sm:gap-3">
                    <div className="h-[108px] sm:h-[132px] w-[92%] overflow-hidden rounded-tl-[1.5rem] rounded-tr-[3rem] rounded-br-[1.25rem] rounded-bl-[1.25rem] bg-[#EAF4FC] shadow-[0_14px_30px_-14px_rgba(16,43,73,0.18)] border border-[#183B63]/8">
                      <img
                        src={SITE_IMAGES.teacherGuidance.src}
                        alt={SITE_IMAGES.teacherGuidance.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
                      />
                    </div>

                    <div className="h-[108px] sm:h-[132px] w-full translate-x-2 sm:translate-x-3 overflow-hidden rounded-[1.5rem] rounded-r-[2.5rem] bg-[#EAF4FC] shadow-[0_16px_34px_-14px_rgba(16,43,73,0.2)] border border-[#183B63]/8">
                      <img
                        src={SITE_IMAGES.classroomEngagement.src}
                        alt={SITE_IMAGES.classroomEngagement.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center grayscale contrast-[1.08]"
                      />
                    </div>

                    <div className="h-[108px] sm:h-[132px] w-[92%] overflow-hidden rounded-tl-[1.25rem] rounded-tr-[1.25rem] rounded-br-[3rem] rounded-bl-[1.5rem] bg-[#EAF4FC] shadow-[0_14px_30px_-14px_rgba(16,43,73,0.18)] border border-[#183B63]/8">
                      <img
                        src={SITE_IMAGES.heroClassroom.src}
                        alt={SITE_IMAGES.heroClassroom.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-bottom grayscale contrast-[1.08]"
                      />
                    </div>

                    {/* Twin 4-Point Champagne Gold Sparkles at Bottom Right */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 64 56"
                      className="pointer-events-none absolute -bottom-2 -right-1 sm:bottom-1 sm:right-2 h-12 w-14 text-[#C9A34A] drop-shadow-sm z-20"
                      fill="currentColor"
                    >
                      <path d="M40 8 C41.5 21 47 26.5 60 28 C47 29.5 41.5 35 40 48 C38.5 35 33 29.5 20 28 C33 26.5 38.5 21 40 8 Z" />
                      <path d="M13 28 C14 35 17 38 24 39 C17 40 14 43 13 50 C12 43 9 40 2 39 C9 38 12 35 13 28 Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Interactive Deep Navy Focus Strip */}
        <div className="bg-[#102B49] border-t border-white/10">
          <div className="mx-auto max-w-[1340px] px-5 sm:px-8 overflow-x-auto">
            <div
              role="tablist"
              aria-label="Digital skills training focus areas"
              className="flex items-center justify-start lg:justify-between gap-6 sm:gap-8 py-4 sm:py-5 min-w-max lg:min-w-0"
            >
              {TRAINING_TRACKS.map((track, idx) => {
                const selected = track.id === activeTraining.id;
                return (
                  <React.Fragment key={track.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTrainingId(track.id)}
                      className={`text-[14px] sm:text-[16px] font-medium tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 ${
                        selected
                          ? 'text-[#C9A34A]'
                          : 'text-white/90 hover:text-[#A9D4F5]'
                      }`}
                    >
                      {track.title}
                    </button>
                    {idx < TRAINING_TRACKS.length - 1 && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 shrink-0 text-[#C9A34A]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <line x1="12" y1="2" x2="12" y2="22" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <line x1="4.9" y1="4.9" x2="19.1" y2="19.1" />
                        <line x1="19.1" y1="4.9" x2="4.9" y2="19.1" />
                      </svg>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FUNDING & PARTNERSHIPS — Organic Two-Panel Participation Engine */}
      <section className="py-20 sm:py-28 bg-[#F5F8FC] border-y border-[#183B63]/6">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="relative grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[2rem] shadow-[0_28px_70px_-30px_rgba(16,43,73,0.4)]">
              {/* Left — Organic Image Panel */}
              <div className="relative min-h-[300px] sm:min-h-[420px] bg-[#EAF4FC]">
                {/* Organic Accent Blob */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[86%] -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] rounded-[48%_52%_42%_58%/54%_46%_56%_44%] bg-[#A9D4F5]/70"
                />
                {/* Framed Photograph */}
                <div className="absolute inset-5 sm:inset-8 overflow-hidden rounded-[1.75rem] shadow-[0_22px_46px_-18px_rgba(16,43,73,0.42)]">
                  <img
                    src={SITE_IMAGES.institutionalPartners.src}
                    alt={SITE_IMAGES.institutionalPartners.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Circular Photo Badge */}
                <div className="absolute bottom-6 left-6 z-20 h-16 w-16 overflow-hidden rounded-full ring-4 ring-[#EAF4FC] shadow-[0_14px_30px_-10px_rgba(16,43,73,0.45)] sm:bottom-8 sm:left-8 sm:h-20 sm:w-20">
                  <img
                    src={SITE_IMAGES.teacherGuidance.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Right — Solid Content Panel */}
              <div className="relative flex flex-col justify-center bg-[#183B63] px-7 py-11 sm:px-12 sm:py-14 text-white">
                {/* Soft Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#A9D4F5]/12 blur-[70px]"
                />

                {/* Curved Seam Between The Two Panels */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 60 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-y-0 -left-px hidden h-full w-12 text-[#F5F8FC] lg:block"
                  fill="currentColor"
                >
                  <path d="M0 0 H34 C-6 26, -6 74, 34 100 H0 Z" />
                </svg>

                <div className="relative z-10 max-w-xl">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A34A]">
                    Funding &amp; Partnerships
                  </span>
                  <h2 className="mt-4 text-[1.75rem] sm:text-[2.15rem] font-semibold leading-[1.14] tracking-[-0.02em] text-white text-balance">
                    Join the Capital &amp; Partnership Network.
                  </h2>
                  <div className="mt-5 h-px w-full bg-white/15" />
                  <p className="mt-5 text-sm sm:text-[15px] leading-[1.72] text-[#DCE8F5]/90">
                    Whether your organisation underwrites multi-school infrastructure or you
                    personally wish to sponsor equipment, participation is transparent and direct.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openActionModal({
                          audience: 'funders',
                          intent: 'Institutional Funding & Sponsorship',
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#EAF4FC] px-6 py-3 min-h-[44px] text-[12px] font-bold uppercase tracking-[0.1em] text-[#102B49] shadow-[0_14px_28px_-10px_rgba(0,0,0,0.5)] transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap"
                    >
                      <Wallet className="h-4 w-4" />
                      <span>Fund Access</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openActionModal({
                          audience: 'individuals',
                          intent: 'Equipment Donation & Project Support',
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/30 px-6 py-3 min-h-[44px] text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap"
                    >
                      <HeartHandshake className="h-4 w-4 text-[#C9A34A]" />
                      <span>Support or Donate</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-[#102B49] px-7 py-16 sm:px-14 sm:py-20 text-white shadow-[0_32px_70px_-16px_rgba(16,43,73,0.38)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#A9D4F5]/12 blur-[80px]"
              />
              <div className="relative mx-auto max-w-3xl text-center">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  Start Participating Today
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.1] tracking-[-0.025em] text-white text-balance">
                  Bring Sustainable Technology to More Classrooms.
                </h2>
                <p className="mt-5 text-[16px] sm:text-lg leading-[1.7] text-[#A9D4F5]/85 max-w-2xl mx-auto">
                  Apply for classroom equipment, request teacher digital-skills training, or fund
                  technology access starting in Zimbabwe.
                </p>

                <div className="mt-9 flex flex-wrap justify-center gap-4">
                  <IOSButton
                    onClick={() =>
                      openActionModal({
                        audience: 'schools',
                        intent: 'School Technology Application',
                      })
                    }
                    variant="gold"
                    size="lg"
                  >
                    <span>Get Technology</span>
                    <ArrowRight className="h-4 w-4" />
                  </IOSButton>
                  <IOSButton
                    onClick={() =>
                      openActionModal({
                        audience: 'funders',
                        intent: 'Institutional Funding & Sponsorship',
                      })
                    }
                    variant="glass"
                    size="lg"
                  >
                    <span>Fund Access</span>
                    <ArrowUpRight className="h-4 w-4" />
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
