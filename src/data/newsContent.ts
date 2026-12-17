export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: 'impact' | 'technology' | 'partnerships' | 'education' | 'organisation';
  tags: string[];
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  featured: boolean;
  coverImage: string;
}

export const NEWS_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'impact', label: 'Impact' },
  { id: 'technology', label: 'Technology' },
  { id: 'partnerships', label: 'Partnerships' },
  { id: 'education', label: 'Education' },
  { id: 'organisation', label: 'Organisation' },
] as const;

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: '1',
    slug: 'technology-access-for-schools',
    title: 'Technology Access Begins with the Needs of the Institution',
    excerpt: 'How Ten World Initiative helps schools identify suitable devices and practical routes to technology access.',
    body: `
      <p>Every institution has different needs. The starting point for technology access is a clear assessment of learner numbers, teaching goals, available space, power and connectivity, and budget.</p>
      <h3>Technology Within the Institution</h3>
      <p>Ten World Initiative focuses on suitable technology packages rather than one standard device bundle. Options may include teacher devices, classroom presentation equipment, learner computers or tablets, networking and practical support.</p>
      <h3>Practical Access Routes</h3>
      <p>Institutions may consider direct purchase, agreed payment arrangements subject to supplier terms, phased expansion or sponsor-supported access. Ten World Initiative facilitates access and partnerships; independent suppliers handle equipment sales and credit arrangements.</p>
    `,
    category: 'technology',
    tags: ['schools', 'technology access', 'packages'],
    author: 'Ten World Initiative',
    authorRole: 'Editorial',
    publishedAt: '2026-12-17',
    readTime: '3 min read',
    featured: true,
    coverImage: '/src/assets/images/approach_hardware_lab_1796708044794.jpg',
  },
  {
    id: '2',
    slug: 'practical-digital-skills',
    title: 'Practical Digital Skills for Teachers, Learners and Communities',
    excerpt: 'Why accessible, practical training is central to helping technology create meaningful opportunity.',
    body: `
      <p>Digital access is most useful when the people using it have the skills and confidence to apply it. Ten World Initiative provides practical training for teachers, learners and communities.</p>
      <h3>Designed for Real Use</h3>
      <p>Training is intended to support everyday teaching, learning and digital participation. It prioritises hands-on practice over purely theoretical learning.</p>
      <h3>Developing Digital Trainers</h3>
      <p>Ten World Initiative supports the development of young digital trainers so practical skills can continue to spread within schools and communities.</p>
    `,
    category: 'education',
    tags: ['training', 'teachers', 'digital skills'],
    author: 'Ten World Initiative',
    authorRole: 'Editorial',
    publishedAt: '2026-12-17',
    readTime: '3 min read',
    featured: true,
    coverImage: '/src/assets/images/mission_teacher_guidance_1796708044899.jpg',
  },
  {
    id: '3',
    slug: 'five-flagship-packages',
    title: 'Five Technology Packages Built Around Institutional Needs',
    excerpt: 'An overview of the five flagship technology packages available for schools and institutions.',
    body: `
      <p>Ten World Initiative launches with five flagship technology packages: Teacher Essentials, Smart Classroom, Digital Learning Lab, Mobile Learning and Smart Administration.</p>
      <h3>Find the Right Starting Point</h3>
      <p>Each package is proposed around a clear use case. Final components, configurations and quotations depend on institutional needs, supplier availability and assessment.</p>
      <h3>Approved Service Standards</h3>
      <p>Package commitments include installation, practical training, a minimum six-month warranty and the first three months of technical support. Optional annual maintenance may be available.</p>
    `,
    category: 'technology',
    tags: ['Teacher Essentials', 'Smart Classroom', 'Digital Learning Lab', 'Mobile Learning', 'Smart Administration'],
    author: 'Ten World Initiative',
    authorRole: 'Editorial',
    publishedAt: '2026-12-17',
    readTime: '3 min read',
    featured: false,
    coverImage: '/src/assets/images/approach_hardware_lab_1796708044794.jpg',
  },
  {
    id: '4',
    slug: 'partnerships-for-digital-inclusion',
    title: 'Partnerships That Turn Opportunity into Access',
    excerpt: 'How organisations and individuals can contribute to affordable technology access and digital skills programmes.',
    body: `
      <p>Ten World Initiative connects partners with institutions and communities that need technology access.</p>
      <h3>Ways to Participate</h3>
      <p>Partners may sponsor technology packages, donate usable equipment, support digital skills programmes or collaborate on community digital inclusion initiatives.</p>
      <h3>Start a Partnership Conversation</h3>
      <p>Partnerships are shaped around clear needs and verified scope. Organisations and individuals can make an enquiry through the partnerships pathway.</p>
    `,
    category: 'partnerships',
    tags: ['partnership', 'sponsorship', 'equipment donation'],
    author: 'Ten World Initiative',
    authorRole: 'Editorial',
    publishedAt: '2026-12-17',
    readTime: '3 min read',
    featured: false,
    coverImage: '/src/assets/images/partnerships_connected_africa_1796708053756.jpg',
  },
  {
    id: '5',
    slug: '2035-digital-inclusion-ambition',
    title: '1 Million People. One Connected Africa.',
    excerpt: 'Ten World Initiative’s 2035 ambition for meaningful technology access across Africa.',
    body: `
      <p>Ten World Initiative aspires to enable meaningful access to technology and digital opportunities for one million people across Africa by 2035.</p>
      <h3>Starting in Zimbabwe</h3>
      <p>The initiative starts with underserved schools and communities in Zimbabwe, with the ambition to expand through partnerships and sustainable delivery models.</p>
      <h3>Purpose-Led Growth</h3>
      <p>The ambition is supported by technology access, practical training and partnerships. Progress figures should be presented only when verified.</p>
    `,
    category: 'organisation',
    tags: ['2035', 'Africa', 'digital inclusion'],
    author: 'Ten World Initiative',
    authorRole: 'Editorial',
    publishedAt: '2026-12-17',
    readTime: '3 min read',
    featured: false,
    coverImage: '/src/assets/images/earth_globe_hero.jpg',
  },
];
