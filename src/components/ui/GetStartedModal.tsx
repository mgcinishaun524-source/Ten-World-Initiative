import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Landmark,
  Loader2,
  School,
  X,
} from 'lucide-react';
import { useRouter } from '../../lib/router';

type AudienceKey = 'schools' | 'funders' | 'individuals';

const AUDIENCE_ACTIONS: Record<
  AudienceKey,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    subtitle: string;
    intents: string[];
    orgLabel: string;
    orgPlaceholder: string;
  }
> = {
  schools: {
    label: 'Schools & Institutions',
    icon: School,
    subtitle: 'Apply for classroom technology packages, educator training, or ongoing support.',
    intents: [
      'School Technology Application',
      'Customised Package Enquiry',
      'Digital Skills Training Request',
      'Technical Support Enquiry',
    ],
    orgLabel: 'School or Institution Name *',
    orgPlaceholder: 'e.g. Munyoro Secondary School',
  },
  funders: {
    label: 'Corporates, NGOs & Foundations',
    icon: Landmark,
    subtitle: 'Finance technology access, sponsor cohorts, or form an institutional partnership.',
    intents: [
      'Institutional Funding & Sponsorship',
      'Sponsor a School Cohort',
      'Hardware / Connectivity OEM Partnership',
      'Education & Training Partnership',
    ],
    orgLabel: 'Organisation / Foundation *',
    orgPlaceholder: 'Your company, NGO, or foundation',
  },
  individuals: {
    label: 'Individuals & Supporters',
    icon: HeartHandshake,
    subtitle: 'Sponsor a school project, donate functional equipment, or support digital skills.',
    intents: [
      'Equipment Donation & Project Support',
      'Sponsor a Classroom Workstation',
      'Volunteer Technical Expertise',
    ],
    orgLabel: 'Affiliation or City (optional)',
    orgPlaceholder: 'e.g. Harare / Diaspora Supporter',
  },
};

export function GetStartedModal() {
  const { actionModalOpen, actionPreset, closeActionModal, navigate } = useRouter();

  const [audience, setAudience] = useState<AudienceKey>('schools');
  const [intent, setIntent] = useState(AUDIENCE_ACTIONS.schools.intents[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!actionModalOpen) return;
    const nextAudience = actionPreset?.audience ?? 'schools';
    setAudience(nextAudience);
    const available = AUDIENCE_ACTIONS[nextAudience].intents;
    const matchedIntent =
      actionPreset?.intent && available.includes(actionPreset.intent)
        ? actionPreset.intent
        : available[0];
    setIntent(matchedIntent);
    setStatus('idle');
    setErrorMsg('');
  }, [actionModalOpen, actionPreset]);

  useEffect(() => {
    if (!actionModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeActionModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [actionModalOpen, closeActionModal]);

  const handleAudienceSwitch = (next: AudienceKey) => {
    setAudience(next);
    setIntent(AUDIENCE_ACTIONS[next].intents[0]);
    setErrorMsg('');
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (audience !== 'individuals' && !organisation.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your school or organisation name.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 550);
  };

  const config = AUDIENCE_ACTIONS[audience];

  return (
    <AnimatePresence>
      {actionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-started-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeActionModal}
            className="fixed inset-0 bg-[#102B49]/40 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* iOS Frosted Glass Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-[2rem] bg-[#FFFFFF]/95 backdrop-blur-2xl border border-[#183B63]/12 shadow-[0_32px_72px_-16px_rgba(16,43,73,0.35)] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#183B63]/10 bg-[#F5F8FC]/85 px-6 py-5 sm:px-8">
              <div>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
                  Ten World Initiative · Direct Action
                </span>
                <h2
                  id="get-started-modal-title"
                  className="mt-1 text-xl sm:text-2xl font-semibold text-[#183B63]"
                >
                  How Would You Like to Participate?
                </h2>
              </div>
              <button
                type="button"
                onClick={closeActionModal}
                aria-label="Close modal"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#183B63] border border-[#183B63]/12 hover:bg-[#EAF4FC] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {status === 'success' ? (
              <div className="px-6 py-12 sm:px-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF4FC] text-[#183B63]">
                  <CheckCircle2 className="h-7 w-7 text-[#C9A34A]" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-[#183B63]">
                  Request Details Validated
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B] max-w-md mx-auto">
                  Thank you, <strong className="text-[#183B63]">{fullName}</strong>. Your{' '}
                  <strong className="text-[#183B63]">{intent}</strong>                   request under{' '}
                  <strong className="text-[#183B63]">{config.label}</strong> passed validation.
                  This website has no configured submission destination yet, so the details were not sent.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFullName('');
                      setEmail('');
                      setOrganisation('');
                      setNotes('');
                      closeActionModal();
                    }}
                    className="rounded-full bg-[#183B63] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#102B49] transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/get-involved')}
                    className="rounded-full bg-[#EAF4FC] text-[#183B63] px-6 py-2.5 text-sm font-medium hover:bg-[#d9ecfb] transition-colors cursor-pointer"
                  >
                    Explore All Pathways
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
                {/* 1. iOS Segmented Audience Switcher */}
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B] mb-2.5">
                    1. Select Your Role
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl bg-[#F5F8FC] p-1.5 border border-[#183B63]/10">
                    {(Object.keys(AUDIENCE_ACTIONS) as AudienceKey[]).map((key) => {
                      const item = AUDIENCE_ACTIONS[key];
                      const Icon = item.icon;
                      const active = audience === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleAudienceSwitch(key)}
                          className={`flex items-center justify-center sm:justify-start gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-[12.5px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#183B63] text-white shadow-sm'
                              : 'text-[#64748B] hover:text-[#183B63] hover:bg-white/70'
                          }`}
                        >
                          <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#C9A34A]' : ''}`} />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-[#64748B]">{config.subtitle}</p>
                </div>

                {/* 2. Specific Action Selection */}
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B] mb-2.5">
                    2. Choose Action Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {config.intents.map((item) => {
                      const active = intent === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setIntent(item)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                            active
                              ? 'bg-[#EAF4FC] text-[#183B63] border-[#183B63]/40 shadow-xs'
                              : 'bg-white text-[#64748B] border-[#183B63]/12 hover:border-[#183B63]/30 hover:text-[#183B63]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#183B63] text-white px-4 py-3 text-xs sm:text-sm"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* 3. Fast Intake Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl bg-[#F5F8FC] px-3.5 py-2.5 text-sm text-[#172B43] border border-[#183B63]/12 focus:bg-white focus:border-[#C9A34A] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.org"
                      className="w-full rounded-xl bg-[#F5F8FC] px-3.5 py-2.5 text-sm text-[#172B43] border border-[#183B63]/12 focus:bg-white focus:border-[#C9A34A] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-org"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-1.5"
                  >
                    {config.orgLabel}
                  </label>
                  <input
                    id="modal-org"
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder={config.orgPlaceholder}
                    className="w-full rounded-xl bg-[#F5F8FC] px-3.5 py-2.5 text-sm text-[#172B43] border border-[#183B63]/12 focus:bg-white focus:border-[#C9A34A] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-notes"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#183B63] mb-1.5"
                  >
                    Key Requirements or Notes
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly tell us about learner numbers, hardware needs, training goals, or sponsorship focus..."
                    className="w-full rounded-xl bg-[#F5F8FC] px-3.5 py-2.5 text-sm text-[#172B43] border border-[#183B63]/12 focus:bg-white focus:border-[#C9A34A] transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-[#183B63]/10">
                  <button
                    type="button"
                    onClick={() => navigate('/get-involved')}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#183B63] hover:text-[#C9A34A] transition-colors cursor-pointer"
                  >
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Open Full Participation Hub</span>
                  </button>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#102B49] hover:bg-[#183B63] px-7 py-3 min-h-[44px] text-sm font-medium text-white shadow-[0_10px_24px_-6px_rgba(16,43,73,0.35)] transition-all active:scale-[0.97] disabled:opacity-60 cursor-pointer"
                  >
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
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
