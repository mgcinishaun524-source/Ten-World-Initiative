import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  School,
} from 'lucide-react';
import { GlassSurface, IOSButton, Reveal, SectionHeader } from '../components/ui/Primitives';
import AirlockHero from '../components/ui/airlock-spaceship-hero';
import {
  ContainerAnimated,
  ContainerStagger,
  GalleryGrid,
  GalleryGridCell,
} from '../components/ui/cta-section-with-gallery';
import { SITE_IMAGES } from '../data/siteContent';
import { useRouter } from '../lib/router';

type AudienceTab = 'schools' | 'funders' | 'individuals';

const SCHOOL_OPTIONS = [
  {
    id: 'teacher',
    name: 'Teacher Essentials',
    units: 'Laptop and teacher toolkit',
    focus: 'For everyday technology-enabled teaching.',
    intent: 'Tech Package Enquiry (Teacher Essentials)',
  },
  {
    id: 'classroom',
    name: 'Smart Classroom',
    units: 'Laptop, projector and sound',
    focus: 'For technology-enabled classroom instruction.',
    intent: 'Tech Package Enquiry (Smart Classroom)',
  },
  {
    id: 'lab',
    name: 'Digital Learning Lab',
    units: 'Starter 5 · Standard 10 · Premium 20',
    focus: 'For computer learning facilities.',
    intent: 'Tech Package Enquiry (Digital Learning Lab)',
  },
  {
    id: 'mobile',
    name: 'Mobile Learning',
    units: '10, 20 or 30 learner tablets',
    focus: 'For flexible and mobile digital learning.',
    intent: 'Tech Package Enquiry (Mobile Learning)',
  },
  {
    id: 'administration',
    name: 'Smart Administration',
    units: 'Two devices and office systems',
    focus: 'For school administration and digital operations.',
    intent: 'Tech Package Enquiry (Smart Administration)',
  },
];

const PARTNERSHIP_TRACKS = [
  {
    id: 'institutional',
    icon: Building2,
    title: 'Institutional Partnerships',
    subtitle: 'NGOs, ministries & multi-school education networks',
    description:
      'Jointly design regional rollout frameworks and shared governance across Zimbabwe and priority African corridors.',
    outcomes: [
      'Coordinated ten-school and district-level deployment roadmaps',
      'Shared monitoring and transparent commissioning milestones',
      'Aligned community engagement and local stewardship',
    ],
  },
  {
    id: 'technology',
    icon: Cpu,
    title: 'Technology Partnerships',
    subtitle: 'Hardware OEMs, solar & connectivity providers',
    description:
      'Equip classrooms with rugged laptops, offline content servers, and clean power calibrated for real school environments.',
    outcomes: [
      'Supplier options assessed around institutional needs',
      'Minimum six-month warranty and first three months of technical support',
      'Installation and practical training included in the package process',
    ],
  },
  {
    id: 'funding',
    icon: Landmark,
    title: 'Funding & Sponsorship',
    subtitle: 'Corporates, foundations & catalytic capital',
    description:
      'Co-finance hardware access, sponsor training workshops or support carefully assessed partnership programmes.',
    outcomes: [
      'Agreed sponsorship scope',
      'Clear programme and partner commitments',
      'Technology access paired with practical participation',
    ],
  },
  {
    id: 'education',
    icon: GraduationCap,
    title: 'Education Partnerships',
    subtitle: 'Training colleges & curriculum bodies',
    description:
      'Strengthen educator digital-skills training and student digital literacy resources.',
    outcomes: [
      'Structured teacher onboarding and pedagogical mentorship',
      'Subject-integrated digital lesson guides for educators',
      'Practical classroom adoption frameworks',
    ],
  },
];

const INDIVIDUAL_OPTIONS = [
  {
    id: 'sponsor-cohort',
    title: 'Sponsor a School Project',
    subtitle: 'Direct project sponsorship starting in Zimbabwe',
    description:
      'Help underwrite classroom hardware, offline learning servers, and teacher workshops for a specific school community.',
    intent: 'Individual Sponsorship: Sponsor a School Project',
  },
  {
    id: 'donate-tech',
    title: 'Donate Technology Equipment',
    subtitle: 'Clean, functional laptops & learning hardware',
    description:
      'Contribute quality laptops, tablets, or networking equipment vetted for classroom refurbishment and structured placement.',
    intent: 'Individual Contribution: Donate Technology Equipment',
  },
  {
    id: 'support-training',
    title: 'Support Digital Skills Workshops',
    subtitle: 'Champion educators and young learners',
    description:
      'Back hands-on teacher workshops or offer relevant technical advisory skills as our regional trainer network grows.',
    intent: 'Individual Support: Back Digital Skills Workshops',
  },
];

export function GetInvolvedPage() {
  const { routeState, openActionModal } = useRouter();
  const initialTab: AudienceTab =
    routeState?.tab === 'funders' || routeState?.tab === 'individuals'
      ? routeState.tab
      : 'schools';

  const [activeTab, setActiveTab] = useState<AudienceTab>(initialTab);
  const [selectedSchoolPkg, setSelectedSchoolPkg] = useState(SCHOOL_OPTIONS[0]);
  const [includeTraining, setIncludeTraining] = useState(true);
  const [includeSupport, setIncludeSupport] = useState(true);
  const [selectedTrackId, setSelectedTrackId] = useState(PARTNERSHIP_TRACKS[0].id);
  const [selectedIndividualId, setSelectedIndividualId] = useState(INDIVIDUAL_OPTIONS[0].id);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organisation: '',
    enquiryFocus: SCHOOL_OPTIONS[0].intent,
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (routeState?.tab === 'schools' || routeState?.tab === 'funders' || routeState?.tab === 'individuals') {
      setActiveTab(routeState.tab);
    }
  }, [routeState]);

  const activeTrack =
    PARTNERSHIP_TRACKS.find((t) => t.id === selectedTrackId) ?? PARTNERSHIP_TRACKS[0];
  const activeIndividual =
    INDIVIDUAL_OPTIONS.find((i) => i.id === selectedIndividualId) ?? INDIVIDUAL_OPTIONS[0];

  const applySelectionToForm = (focusText: string) => {
    setFormData((prev) => ({ ...prev, enquiryFocus: focusText }));
    document.getElementById('participate-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabChange = (tab: AudienceTab) => {
    setActiveTab(tab);
    if (tab === 'schools') {
      setFormData((p) => ({ ...p, enquiryFocus: selectedSchoolPkg.intent }));
    } else if (tab === 'funders') {
      setFormData((p) => ({ ...p, enquiryFocus: activeTrack.title }));
    } else {
      setFormData((p) => ({ ...p, enquiryFocus: activeIndividual.intent }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your full name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (activeTab !== 'individuals' && !formData.organisation.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your school or organisation name.');
      return;
    }

    if (formData.message.trim().length < 12) {
      setStatus('error');
      setErrorMsg('Please add a brief note about your school needs, partnership goals, or support.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. AIRLOCK SCROLL-SCRUB HERO */}
      <div className="-mt-[74px] sm:-mt-[84px]">
        <AirlockHero
          videoSrc="https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4"
          posterSrc="https://images.pexels.com/videos/3209828/pictures/preview-0.jpg"
          title="OPEN THE DOOR TO AFRICA'S DIGITAL FUTURE."
          tagline="Choose your pathway. Schools, funders, and individuals, every contribution counts."
          scrollHint="SCROLL TO EXPLORE"
          skipLabel="Skip to Get Involved"
          theme="ice"
          scrubDistance={3200}
          holdDistance={1400}
          signature={false}
        />
      </div>

      {/* 2. CTA WITH GALLERY, Three pathways, animated stagger */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#183B63]/8">
        <div className="mx-auto max-w-6xl w-full grid grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-2">
          {/* Left, animated copy stack */}
          <ContainerStagger>
            <ContainerAnimated className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A34A]">
              Three Ways to Act
            </ContainerAnimated>
            <ContainerAnimated className="mt-3 font-[family-name:var(--font-display)] text-[2rem] sm:text-[2.6rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#183B63]">
              Your Partnership. Their Opportunity.
            </ContainerAnimated>
            <ContainerAnimated className="mt-5 text-[16px] leading-[1.78] text-[#64748B] max-w-lg">
              Whether you lead a school, run an organisation, or simply want to contribute, there is a
              pathway built for you.
            </ContainerAnimated>
            <ContainerAnimated className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('audience-hub')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center justify-center rounded-full bg-[#183B63] text-white px-7 py-3 min-h-[44px] text-sm font-semibold tracking-[-0.01em] shadow-[0_12px_28px_-8px_rgba(24,59,99,0.38)] hover:bg-[#102B49] transition-all active:scale-[0.97] cursor-pointer"
              >
                Choose Your Pathway
              </button>
              <button
                type="button"
                onClick={() => openActionModal({ audience: 'schools', intent: 'School Technology Application' })}
                className="inline-flex items-center gap-2 justify-center rounded-full border border-[#183B63]/20 bg-[#F5F8FC] text-[#183B63] px-6 py-3 min-h-[44px] text-sm font-semibold hover:bg-white hover:border-[#C9A34A]/60 transition-all active:scale-[0.97] cursor-pointer"
              >
                Quick Start
                <ArrowUpRight className="h-4 w-4 text-[#C9A34A]" />
              </button>
            </ContainerAnimated>
            {/* Three pathway pills */}
            <ContainerAnimated className="mt-8 flex flex-wrap gap-2.5">
              {[
                { icon: School, label: 'Schools & Institutions', tab: 'schools' as const },
                { icon: Landmark, label: 'Corporates & Foundations', tab: 'funders' as const },
                { icon: HeartHandshake, label: 'Individuals & Supporters', tab: 'individuals' as const },
              ].map(({ icon: Icon, label, tab }) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    handleTabChange(tab);
                    document.getElementById('audience-hub')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#183B63]/12 bg-white px-4 py-2 text-xs font-semibold text-[#183B63] hover:border-[#183B63]/30 hover:shadow-sm transition-all cursor-pointer"
                >
                  <Icon className="h-3.5 w-3.5 text-[#C9A34A]" />
                  {label}
                </button>
              ))}
            </ContainerAnimated>
          </ContainerStagger>

          {/* Right, staggered gallery grid with TWI images */}
          <GalleryGrid>
            {[
              { src: SITE_IMAGES.heroClassroom.src,          alt: SITE_IMAGES.heroClassroom.alt },
              { src: SITE_IMAGES.teacherGuidance.src,        alt: SITE_IMAGES.teacherGuidance.alt },
              { src: SITE_IMAGES.collaborativeStem.src,      alt: SITE_IMAGES.collaborativeStem.alt },
              { src: SITE_IMAGES.institutionalPartners.src,  alt: SITE_IMAGES.institutionalPartners.alt },
            ].map((img, index) => (
              <GalleryGridCell key={index} index={index}>
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="size-full object-cover object-center"
                  width="100%"
                  height="100%"
                />
              </GalleryGridCell>
            ))}
          </GalleryGrid>
        </div>
      </section>

      {/* 3. INTERACTIVE 3-AUDIENCE PARTICIPATION SWITCHER */}
      <section id="audience-hub" className="py-20 sm:py-24 bg-[#F5F8FC] border-b border-[#183B63]/6 scroll-mt-24">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <SectionHeader
                kicker="Interactive Participation Hub"
                title="Select Your Role to Configure Your Next Step."
                align="center"
              />

              {/* iOS Segmented 3-Audience Switcher */}
              <div
                role="tablist"
                aria-label="Audience participation pathways"
                className="mt-9 inline-flex flex-wrap justify-center gap-2 rounded-2xl bg-white p-1.5 border border-[#183B63]/10 shadow-sm"
              >
                {[
                  { id: 'schools' as const, label: 'Schools & Institutions', icon: School },
                  { id: 'funders' as const, label: 'Corporates, NGOs & Foundations', icon: Landmark },
                  { id: 'individuals' as const, label: 'Individuals & Supporters', icon: HeartHandshake },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTabChange(tab.id)}
                      className={`inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
                        active
                          ? 'bg-[#183B63] text-white shadow-md'
                          : 'text-[#64748B] hover:text-[#183B63] hover:bg-[#F5F8FC]'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${active ? 'text-[#C9A34A]' : ''}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel A: Schools & Institutions */}
            {activeTab === 'schools' && (
              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-3">
                  {SCHOOL_OPTIONS.map((pkg) => {
                    const selected = pkg.id === selectedSchoolPkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setSelectedSchoolPkg(pkg);
                          setFormData((p) => ({ ...p, enquiryFocus: pkg.intent }));
                        }}
                        className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#183B63] text-white border-[#183B63] shadow-lg'
                            : 'bg-white text-[#183B63] border-[#183B63]/10 hover:border-[#183B63]/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold">{pkg.name}</h3>
                          <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#C9A34A]">
                            {pkg.units}
                          </span>
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            selected ? 'text-[#A9D4F5]' : 'text-[#64748B]'
                          }`}
                        >
                          {pkg.focus}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7">
                  <GlassSurface variant="light" className="p-8 sm:p-10">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                      School Application Configurator
                    </span>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#183B63]">
                      {selectedSchoolPkg.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B]">{selectedSchoolPkg.focus}</p>

                    <div className="mt-6 space-y-3">
                      <label className="flex items-center justify-between rounded-2xl bg-[#F5F8FC] px-4 py-3.5 border border-[#183B63]/10 cursor-pointer">
                        <span className="text-sm font-medium text-[#183B63]">
                          Include Educator Digital Skills Training
                        </span>
                        <input
                          type="checkbox"
                          checked={includeTraining}
                          onChange={(e) => setIncludeTraining(e.target.checked)}
                          className="h-4 w-4 accent-[#183B63]"
                        />
                      </label>
                      <label className="flex items-center justify-between rounded-2xl bg-[#F5F8FC] px-4 py-3.5 border border-[#183B63]/10 cursor-pointer">
                        <span className="text-sm font-medium text-[#183B63]">
                          Include the First Three Months of Technical Support
                        </span>
                        <input
                          type="checkbox"
                          checked={includeSupport}
                          onChange={(e) => setIncludeSupport(e.target.checked)}
                          className="h-4 w-4 accent-[#183B63]"
                        />
                      </label>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <IOSButton
                        onClick={() =>
                          applySelectionToForm(
                            `${selectedSchoolPkg.intent}${includeTraining ? ' + Teacher Training' : ''}${
                              includeSupport ? ' + Technical Support' : ''
                            }`
                          )
                        }
                        variant="navy"
                      >
                        <span>Continue to School Application</span>
                        <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                      </IOSButton>
                    </div>
                  </GlassSurface>
                </div>
              </div>
            )}

            {/* Panel B: Corporates, NGOs & Foundations */}
            {activeTab === 'funders' && (
              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-3">
                  {PARTNERSHIP_TRACKS.map((track) => {
                    const Icon = track.icon;
                    const active = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => {
                          setSelectedTrackId(track.id);
                          setFormData((p) => ({ ...p, enquiryFocus: track.title }));
                        }}
                        className={`w-full text-left rounded-2xl p-5 transition-all cursor-pointer border flex items-center gap-4 ${
                          active
                            ? 'bg-[#183B63] text-white border-[#183B63] shadow-lg'
                            : 'bg-white text-[#183B63] border-[#183B63]/10 hover:border-[#183B63]/30'
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                            active ? 'bg-white/12 text-[#C9A34A]' : 'bg-[#EAF4FC] text-[#183B63]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold">{track.title}</h3>
                          <p
                            className={`mt-0.5 text-xs ${
                              active ? 'text-[#A9D4F5]/90' : 'text-[#64748B]'
                            }`}
                          >
                            {track.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7">
                  <GlassSurface variant="light" className="p-8 sm:p-10">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                      Active Partnership Track
                    </span>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#183B63]">
                      {activeTrack.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">{activeTrack.subtitle}</p>
                    <p className="mt-5 text-[15.5px] leading-[1.78] text-[#172B43]/85">
                      {activeTrack.description}
                    </p>
                    <div className="mt-6 pt-5 border-t border-[#183B63]/10 space-y-2.5">
                      {activeTrack.outcomes.map((out) => (
                        <div key={out} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-[#C9A34A] shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-[#183B63]">{out}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-7">
                      <IOSButton
                        onClick={() => applySelectionToForm(activeTrack.title)}
                        variant="navy"
                      >
                        <span>Initiate {activeTrack.title}</span>
                        <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                      </IOSButton>
                    </div>
                  </GlassSurface>
                </div>
              </div>
            )}

            {/* Panel C: Individuals & Philanthropists */}
            {activeTab === 'individuals' && (
              <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {INDIVIDUAL_OPTIONS.map((opt) => {
                  const selected = opt.id === activeIndividual.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => {
                        setSelectedIndividualId(opt.id);
                        setFormData((p) => ({ ...p, enquiryFocus: opt.intent }));
                      }}
                      className={`rounded-3xl p-8 transition-all cursor-pointer border flex flex-col justify-between ${
                        selected
                          ? 'bg-[#183B63] text-white border-[#183B63] shadow-[0_24px_48px_-14px_rgba(16,43,73,0.3)]'
                          : 'bg-white text-[#183B63] border-[#183B63]/10 hover:border-[#183B63]/30'
                      }`}
                    >
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A34A]">
                          {opt.subtitle}
                        </span>
                        <h3 className="mt-3 text-xl font-semibold">{opt.title}</h3>
                        <p
                          className={`mt-3 text-sm leading-relaxed ${
                            selected ? 'text-[#A9D4F5]/90' : 'text-[#64748B]'
                          }`}
                        >
                          {opt.description}
                        </p>
                      </div>
                      <div className="mt-7 pt-5 border-t border-current/15">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndividualId(opt.id);
                            applySelectionToForm(opt.intent);
                          }}
                          className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer ${
                            selected ? 'text-[#C9A34A]' : 'text-[#183B63]'
                          }`}
                        >
                          <span>Choose This Pathway</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 3. DIRECT PARTICIPATION FORM */}
      <section id="participate-form" className="py-20 sm:py-28 bg-[#FFFFFF] scroll-mt-24">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              kicker="Action Submission"
              title="Complete Your Application or Partnership Request."
              description="Pre-filled from your pathway choice above."
              align="center"
            />

            <GlassSurface variant="blue" className="mt-12 p-7 sm:p-12">
              {status === 'success' ? (
                <div className="py-10 text-center max-w-lg mx-auto">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#183B63] shadow-sm">
                    <CheckCircle2 className="h-7 w-7 text-[#C9A34A]" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[#183B63]">
                    Request Details Validated
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    Thank you, <strong className="text-[#183B63]">{formData.fullName}</strong>.
                    Your request for{' '}
                    <strong className="text-[#183B63]">{formData.enquiryFocus}</strong> has been
                    passed validation. This website has no configured submission destination yet, so the details were not sent.
                  </p>
                  <div className="mt-7">
                    <IOSButton
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          fullName: '',
                          email: '',
                          organisation: '',
                          enquiryFocus: SCHOOL_OPTIONS[0].intent,
                          message: '',
                        });
                      }}
                      variant="navy"
                    >
                      Submit Another Request
                    </IOSButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-2xl bg-[#183B63] text-white px-5 py-3.5 text-sm"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gi-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="gi-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/15 focus:border-[#C9A34A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gi-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="gi-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.org"
                        className="w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/15 focus:border-[#C9A34A] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gi-org"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-2"
                      >
                        {activeTab === 'schools'
                          ? 'School / Institution Name *'
                          : activeTab === 'funders'
                            ? 'Organisation / Foundation *'
                            : 'City or Affiliation (optional)'}
                      </label>
                      <input
                        id="gi-org"
                        type="text"
                        value={formData.organisation}
                        onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                        placeholder={
                          activeTab === 'schools'
                            ? 'e.g. Munyoro Secondary School'
                            : activeTab === 'funders'
                              ? 'Company, NGO, or foundation'
                              : 'City or community affiliation'
                        }
                        className="w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/15 focus:border-[#C9A34A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gi-focus"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-2"
                      >
                        Selected Pathway / Focus
                      </label>
                      <input
                        id="gi-focus"
                        type="text"
                        value={formData.enquiryFocus}
                        onChange={(e) => setFormData({ ...formData, enquiryFocus: e.target.value })}
                        className="w-full rounded-2xl bg-white px-4 py-3.5 text-sm font-medium text-[#183B63] border border-[#183B63]/15 focus:border-[#C9A34A] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="gi-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-2"
                    >
                      Details & Context *
                    </label>
                    <textarea
                      id="gi-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your school enrolment, hardware/training requirements, funding focus, or equipment donation details..."
                      className="w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#172B43] border border-[#183B63]/15 focus:border-[#C9A34A] transition-colors resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <p className="text-xs text-[#64748B]">
                      All submissions undergo validation and institutional review.
                    </p>
                    <IOSButton type="submit" variant="navy" size="lg" disabled={status === 'submitting'}>
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Request</span>
                          <ArrowRight className="h-4 w-4 text-[#C9A34A]" />
                        </>
                      )}
                    </IOSButton>
                  </div>
                </form>
              )}
            </GlassSurface>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
