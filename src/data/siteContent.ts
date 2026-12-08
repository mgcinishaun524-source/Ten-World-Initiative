export const SITE_IMAGES = {
  heroClassroom: {
    src: '/src/assets/images/hero_learners_laptops_1796708042943.jpg',
    alt: 'Secondary school students collaborating around laptops in a sunlit classroom in Zimbabwe',
    caption: 'Collaborative digital learning environment — illustrative editorial photography',
  },
  teacherGuidance: {
    src: '/src/assets/images/mission_teacher_guidance_1796708044899.jpg',
    alt: 'Educator guiding two secondary learners on a laptop in a bright classroom',
    caption: 'Educator-led digital literacy guidance — illustrative editorial photography',
  },
  ruralClassroom: {
    src: '/src/assets/images/digital_divide_classroom_1796708046357.jpg',
    alt: 'Sunlit rural secondary school classroom with wooden desks and open windows looking onto acacia trees',
    caption: 'Rural secondary classroom context — illustrative editorial photography',
  },
  hardwareLab: {
    src: '/src/assets/images/approach_hardware_lab_1796708044794.jpg',
    alt: 'Educational laptops, rugged student tablets, and networking router arranged on a clean light architectural surface',
    caption: 'Structured classroom hardware and connectivity kit — illustrative hardware study',
  },
  collaborativeStem: {
    src: '/src/assets/images/programmes_collaborative_stem_1796708049486.jpg',
    alt: 'Three students focused together on a digital research project using a laptop and notebooks',
    caption: 'Peer-to-peer digital study — illustrative editorial photography',
  },
  institutionalPartners: {
    src: '/src/assets/images/partnerships_connected_africa_1796708053756.jpg',
    alt: 'Educators and institutional leaders reviewing educational technology plans around a light timber table',
    caption: 'Institutional collaboration and planning — illustrative editorial photography',
  },
  classroomEngagement: {
    src: 'https://i.pinimg.com/736x/01/66/e0/0166e0984ae05ca86279f2c996e626e9.jpg',
    alt: 'Learners engaging directly with digital tools in a connected classroom setting',
    caption: 'Classroom technology participation — illustrative editorial photography',
  },
} as const;

export const ORGANISATION = {
  name: 'Ten World Initiative',
  positioning: "Technology Within Everyone's Reach.",
  tagline: "Technology Within Everyone's Reach. 1,000,000 People by 2035.",
  originSummary:
    'A Zimbabwean social enterprise uniting philanthropic purpose with a sustainable operating model to bridge the digital divide across Africa.',
  foundingStoryNote:
    'Rooted in expanding classroom technology from Munyoro Secondary School to ten schools — and connecting communities across Africa to the digital world.',
  ambitionTarget: {
    figure: '1,000,000',
    year: '2035',
    headline: '1,000,000 PEOPLE BY 2035',
    label: 'Future Institutional Ambition — Not a Current Achievement',
    disclaimer:
      'Long-term ambition across Africa, starting with underserved schools in Zimbabwe — not a retrospective achievement.',
  },
  vision:
    'An Africa where every learner and community, regardless of geography or circumstance, can reach transformative technology and digital skills.',
  mission:
    'Connect institutions with affordable technology, mobilise capital and partnerships, deliver digital-skills training, and sustain access through ongoing technical stewardship.',
};

export interface AudiencePathway {
  id: 'schools' | 'funders' | 'individuals';
  kicker: string;
  title: string;
  summary: string;
  needs: string[];
  ctaLabel: string;
  route: '/solutions' | '/get-involved';
  presetIntent: string;
}

export const AUDIENCE_PATHWAYS: AudiencePathway[] = [
  {
    id: 'schools',
    kicker: 'For Institutions',
    title: 'Schools & Institutions',
    summary:
      'Access classroom-ready computers, customised campus kits, teacher training, and ongoing technical maintenance without impossible retail upfront costs.',
    needs: [
      'Affordable computers & campus devices',
      'Customised school hardware packages',
      'Educator digital skills training',
      'Continuing technical support',
    ],
    ctaLabel: 'Apply for Technology',
    route: '/get-involved',
    presetIntent: 'School Technology Application',
  },
  {
    id: 'funders',
    kicker: 'For Partners',
    title: 'Corporates, NGOs & Foundations',
    summary:
      'Co-finance school technology deployments, sponsor complete training cohorts, or establish multi-school institutional partnerships with transparent reporting.',
    needs: [
      'Finance school technology access',
      'Sponsor full school cohorts',
      'Establish institutional partnerships',
      'Transparent commissioning oversight',
    ],
    ctaLabel: 'Fund Technology Access',
    route: '/get-involved',
    presetIntent: 'Institutional Funding & Sponsorship',
  },
  {
    id: 'individuals',
    kicker: 'For Champions',
    title: 'Individuals & Supporters',
    summary:
      'Back targeted school technology projects, contribute functional hardware, or champion sustainable digital inclusion starting in Zimbabwe.',
    needs: [
      'Sponsor school projects directly',
      'Donate laptops & learning equipment',
      'Support educator workshops',
      'Follow verified field updates',
    ],
    ctaLabel: 'Support Digital Inclusion',
    route: '/get-involved',
    presetIntent: 'Equipment Donation & Project Support',
  },
];

export const CHALLENGES = [
  {
    id: 'affordability',
    index: '01',
    title: 'Prohibitive hardware costs',
    summary:
      'Retail computer prices lock schools out of dependable laptops and digital equipment.',
    implication: 'Solved with institutional procurement & structured financing.',
  },
  {
    id: 'infrastructure',
    index: '02',
    title: 'Power & connectivity gaps',
    summary:
      'Unreliable electricity and limited bandwidth disrupt conventional online classrooms.',
    implication: 'Solved with offline-first content servers & solar-ready setups.',
  },
  {
    id: 'training',
    index: '03',
    title: 'Educator support gaps',
    summary:
      'Donated devices sit unused when teachers lack structured training and confidence.',
    implication: 'Solved with practical on-site teacher workshops & coaching.',
  },
  {
    id: 'maintenance',
    index: '04',
    title: 'Short-lived hardware pilots',
    summary:
      'Without spare parts and local technicians, minor device faults sideline entire labs.',
    implication: 'Solved with continuing technical stewardship built in.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    id: 'discover',
    step: '01',
    label: 'Discover needs',
    role: 'School Readiness Audit',
    description:
      'Assess school enrolment, classroom space, power reliability, existing teacher fluency, and budget rhythm before specifying a single device.',
    deliverable: 'Tailored school readiness profile & package specification.',
  },
  {
    id: 'build',
    step: '02',
    label: 'Build a suitable solution',
    role: 'Customised Design',
    description:
      'Configure durable laptops, rugged student devices, offline-capable curriculum libraries, and teacher workshops around real classroom schedules.',
    deliverable: 'Turnkey hardware, local networking & curriculum plan.',
  },
  {
    id: 'funding',
    step: '03',
    label: 'Connect funding',
    role: 'Blended Capital Engine',
    description:
      'Match school requirements with corporate sponsors, philanthropic grants, equipment donors, or flexible school-aligned payment arrangements.',
    deliverable: 'Funded acquisition structure removing upfront barriers.',
  },
  {
    id: 'support',
    step: '04',
    label: 'Provide technology and support',
    role: 'Lifelong Uptime',
    description:
      'Commission classroom infrastructure, deliver hands-on educator onboarding, and maintain spare-parts and technical support year after year.',
    deliverable: 'Sustained daily digital learning & accountable reporting.',
  },
];

export const SOLUTIONS_CATALOG = [
  {
    id: 'technology-access',
    code: '01',
    title: 'Technology Access',
    tag: 'Core Infrastructure',
    summary:
      'Connecting underserved schools and learning institutions directly to vetted computers, tablets, and offline-capable classroom hubs at sustainable pricing.',
    highlights: [
      'Direct institutional hardware procurement',
      'Flexible financing & co-investment alignment',
      'Curriculum-ready setup out of the box',
    ],
    ctaLabel: 'Apply for Technology Access',
    presetAudience: 'schools' as const,
    presetIntent: 'School Technology Application',
  },
  {
    id: 'customised-packages',
    code: '02',
    title: 'Customised Technology Packages',
    tag: 'Modular Tiers',
    summary:
      'Turnkey device cohorts—from Starter Classroom Packs to Solar-Ready Campus Labs—calibrated to each school’s enrolment, space, and power profile.',
    highlights: [
      'Classroom Starter (15 units + offline server)',
      'Connected Learning Lab (30 workstations + Wi-Fi)',
      'Resilient Campus Hub (solar-ready + regional mesh)',
    ],
    ctaLabel: 'Configure a School Package',
    presetAudience: 'schools' as const,
    presetIntent: 'Customised Package Enquiry',
  },
  {
    id: 'digital-skills-training',
    code: '03',
    title: 'Digital Skills Training',
    tag: 'Human Capacity',
    summary:
      'Practical educator onboarding, lesson integration coaching, and foundational STEM & computing fluency workshops so every device drives real learning.',
    highlights: [
      'Hands-on workshops tailored to school timetables',
      'Curriculum-aligned lesson integration guides',
      'Ongoing educator peer-mentorship network',
    ],
    ctaLabel: 'Request Digital Training',
    presetAudience: 'schools' as const,
    presetIntent: 'Digital Skills Training Request',
  },
  {
    id: 'technical-support',
    code: '04',
    title: 'Technical Support',
    tag: 'Continuous Uptime',
    summary:
      'Preventative hardware servicing, remote diagnostics, local technician escalation, and managed spare-parts reserves preventing classroom downtime.',
    highlights: [
      'Scheduled multi-term preventative checkups',
      'Rapid local troubleshooting & replacement pool',
      'Security, OS updates & asset health tracking',
    ],
    ctaLabel: 'Enquire About Support Cover',
    presetAudience: 'schools' as const,
    presetIntent: 'Technical Support Enquiry',
  },
  {
    id: 'sustainable-access',
    code: '05',
    title: 'Sustainable Technology Access',
    tag: 'Circular Stewardship',
    summary:
      'Long-horizon governance pairing catalytic grants, responsible school payment schedules, and circular equipment refresh cycles built to scale across Africa.',
    highlights: [
      'Blended philanthropic & commercial viability',
      'Refurbishment & responsible lifecycle pathways',
      'Transparent commissioning milestones per cohort',
    ],
    ctaLabel: 'Explore Funding & Circular Access',
    presetAudience: 'funders' as const,
    presetIntent: 'Institutional Funding & Sponsorship',
  },
];

export const IMPACT_PLACEHOLDERS = [
  {
    id: 'schools',
    metricLabel: 'Schools Supported',
    value: 'Pending Verification',
    unit: 'Accredited Partner Schools',
    definition:
      'Total primary and secondary institutions onboarded with verified technology packages and signed support agreements.',
    cadence: 'Verified quarterly upon commissioning.',
  },
  {
    id: 'learners',
    metricLabel: 'Learners Reached',
    value: 'Pending Verification',
    unit: 'Active Participating Students',
    definition:
      'Unique learners accessing structured digital learning sessions across participating classrooms.',
    cadence: 'Audited against school enrolment registers.',
  },
  {
    id: 'devices',
    metricLabel: 'Devices Commissioned',
    value: 'Pending Verification',
    unit: 'Managed Learning Units',
    definition:
      'Educational laptops, tablets, and local classroom servers commissioned under active technical stewardship.',
    cadence: 'Tracked via asset lifecycle registry.',
  },
  {
    id: 'communities',
    metricLabel: 'Project Locations',
    value: 'Zimbabwe · Starting Hub',
    unit: 'Priority Focus Corridor',
    definition:
      'Beginning with rural and peri-urban school clusters in Zimbabwe before scaling outward across Africa.',
    cadence: 'Updated as regional corridors open.',
  },
  {
    id: 'partnerships',
    metricLabel: 'Partner Alliances',
    value: 'Pending Verification',
    unit: 'Funding & Tech Partners',
    definition:
      'Formalised institutional collaborations across funders, OEM providers, educators, and community leaders.',
    cadence: 'Published strictly upon partner sign-off.',
  },
];

export const PROJECT_LOCATIONS = [
  {
    id: 'zimbabwe-starting',
    region: 'Zimbabwe (Starting Foundation)',
    status: 'Active Planning & Readiness Corridor',
    focus:
      'Validating ten-school cluster models starting from the Munyoro Secondary School spark across underserved rural and peri-urban districts.',
    schoolsFocus: 'Secondary & Primary School Readiness',
  },
  {
    id: 'southern-africa',
    region: 'Southern Africa Expansion',
    status: 'Target Planning Horizon',
    focus:
      'Extending proven financing, hardware-plus-training packages, and regional technical support hubs across neighbouring education networks.',
    schoolsFocus: 'Cross-Border Multi-School Clusters',
  },
  {
    id: 'pan-african-2035',
    region: 'Connected Africa Corridor (2035)',
    status: 'Long-Term Continental Ambition',
    focus:
      'Working alongside global funders, technology providers, and ministries toward our 1,000,000-people-by-2035 digital inclusion ambition.',
    schoolsFocus: 'Continental Digital Inclusion',
  },
];
