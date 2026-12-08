import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Globe, Scale } from 'lucide-react';
import { ApertureCarousel, type Slide } from '../components/ui/aperture-carousel';
import {
  EditorialImage,
  GlassSurface,
  IOSButton,
  Reveal,
  SectionHeader,
} from '../components/ui/Primitives';
import { ORGANISATION, SITE_IMAGES } from '../data/siteContent';
import { useRouter } from '../lib/router';

const ABOUT_SLIDES: Slide[] = [
  {
    image: SITE_IMAGES.heroClassroom.src,
    alt: SITE_IMAGES.heroClassroom.alt,
    title: 'About Ten World Initiative',
    caption:
      'A Zimbabwe-founded, Africa-focused social enterprise uniting philanthropic purpose with durable school infrastructure.',
  },
  {
    image: SITE_IMAGES.ruralClassroom.src,
    alt: SITE_IMAGES.ruralClassroom.alt,
    title: 'From Munyoro Secondary School',
    caption:
      'Born from a practical question: what becomes possible when digital access expands from one campus to ten schools?',
  },
  {
    image: SITE_IMAGES.teacherGuidance.src,
    alt: SITE_IMAGES.teacherGuidance.alt,
    title: 'Educator-Led Digital Inclusion',
    caption:
      'Practical teacher coaching and daily classroom enablement sit at the centre of every school partnership.',
  },
  {
    image: SITE_IMAGES.hardwareLab.src,
    alt: SITE_IMAGES.hardwareLab.alt,
    title: 'Built for Real Classroom Conditions',
    caption:
      'Education-grade devices, resilient local networking, and continuing technical stewardship structured for long-term uptime.',
  },
  {
    image: SITE_IMAGES.collaborativeStem.src,
    alt: SITE_IMAGES.collaborativeStem.alt,
    title: 'Philanthropic Purpose. Sustainable Engine.',
    caption:
      'Combining institutional co-funding with structured, school-friendly payment arrangements designed to endure.',
  },
  {
    image: SITE_IMAGES.institutionalPartners.src,
    alt: SITE_IMAGES.institutionalPartners.alt,
    title: '1,000,000 People by 2035',
    caption:
      'Our long-term continental ambition—connecting underserved schools across Zimbabwe and Africa to the digital world.',
  },
];

const VALUES = [
  {
    num: '01',
    title: 'Equity of Access',
    body: 'Geography or household income should never dictate whether a learner touches a computer before adulthood. We prioritise underserved communities first.',
  },
  {
    num: '02',
    title: 'Long-Term Stewardship',
    body: 'Technology in schools succeeds only when supported over years, not weeks. Maintenance, training, and parts planning sit at the centre of every deployment.',
  },
  {
    num: '03',
    title: 'Educational Dignity',
    body: 'Learners and educators deserve dependable, classroom-ready tools—not discarded hardware that creates frustration and downtime.',
  },
  {
    num: '04',
    title: 'Financial Realism',
    body: 'By blending institutional capital with structured, school-friendly payment arrangements, our model is designed to scale responsibly without perpetual fragility.',
  },
  {
    num: '05',
    title: 'Institutional Integrity',
    body: 'We publish clear ambitions, distinguish targets from verified outcomes, and maintain rigorous accountability to partner schools and funders alike.',
  },
];

export function AboutPage() {
  const { openActionModal } = useRouter();
  const [selectedValueIndex, setSelectedValueIndex] = useState(0);

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. DISTINCTIVE ABOUT HERO — Full-Bleed Aperture Iris Carousel */}
      <section
        aria-label="About Ten World Initiative Visual Overview"
        className="-mt-[74px] sm:-mt-[84px]"
      >
        <ApertureCarousel
          slides={ABOUT_SLIDES}
          height="100svh"
          autoplay={6200}
          duration={900}
          ink="#FFFFFF"
          accent="#C9A34A"
          eyebrow="About Ten World Initiative · Institutional Profile"
          ariaLabel="Ten World Initiative institutional story carousel"
          align="center"
          action={
            <IOSButton
              onClick={() =>
                openActionModal({
                  audience: 'schools',
                  intent: 'School Technology Application',
                })
              }
              variant="navy"
              size="lg"
            >
              <span>Get Technology</span>
              <ArrowRight className="h-4 w-4 text-[#A9D4F5]" />
            </IOSButton>
          }
        />
      </section>

      {/* 2. WHO WE ARE — Institutional Identity & Asymmetric Essay */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-[#F5F8FC] via-[#FFFFFF] to-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end pb-14 border-b border-[#183B63]/10">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  <span>About Ten World Initiative</span>
                  <span aria-hidden="true" className="text-[#183B63]/25">/</span>
                  <span className="text-[#183B63]/70">Institutional Profile</span>
                </div>
                <h1 className="mt-4 text-[2.2rem] sm:text-[3.1rem] lg:text-[3.6rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#183B63]">
                  A Zimbabwe-Founded Social Enterprise Built for Continental Scale.
                </h1>
                <p className="mt-5 text-lg sm:text-[18.5px] leading-[1.7] text-[#64748B] max-w-2xl">
                  {ORGANISATION.originSummary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <GlassSurface variant="light" className="p-6">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                    Institutional Identity
                  </span>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div className="border-b border-[#183B63]/10 pb-3">
                      <dt className="text-xs text-[#64748B]">Founding Origin</dt>
                      <dd className="mt-0.5 font-semibold text-[#183B63]">Zimbabwe</dd>
                    </div>
                    <div className="border-b border-[#183B63]/10 pb-3">
                      <dt className="text-xs text-[#64748B]">Geographic Horizon</dt>
                      <dd className="mt-0.5 font-semibold text-[#183B63]">Africa-Focused</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">2035 Ambition</dt>
                      <dd className="mt-0.5 font-semibold text-[#183B63] tabular-nums">
                        1,000,000 People
                      </dd>
                    </div>
                  </dl>
                </GlassSurface>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  01. Who We Are
                </span>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#183B63]">
                  Purpose-Led. Systemically Structured.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                  Designed to bridge the gap between charitable goodwill and durable school
                  operations.
                </p>
              </div>

              <div className="lg:col-span-8 lg:pl-10 lg:border-l border-[#183B63]/10 space-y-6 text-[16.5px] leading-[1.8] text-[#172B43]/85 max-w-3xl">
                <p>
                  Ten World Initiative is a technology-driven social enterprise founded in Zimbabwe
                  with a focused mandate: ensuring that underserved schools across Africa are not
                  left outside the digital economy.
                </p>
                <p>
                  Too often, rural and peri-urban schools receive fragmented attention—isolated
                  hardware donations with no funding continuity, no teacher enablement, and no
                  technical support when systems fail. We exist to replace short-lived interventions
                  with dependable, school-centred infrastructure and ongoing capability building.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR STORY & 4. THE IDEA THAT STARTED THE INITIATIVE */}
      <section className="py-20 sm:py-28 bg-[#F5F8FC] border-y border-[#183B63]/6">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  02. Our Story & Founding Spark
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#183B63]">
                  From Munyoro Secondary School to Ten Schools—and Beyond.
                </h2>
                <div className="mt-6 space-y-5 text-[16px] leading-[1.78] text-[#172B43]/85">
                  <p>
                    The idea behind Ten World Initiative began with a clear, practical question:
                    what becomes possible when access to technology is intentionally extended beyond
                    a single campus?
                  </p>
                  <p>
                    Starting from the vision of extending technology access from{' '}
                    <strong className="font-semibold text-[#183B63]">
                      Munyoro Secondary School
                    </strong>{' '}
                    to ten schools, the initiative grew into a broader continental thesis—connecting
                    ten schools first, and ultimately connecting schools across Africa to the wider
                    digital world.
                  </p>
                  <p className="text-[#64748B]">
                    That founding principle remains embedded in our name and architecture today:
                    practical beginnings in Zimbabwe, structured for disciplined multi-school
                    multiplication.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <GlassSurface variant="blue" className="p-8 sm:p-10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183B63]/70">
                    The Founding Progression
                  </span>
                  <div className="mt-7 space-y-7">
                    {[
                      {
                        step: 'Stage I',
                        title: 'Munyoro Secondary School',
                        desc: 'The local reference point where the imperative for reliable, school-wide digital access took shape.',
                      },
                      {
                        step: 'Stage II',
                        title: 'Extending Access to Ten Schools',
                        desc: 'Expanding a single school’s opportunity into a shared, repeatable ten-school collaboration model.',
                      },
                      {
                        step: 'Stage III',
                        title: 'Connecting More Schools to the World',
                        desc: 'Scaling across Zimbabwe and Africa through institutional partnerships toward one million learners by 2035.',
                      },
                    ].map((stage, idx) => (
                      <div
                        key={stage.step}
                        className={`flex gap-5 ${
                          idx !== 2 ? 'pb-6 border-b border-[#183B63]/10' : ''
                        }`}
                      >
                        <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C9A34A] shrink-0 pt-1">
                          {stage.step}
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-[#183B63]">{stage.title}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassSurface>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. WHY DIGITAL INCLUSION MATTERS — Full-Width Photographic Break */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-12">
              <div className="lg:col-span-7">
                <SectionHeader
                  kicker="03. Why Digital Inclusion Matters"
                  title="Digital Literacy Is Foundational Infrastructure."
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15.5px] leading-[1.7] text-[#64748B]">
                  In the decades ahead, participation in science, commerce, civic life, and skilled
                  work will depend on fluency with digital tools. Closing the classroom gap today
                  determines who gets to shape tomorrow.
                </p>
              </div>
            </div>

            <EditorialImage
              src={SITE_IMAGES.ruralClassroom.src}
              alt={SITE_IMAGES.ruralClassroom.alt}
              caption={SITE_IMAGES.ruralClassroom.caption}
              aspectClass="aspect-[16/8]"
            />
          </Reveal>
        </div>
      </section>

      {/* 6. OUR VISION & 7. OUR MISSION — Dual Contrast Panels */}
      <section className="py-12 sm:py-20 bg-[#F5F8FC]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Vision */}
              <div className="rounded-[2rem] bg-[#FFFFFF] p-9 sm:p-12 border border-[#183B63]/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#183B63]/10 pb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                      04. Our Vision
                    </span>
                    <Globe className="h-5 w-5 text-[#183B63]/65" />
                  </div>
                  <h2 className="mt-7 text-2xl sm:text-3xl font-semibold leading-[1.3] text-[#183B63]">
                    {ORGANISATION.vision}
                  </h2>
                </div>
                <p className="mt-8 text-sm text-[#64748B]">
                  Universal digital opportunity regardless of geography or circumstance.
                </p>
              </div>

              {/* Mission */}
              <div className="rounded-[2rem] bg-[#183B63] text-white p-9 sm:p-12 shadow-[0_24px_54px_-16px_rgba(24,59,99,0.3)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                      05. Our Mission
                    </span>
                    <Compass className="h-5 w-5 text-[#A9D4F5]" />
                  </div>
                  <h2 className="mt-7 text-2xl sm:text-[1.7rem] font-semibold leading-[1.35] text-white">
                    {ORGANISATION.mission}
                  </h2>
                </div>
                <p className="mt-8 text-sm text-[#A9D4F5]/85">
                  Beginning with underserved schools and communities in Zimbabwe.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. OUR VALUES — Interactive Typographic Index */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              kicker="06. Our Values"
              title="Principles That Govern Every Decision."
              description="Our institutional culture balances human empathy with operational discipline."
            />

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6 divide-y divide-[#183B63]/10 border-y border-[#183B63]/10">
                {VALUES.map((val, idx) => {
                  const active = idx === selectedValueIndex;
                  return (
                    <button
                      key={val.num}
                      type="button"
                      onClick={() => setSelectedValueIndex(idx)}
                      className={`w-full text-left py-5 px-4 transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                        active ? 'bg-[#EAF4FC]/70' : 'hover:bg-[#F5F8FC]'
                      }`}
                    >
                      <div className="flex items-center gap-5">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C9A34A] tabular-nums">
                          {val.num}
                        </span>
                        <span
                          className={`text-lg font-semibold ${
                            active ? 'text-[#183B63]' : 'text-[#172B43]/75'
                          }`}
                        >
                          {val.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          active ? 'text-[#183B63] translate-x-1' : 'text-[#64748B]/40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6">
                <GlassSurface variant="blue" className="p-8 sm:p-11">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C9A34A] tabular-nums">
                    Principle {VALUES[selectedValueIndex].num}
                  </span>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#183B63]">
                    {VALUES[selectedValueIndex].title}
                  </h3>
                  <p className="mt-4 text-[16.5px] leading-[1.8] text-[#172B43]/85">
                    {VALUES[selectedValueIndex].body}
                  </p>
                </GlassSurface>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. OUR SOCIAL ENTERPRISE IDENTITY */}
      <section className="py-20 sm:py-28 bg-[#EAF4FC]/65 border-y border-[#A9D4F5]/35">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  <Scale className="h-4 w-4" />
                  <span>07. Social Enterprise Identity</span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#183B63] leading-tight">
                  Philanthropic Mission. Commercially Sustainable Engine.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.78] text-[#172B43]/85">
                  Ten World Initiative pairs an independent philanthropic public presence with a
                  disciplined operating model designed for endurance. This hybrid structure ensures
                  that donor capital catalyses long-term infrastructure rather than temporary relief.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-white p-8 border border-[#183B63]/10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                    Public Purpose Pillar
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#183B63]">
                    Philanthropic Public Presence
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
                    <li>· Prioritises underserved rural and peri-urban schools</li>
                    <li>· Transparent impact framework and reporting</li>
                    <li>· Mobilises grant and institutional co-investment</li>
                  </ul>
                </div>

                <div className="rounded-3xl bg-white p-8 border border-[#183B63]/10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183B63]">
                    Operational Pillar
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#183B63]">
                    Commercially Sustainable Model
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
                    <li>· Structured, flexible school payment arrangements</li>
                    <li>· Funded continuing maintenance & spare parts</li>
                    <li>· Built to scale reliably across regions</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. OUR LONG-TERM AMBITION & 11. CLOSING CTA */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] bg-[#102B49] px-8 py-14 sm:px-14 sm:py-20 text-white">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                    08. Long-Term Ambition · Target Horizon 2035
                  </span>
                  <div className="mt-4 flex items-baseline gap-4">
                    <span className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums">
                      1,000,000
                    </span>
                    <span className="text-lg text-[#A9D4F5]">People by 2035 (Ambition)</span>
                  </div>
                  <p className="mt-5 text-[16px] leading-[1.75] text-[#A9D4F5]/90 max-w-2xl">
                    Every partnership, financing arrangement, and school deployment moves us closer
                    to a continent where digital access is within everyone&apos;s reach.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
                  <IOSButton to="/solutions" variant="glass" size="lg">
                    <span>Explore Our Solutions</span>
                    <ArrowRight className="h-4 w-4" />
                  </IOSButton>
                  <IOSButton to="/get-involved" variant="gold" size="lg">
                    <span>Get Involved</span>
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
