import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Network,
  RefreshCw,
  Shield,
  Sprout,
  Wrench,
} from 'lucide-react';
import {
  EditorialImage,
  GlassSurface,
  IOSButton,
  Reveal,
  SectionHeader,
} from '../components/ui/Primitives';
import { Elias, type EliasBook, type EliasLetter } from '../components/ui/elias-author-hero';
import { SITE_IMAGES } from '../data/siteContent';
import { useRouter } from '../lib/router';

const FINANCING_OPTIONS = [
  {
    id: 'purchase',
    label: 'Direct Purchase',
    shortTag: 'Direct Purchase',
    audience: 'Institutions purchasing a selected package upfront',
    structure:
      'The institution purchases the selected technology package directly.',
    outcome: 'A clear route for institutions ready to acquire equipment.',
    imageSrc: SITE_IMAGES.hardwareLab.src,
    imageAlt: SITE_IMAGES.hardwareLab.alt,
    previewNote: 'Pre-Configured Hardware & Offline Kits',
  },
  {
    id: 'flexipay',
    label: 'FlexiPay',
    shortTag: 'FlexiPay',
    audience: 'Institutions seeking agreed payment arrangements',
    structure:
      'Payment arrangements are agreed separately and remain subject to supplier approval and financing terms.',
    outcome: 'Potentially manageable payments, subject to approved terms.',
    imageSrc: SITE_IMAGES.institutionalPartners.src,
    imageAlt: SITE_IMAGES.institutionalPartners.alt,
    previewNote: 'Shared Governance & Multi-Term Terms',
  },
  {
    id: 'grow',
    label: 'Build As You Grow',
    shortTag: 'Grow',
    audience: 'Schools beginning with essential equipment',
    structure:
      'Start with essential equipment and expand gradually as needs and resources allow.',
    outcome: 'A staged route that grows with the institution.',
    imageSrc: SITE_IMAGES.heroClassroom.src,
    imageAlt: SITE_IMAGES.heroClassroom.alt,
    previewNote: 'Start with essentials and expand',
  },
  {
    id: 'sponsor',
    label: 'Sponsor a School',
    shortTag: 'Sponsor',
    audience: 'Businesses, NGOs, foundations and individuals',
    structure:
      'Partners support selected technology packages for eligible schools and communities.',
    outcome: 'Technology access through partnership and sponsorship.',
    imageSrc: SITE_IMAGES.institutionalPartners.src,
    imageAlt: SITE_IMAGES.institutionalPartners.alt,
    previewNote: 'Partner-supported technology access',
  },
];

const TECH_PACKAGES = [
  {
    id: 'teacher',
    name: 'Teacher Essentials',
    scale: 'One Teacher · Everyday Teaching',
    description:
      'Designed for schools taking their first structured step into daily digital instruction.',
    includes: [
      'One laptop',
      'Laptop bag',
      'Wireless mouse',
      'Office productivity software',
      'Digital teaching resources',
      'AI for educators training',
      'Technical support and warranty',
    ],
  },
  {
    id: 'classroom',
    name: 'Smart Classroom',
    scale: 'One Classroom · Technology-Enabled Instruction',
    description:
      'A dedicated multi-station school lab supporting STEM, research, and digital literacy examinations.',
    includes: [
      'One teacher laptop',
      'Projector',
      'Projection screen',
      'Speaker system',
      'Educational software or offline learning resources',
      'Interactive teaching training',
      'Installation and technical support',
    ],
  },
  {
    id: 'lab',
    name: 'Digital Learning Lab',
    scale: 'Starter 5 · Standard 10 · Premium 20',
    description:
      'Built for off-grid or power-constrained schools requiring energy and connectivity independence.',
    includes: [
      '5, 10 or 20 learner computers',
      'One teacher laptop',
      'Multifunction printer',
      'Networking and educational software',
      'Teacher training and technical support',
      'Projector for Standard and Premium configurations',
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile Learning',
    scale: '10, 20 or 30 Learner Tablets',
    description:
      'Designed to support flexible digital learning.',
    includes: [
      'Learner tablets with protective covers',
      'Teacher laptop',
      'Charging and secure storage',
      'Age-appropriate applications',
      'Offline learning content',
      'Teacher training and technical support',
    ],
  },
  {
    id: 'administration',
    name: 'Smart Administration',
    scale: 'School Operations and Administration',
    description:
      'Designed to support school administration and digital operations.',
    includes: [
      'Two laptops or desktops',
      'Multifunction printer, scanner and copier',
      'External backup drive',
      'Office productivity software',
      'Optional school administration software',
      'Data management and backup training',
      'Technical support',
    ],
  },
];

const TRAINING_TRACKS = [
  {
    id: 'educators',
    label: 'Educator Onboarding',
    focus: 'Practical confidence inside real school timetables',
    points: [
      'Hands-on hardware and operating-system fluency',
      'Offline digital-library curation for syllabus topics',
      'Safe classroom device management protocols',
    ],
  },
  {
    id: 'curriculum',
    label: 'Lesson Integration',
    focus: 'Subject-level computing for STEM, humanities & literacy',
    points: [
      'Structured lesson guides aligned to school curricula',
      'Guided classroom digital assessments and research workflows',
      'Continuous peer mentorship across neighbouring schools',
    ],
  },
  {
    id: 'learners',
    label: 'Student Digital Fluency',
    focus: 'Foundational skills for practical learning & career readiness',
    points: [
      'Core typing, research, and office productivity proficiency',
      'Practical coding & STEM problem-solving foundations',
      'Digital safety and responsible technology stewardship',
    ],
  },
];

const OPERATING_STAGES = [
  {
    step: '01',
    title: 'Discover School Needs',
    detail:
      'On-site review of enrolment, classroom space, power reliability, curriculum goals, and budget capacity.',
  },
  {
    step: '02',
    title: 'Build Suitable Solution',
    detail:
      'Configure rugged laptops, offline educational content servers, and campus networking before delivery.',
  },
  {
    step: '03',
    title: 'Connect Funding',
    detail:
      'Match school requirements with institutional funding, equipment donors, or flexible payment terms.',
  },
  {
    step: '04',
    title: 'Educator Enablement',
    detail:
      'Hands-on training for teachers and structured orientation for students to embed classroom adoption.',
  },
  {
    step: '05',
    title: 'Sustained Support',
    detail:
      'Ongoing troubleshooting, preventative servicing, spare-part reserves, and circular lifecycle refresh.',
  },
];

const SOLUTION_HERO_BOOKS: EliasBook[] = [
  {
    label: 'Solution 01',
    title: 'Technology Access',
    coverLines: ['TECHNOLOGY', 'ACCESS'],
    topics: ['Devices', 'Connectivity'],
    art: 'sunrise',
    colors: { cover: '#183B63', type: '#FFFFFF', spine: '#102B49' },
    chapter: 'Where it starts',
    chapterTitle: 'A device for every learner',
    text: 'Affordable, education-grade hardware reaches classrooms that have none, so daily digital instruction can begin.',
  },
  {
    label: 'Solution 02',
    title: 'Customised Technology Packages',
    coverLines: ['CUSTOM', 'PACKAGES'],
    topics: ['Pre-configured', 'Offline-ready'],
    art: 'lamp',
    colors: { cover: '#2C5E8F', type: '#FFFFFF', spine: '#183B63' },
    chapter: 'Made to fit',
    chapterTitle: 'Built around each school',
    text: 'Each deployment is assembled for the enrolment, subjects and power realities of a single school, then delivered ready to teach.',
  },
  {
    label: 'Solution 03',
    title: 'Digital Skills Training',
    coverLines: ['DIGITAL', 'SKILLS'],
    topics: ['Educators', 'Learners'],
    art: 'path',
    colors: { cover: '#5B9BD5', type: '#102B49', spine: '#2C5E8F' },
    chapter: 'Capacity',
    chapterTitle: 'Skills that stay in the room',
    text: 'Teachers are trained on the devices they will actually use, and learners gain the digital literacy the curriculum now expects.',
  },
  {
    label: 'Solution 04',
    title: 'Technical Support',
    coverLines: ['TECHNICAL', 'SUPPORT'],
    topics: ['Uptime', 'Maintenance'],
    art: 'days',
    colors: { cover: '#102B49', type: '#FFFFFF', spine: '#0E2742' },
    chapter: 'Always on',
    chapterTitle: 'Approved support after deployment',
    text: 'The approved package commitment includes the first three months of technical support after deployment.',
  },
  {
    label: 'Solution 05',
    title: 'Sustainable Technology Access',
    coverLines: ['SUSTAINABLE', 'ACCESS'],
    topics: ['Funding', 'Longevity'],
    art: 'sunrise',
    colors: { cover: '#C9A34A', type: '#102B49', spine: '#9A7A28' },
    chapter: 'For the long term',
    chapterTitle: 'Access that outlives the rollout',
    text: 'Structured financing and circular lifecycle refresh keep technology usable for years, not only for the first term.',
  },
];

const SOLUTION_HERO_LETTER: EliasLetter = {
  eyebrow: 'A note to our future',
  greeting: 'Dear tomorrow,',
  stamp: 'Shared',
  postmark: 'Opened',
  seal: 'TWI',
  sealing: 'Sealing this promise',
  counter: 'Note',
  messages: [
    'By 2035, meaningful technology access can reach one million people across Africa.',
    'No learner should be held back by the absence of a device or a signal.',
    'We will keep hardware alive with training, support and spare parts that last.',
    'Technology within reach, in every classroom we can reach.',
  ],
};

export function SolutionsPage() {
  const { openActionModal, navigate } = useRouter();
  const [financingIndex, setFinancingIndex] = useState(0);
  const [packageId, setPackageId] = useState(TECH_PACKAGES[0].id);
  const [trainingTrackId, setTrainingTrackId] = useState(TRAINING_TRACKS[0].id);
  const [activeStage, setActiveStage] = useState(0);

  const primaryFinancing = FINANCING_OPTIONS[financingIndex % FINANCING_OPTIONS.length];
  const secondaryFinancing = FINANCING_OPTIONS[(financingIndex + 1) % FINANCING_OPTIONS.length];
  const tertiaryFinancing = FINANCING_OPTIONS[(financingIndex + 2) % FINANCING_OPTIONS.length];
  const activePackage = TECH_PACKAGES.find((p) => p.id === packageId) ?? TECH_PACKAGES[0];
  const activeTraining =
    TRAINING_TRACKS.find((t) => t.id === trainingTrackId) ?? TRAINING_TRACKS[0];

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. SOLUTIONS HERO, Editorial composition (Elias), rebranded to Ten World Initiative */}
      <Elias
        name={{ first: 'Ten', last: 'World' }}
        intro={{
          roles: ['Our Solutions', 'Schools', 'Africa'],
          headline: ['Affordable hardware,', 'digital skills and support', 'for every classroom.'],
          description:
            'We connect under-resourced schools across Africa with devices, training and the support that keeps them working.',
        }}
        books={SOLUTION_HERO_BOOKS}
        bookCard={{
          href: '#',
          open: 'Open the book',
          close: 'Close and show the next',
          folio: '01',
        }}
        letter={SOLUTION_HERO_LETTER}
        onGetTechnology={() =>
          openActionModal({ audience: 'schools', intent: 'School Technology Application' })
        }
        className="-mt-[74px] sm:-mt-[84px]"
      />

      {/* SOLUTIONS OVERVIEW, Centered Editorial Intro With Asymmetric Solid-Navy Block Composition */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-display)] text-[2rem] sm:text-[2.6rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#102B49] text-balance">
                Solutions at a Glance
              </h2>
              <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#64748B]">
                Ten World Initiative pairs affordable, education-grade hardware with the training,
                networking, and financing schools need to keep it running. Each solution can be
                adopted on its own or combined into a single school-wide programme.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="mx-auto mt-14 flex max-w-5xl flex-col gap-4 sm:flex-row sm:gap-5"
              style={{ minHeight: 'clamp(480px, 80vh, 760px)' }}
            >
              {/* Large left card */}
              <div className="relative rounded-3xl bg-[#183B63] overflow-hidden aspect-[8/9] sm:aspect-auto sm:flex-1 sm:self-stretch">
                <img
                  src={SITE_IMAGES.heroClassroom.src}
                  alt={SITE_IMAGES.heroClassroom.alt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/80 via-[#183B63]/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">Digital Learning</p>
                  <h3 className="mt-1.5 text-lg sm:text-xl font-semibold text-white leading-snug">
                    Students Collaborating With Technology
                  </h3>
                </div>
              </div>

              {/* Right column, two stacked cards */}
              <div className="flex flex-col gap-4 sm:gap-5 sm:flex-1">
                <div className="relative rounded-3xl bg-[#183B63] overflow-hidden flex-1 min-h-[200px] sm:min-h-0">
                  <img
                    src={SITE_IMAGES.teacherGuidance.src}
                    alt={SITE_IMAGES.teacherGuidance.alt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">Teacher Training</p>
                    <h3 className="mt-1 text-base font-semibold text-white leading-snug">
                      Educator-Led Digital Guidance
                    </h3>
                  </div>
                </div>
                <div className="relative rounded-3xl bg-[#183B63] overflow-hidden flex-1 min-h-[200px] sm:min-h-0">
                  <img
                    src={SITE_IMAGES.hardwareLab.src}
                    alt={SITE_IMAGES.hardwareLab.alt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">Hardware</p>
                    <h3 className="mt-1 text-base font-semibold text-white leading-snug">
                      Classroom-Ready Technology Kits
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. SOLUTION 01, TECHNOLOGY ACCESS (Asymmetric Staggered Carousel Showcase) */}
      <section
        id="technology-access"
        className="py-20 sm:py-28 bg-[#F8FAFD] border-b border-[#183B63]/6 scroll-mt-24"
      >
        <div id="solutions-suite" className="mx-auto max-w-[1340px] px-5 sm:px-8 scroll-mt-24">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Minimal Kicker, Tight Display Headline, Concise Summary, Single Primary CTA */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#183B63]">
                    <span className="h-2 w-2 rounded-full bg-[#C9A34A]" aria-hidden="true" />
                    <span>01 · Technology Access</span>
                  </div>

                  <h2 className="mt-7 text-[2.1rem] sm:text-[2.65rem] lg:text-[2.95rem] font-medium leading-[1.09] tracking-[-0.03em] text-[#102B49] text-balance">
                    Affordable Hardware Paired With School-Friendly Financing.
                  </h2>

                  <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#64748B] max-w-sm">
                    Rather than forcing schools into impossible upfront purchases, we match vetted
                    hardware with three accessible funding pathways.
                  </p>
                </div>

                <div className="mt-10 sm:mt-12">
                  <button
                    type="button"
                    onClick={() =>
                      openActionModal({
                        audience: 'schools',
                        intent: 'School Technology Application',
                      })
                    }
                    className="inline-flex items-center justify-center rounded-xl bg-[#102B49] hover:bg-[#183B63] px-7 py-3.5 min-h-[48px] text-[14px] font-medium text-white shadow-[0_14px_28px_-8px_rgba(16,43,73,0.38)] transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap"
                  >
                    Apply for Technology
                  </button>
                </div>
              </div>

              {/* Right Column: Three Staggered Interactive Photo Cards + Bottom-Right Prev/Next Controls */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
                  {/* Active Featured Tall Left Card + Title/Subtitle Below */}
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[1.25rem] bg-[#EAF4FC] shadow-[0_22px_48px_-16px_rgba(16,43,73,0.2)] border border-[#183B63]/8">
                      <img
                        src={primaryFinancing.imageSrc}
                        alt={primaryFinancing.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-all duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#102B49]/70 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-3.5 right-4 text-xs sm:text-[13px] font-semibold tracking-wide text-white">
                        {primaryFinancing.shortTag}
                      </span>
                    </div>

                    <div className="mt-4 pr-2">
                      <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#102B49]">
                        {primaryFinancing.label}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-[#64748B]">
                        {primaryFinancing.structure}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[#183B63]">
                        {primaryFinancing.outcome}
                      </p>
                    </div>
                  </div>

                  {/* Second Card, Lower Staggered Position */}
                  <button
                    type="button"
                    onClick={() =>
                      setFinancingIndex((prev) => (prev + 1) % FINANCING_OPTIONS.length)
                    }
                    className="group sm:col-span-3 sm:mt-24 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34A]"
                  >
                    <div className="relative aspect-[4/4.4] sm:h-[255px] w-full overflow-hidden rounded-[1.25rem] bg-[#EAF4FC] shadow-[0_18px_38px_-14px_rgba(16,43,73,0.16)] border border-[#183B63]/8">
                      <img
                        src={secondaryFinancing.imageSrc}
                        alt={secondaryFinancing.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#102B49]/72 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-3 right-3.5 text-xs font-semibold text-white">
                        {secondaryFinancing.shortTag}
                      </span>
                    </div>
                  </button>

                  {/* Third Card, Mid-Staggered Position With Inset Mini-Preview Strip */}
                  <button
                    type="button"
                    onClick={() =>
                      setFinancingIndex((prev) => (prev + 2) % FINANCING_OPTIONS.length)
                    }
                    className="group sm:col-span-4 sm:mt-10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34A]"
                  >
                    <div className="relative aspect-[4/3.8] sm:h-[280px] w-full overflow-hidden rounded-[1.25rem] bg-[#EAF4FC] shadow-[0_18px_38px_-14px_rgba(16,43,73,0.16)] border border-[#183B63]/8">
                      <img
                        src={tertiaryFinancing.imageSrc}
                        alt={tertiaryFinancing.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#102B49]/65 via-transparent to-transparent"
                      />
                      <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white/88 backdrop-blur-md px-3 py-2 border border-white/80 shadow-sm">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A34A]">
                          {tertiaryFinancing.shortTag}
                        </span>
                        <span className="block text-[11px] font-medium text-[#102B49] truncate">
                          {tertiaryFinancing.previewNote}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Bottom-Right Joined Segmented Prev / Next Control */}
                <div className="mt-7 flex items-center justify-end">
                  <div className="inline-flex items-center rounded-xl bg-[#FFFFFF] border border-[#183B63]/12 shadow-[0_6px_16px_-6px_rgba(16,43,73,0.1)] overflow-hidden divide-x divide-[#183B63]/10">
                    <button
                      type="button"
                      onClick={() =>
                        setFinancingIndex(
                          (prev) => (prev - 1 + FINANCING_OPTIONS.length) % FINANCING_OPTIONS.length
                        )
                      }
                      aria-label="Previous technology access option"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-medium text-[#64748B] hover:text-[#102B49] hover:bg-[#F5F8FC] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFinancingIndex((prev) => (prev + 1) % FINANCING_OPTIONS.length)
                      }
                      aria-label="Next technology access option"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#102B49] hover:bg-[#F5F8FC] transition-colors cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SOLUTION 02, CUSTOMISED TECHNOLOGY PACKAGES */}
      <section id="customised-packages" className="py-20 sm:py-28 bg-[#FFFFFF] scroll-mt-24">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader
                kicker="02 · Customised Technology Packages"
                title="Technology Solutions Built Around Your Needs."
                description="Explore proposed configurations. Final specifications and quotations depend on institutional needs, supplier availability and assessment."
              />
              <div
                role="tablist"
                aria-label="Customised technology package tiers"
                className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#F5F8FC] p-1.5 border border-[#183B63]/10"
              >
                {TECH_PACKAGES.map((pkg) => {
                  const selected = pkg.id === activePackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setPackageId(pkg.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer min-h-[40px] ${
                        selected
                          ? 'bg-white text-[#183B63] shadow-sm border border-[#183B63]/8'
                          : 'text-[#64748B] hover:text-[#183B63]'
                      }`}
                    >
                      {pkg.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 rounded-[2rem] bg-[#EAF4FC]/70 border border-[#A9D4F5]/45 p-8 sm:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                    {activePackage.scale}
                  </span>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-[#183B63]">
                    {activePackage.name}
                  </h3>
                  <p className="mt-4 text-[16px] leading-[1.75] text-[#172B43]/85">
                    {activePackage.description}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <IOSButton
                      onClick={() =>
                        openActionModal({
                          audience: 'schools',
                          intent: 'Customised Package Enquiry',
                        })
                      }
                      variant="navy"
                    >
                      <span>Request This Package</span>
                      <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                    </IOSButton>
                    <IOSButton
                      onClick={() => navigate('/get-involved', { state: { tab: 'schools' } })}
                      variant="glass"
                    >
                      <span>Compare Options</span>
                    </IOSButton>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-white p-7 border border-[#183B63]/10 space-y-3.5">
                    {activePackage.includes.map((inc) => (
                      <div key={inc} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#183B63]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm font-medium text-[#172B43]">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Approved package service standards */}
      <section className="py-16 sm:py-20 bg-[#183B63] text-white">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  Approved Package Standards
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold leading-tight text-white">
                  Included Support, Clearly Stated.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#A9D4F5]/90">
                  Needs assessment is completed before purchase. Installation, practical training,
                  and the approved support commitments are included as described below.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ['Minimum six-month warranty', 'Warranty commitment for approved packages'],
                  ['First three months included', 'Technical support period after deployment'],
                  ['Installation included', 'Included in the package quotation'],
                  ['Practical training included', 'Hands-on use and setup guidance'],
                  ['Optional annual maintenance', 'Where available, subject to an agreed plan'],
                  ['Three-month impact assessment', 'Proposed programme feature, where ready to implement'],
                ].map(([title, detail]) => (
                  <div key={title} className="rounded-2xl border border-white/12 bg-white/[0.06] p-5">
                    <h3 className="text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A9D4F5]/85">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SOLUTION 03, DIGITAL SKILLS TRAINING */}
      <section
        id="digital-skills-training"
        className="py-20 sm:py-28 bg-[#F5F8FC] border-y border-[#183B63]/6 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <EditorialImage
                  src={SITE_IMAGES.teacherGuidance.src}
                  alt={SITE_IMAGES.teacherGuidance.alt}
                  caption={SITE_IMAGES.teacherGuidance.caption}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  <GraduationCap className="h-4 w-4" />
                  <span>03 · Digital Skills Training</span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#183B63]">
                  Access Technology. Build Skills. Unlock Opportunity.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.75] text-[#64748B]">
                  Equipment creates opportunity only when teachers and learners know how to use it
                  daily. Explore our three structured training tracks below.
                </p>

                {/* Interactive Training Track Switcher */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {TRAINING_TRACKS.map((track) => {
                    const selected = track.id === activeTraining.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setTrainingTrackId(track.id)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer min-h-[40px] ${
                          selected
                            ? 'bg-[#183B63] text-white shadow-sm'
                            : 'bg-white text-[#183B63] border border-[#183B63]/12 hover:border-[#183B63]/35'
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-2xl bg-white p-6 border border-[#183B63]/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A34A]">
                    {activeTraining.focus}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {activeTraining.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#172B43]">
                        <Check className="h-4 w-4 text-[#C9A34A] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <IOSButton
                    onClick={() =>
                      openActionModal({
                        audience: 'schools',
                        intent: 'Digital Skills Training Request',
                      })
                    }
                    variant="navy"
                  >
                    <span>Apply for a Tech Course</span>
                    <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                  </IOSButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SOLUTION 04, TECHNICAL SUPPORT (Elevated Center Dark Navy Card Showcase) */}
      <section
        id="technical-support"
        className="py-20 sm:py-28 bg-[#EAF4FC]/55 border-b border-[#A9D4F5]/35 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              kicker="04 · Technical Support"
              title="The First Three Months of Technical Support."
              description="A clear approved support commitment included with eligible technology packages."
              align="center"
            />

            <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-end lg:pt-8">
              <GlassSurface variant="light" className="p-8 sm:p-9 lg:min-h-[285px]">
                <Network className="h-6 w-6 text-[#183B63]" />
                <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                  Layer 01
                </span>
                <h3 className="mt-2 text-xl font-semibold text-[#183B63]">
                  Campus Readiness & Networking
                </h3>
                <p className="mt-3 text-[15px] leading-[1.72] text-[#64748B]">
                  Structured local servers, surge protection, safe storage cabinets, and power
                  backup alignment built for reliable classroom conditions.
                </p>
              </GlassSurface>

              <GlassSurface
                variant="navy"
                className="p-8 sm:p-10 lg:-mt-8 lg:py-12 lg:min-h-[360px] flex flex-col justify-between shadow-[0_32px_64px_-16px_rgba(16,43,73,0.36)]"
              >
                <div>
                  <Shield className="h-6 w-6 text-[#A9D4F5]" />
                  <span className="mt-6 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                    Core Commitment
                  </span>
                  <h3 className="mt-2.5 text-xl sm:text-2xl font-semibold text-white">
                    First Three Months of Technical Support
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[1.75] text-[#A9D4F5]/90">
                    The approved commitment provides technical support for the first three months
                    after deployment. Further care and optional annual maintenance can be arranged
                    where available.
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#C9A34A]">
                    Approved Support Commitment
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openActionModal({
                        audience: 'schools',
                        intent: 'Technical Support Enquiry',
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#C9A34A] transition-colors cursor-pointer"
                  >
                    <span>Request Cover</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </GlassSurface>

              <GlassSurface variant="light" className="p-8 sm:p-9 lg:min-h-[285px]">
                <Wrench className="h-6 w-6 text-[#183B63]" />
                <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                  Layer 02
                </span>
                <h3 className="mt-2 text-xl font-semibold text-[#183B63]">
                  Package Warranty & Support
                </h3>
                <p className="mt-3 text-[15px] leading-[1.72] text-[#64748B]">
                  Package quotations include a minimum six-month warranty. The approved technical
                  support commitment covers the first three months after deployment.
                </p>
              </GlassSurface>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. SOLUTION 05, SUSTAINABLE TECHNOLOGY ACCESS + OPERATING STEPPER */}
      <section id="sustainable-access" className="py-20 sm:py-28 bg-[#FFFFFF] scroll-mt-24">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center pb-16 border-b border-[#183B63]/10">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  <RefreshCw className="h-4 w-4" />
                  <span>05 · Sustainable Technology Access</span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#183B63]">
                  Why Circular Stewardship Outlasts One-Off Donations.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.78] text-[#64748B]">
                  True sustainability is both financial and operational. By embedding lifecycle
                  replacement planning, teacher continuity, and commercial viability alongside
                  philanthropic capital, schools move from fragile pilots to permanent capability.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <IOSButton
                    onClick={() =>
                      openActionModal({
                        audience: 'funders',
                        intent: 'Institutional Funding & Sponsorship',
                      })
                    }
                    variant="navy"
                  >
                    <span>Co-Invest in Sustainable Access</span>
                    <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                  </IOSButton>
                </div>
              </div>
              <div className="lg:col-span-6">
                <EditorialImage
                  src={SITE_IMAGES.ruralClassroom.src}
                  alt={SITE_IMAGES.ruralClassroom.alt}
                  caption={SITE_IMAGES.ruralClassroom.caption}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>

            {/* Interactive Five-Stage Deployment Flow */}
            <div className="pt-16">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                    Deployment Lifecycle
                  </span>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#183B63]">
                    Five Integrated Stages From Assessment to Stewardship.
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <Sprout className="h-4 w-4 text-[#C9A34A]" />
                  Select any stage to highlight
                </span>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-5">
                {OPERATING_STAGES.map((st, idx) => {
                  const selected = idx === activeStage;
                  return (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`text-left rounded-3xl p-6 transition-all cursor-pointer border ${
                        selected
                          ? 'bg-[#183B63] text-white border-[#183B63] shadow-[0_18px_36px_-12px_rgba(24,59,99,0.35)]'
                          : 'bg-[#F5F8FC] text-[#183B63] border-[#183B63]/10 hover:border-[#183B63]/30'
                      }`}
                    >
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C9A34A]">
                        Stage {st.step}
                      </span>
                      <h4 className="mt-3 text-base font-semibold leading-snug">{st.title}</h4>
                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          selected ? 'text-[#A9D4F5]/90' : 'text-[#64748B]'
                        }`}
                      >
                        {st.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. SOLUTIONS CONVERSION CTA */}
      <section className="py-20 bg-[#F5F8FC] border-t border-[#183B63]/6">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <div className="rounded-[2rem] bg-[#102B49] px-8 py-14 sm:px-14 text-white flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                Take Action
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-white max-w-xl">
                Ready to Equip a School or Co-Fund a Connected Cohort?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3.5 shrink-0">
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
                <span>Apply for School Technology</span>
                <ArrowRight className="h-4 w-4" />
              </IOSButton>
              <IOSButton
                onClick={() => navigate('/get-involved', { state: { tab: 'funders' } })}
                variant="glass"
                size="lg"
              >
                <span>Fund a Programme</span>
                <ArrowUpRight className="h-4 w-4" />
              </IOSButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
