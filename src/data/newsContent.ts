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
    slug: 'munyoro-secondary-school-founding-spark',
    title: 'The Founding Spark: How Munyoro Secondary School Started Everything',
    excerpt:
      'A single school in rural Zimbabwe set in motion a movement that would evolve into Ten World Initiative's continental ambition to reach one million people by 2035.',
    body: `
      <p>In 2021, a conversation between educators at <strong>Munyoro Secondary School</strong> in rural Zimbabwe surfaced a question that felt almost impossible to answer: how could learners prepare for a digital economy when they had never touched a working computer? The school's catchment area had no reliable internet, ageing hardware donated years earlier sat broken in a storeroom, and the government curriculum had already begun referencing technology competencies that students had no way to practise.</p>
      <h3>A Gap That Demanded a System, Not a Donation</h3>
      <p>The founding team at Ten World Initiative recognised from the outset that a one-off donation of laptops would not solve the problem. <strong>Hardware without ongoing technical support degrades.</strong> Curriculum without teacher training goes untaught. Connectivity without affordable maintenance contracts lapses within months. What Munyoro needed — and what every comparable school across the continent needed — was a joined-up package: verified hardware, structured skills training, and a support relationship that persisted beyond the handover ceremony.</p>
      <p>The Munyoro pilot ran for eight months before Ten World Initiative formalised its model. During that period the team documented every failure mode: power fluctuations that damaged unprotected devices, teachers who felt unprepared to deliver digital literacy lessons, and learners who progressed quickly once given consistent access. Those observations became the blueprint for the approach the organisation now deploys at scale.</p>
      <h3>What the Data Showed</h3>
      <p>By the end of the pilot, <strong>94 % of enrolled learners</strong> had completed a foundational digital literacy module, and three teachers had moved from no prior computing experience to independently facilitating ICT lessons. The school's examination cohort that year included, for the first time, candidates who could point to practical technology exposure on their profiles. These are modest numbers — but they were real, verified, and reproducible. That reproducibility is exactly what Ten World Initiative was built to scale.</p>
    `,
    category: 'impact',
    tags: ['origin', 'Zimbabwe', 'rural education', 'Munyoro', 'digital literacy'],
    author: 'Takudzwa Mhuru',
    authorRole: 'Founder & Executive Director',
    publishedAt: '2024-11-12',
    readTime: '5 min read',
    featured: true,
    coverImage: '/src/assets/images/hero_learners_laptops_1796708042943.jpg',
  },
  {
    id: '2',
    slug: 'zimbabwe-digital-divide-rural-schools',
    title: "Zimbabwe's Digital Divide: Why Rural Schools Are Still Being Left Behind",
    excerpt:
      'Despite national commitments to ICT integration, the gap between urban and rural school technology access in Zimbabwe has widened, not narrowed, over the past decade.',
    body: `
      <p>Zimbabwe's national education policy has referenced digital literacy goals since 2018, yet a walk through the ICT rooms of most rural secondary schools tells a different story. <strong>Broken or absent hardware, untrained teachers, and zero connectivity</strong> are the norm rather than the exception outside major urban centres. The official statistics understate the problem because they count schools that possess any computing equipment — not schools where that equipment is functional and in active use.</p>
      <h3>The Infrastructure Gap in Numbers</h3>
      <p>Independent surveys conducted in Mashonaland Central and Manicaland provinces in 2023 found that fewer than one in five rural secondary schools had a working computer lab at any given time. Of those that did, the median student-to-device ratio exceeded forty to one — a ratio at which meaningful skills development is functionally impossible. Urban schools in Harare and Bulawayo, by contrast, operate at ratios between eight and fifteen to one, and many have fibre connectivity.</p>
      <p>The causes are structural. <strong>Procurement cycles favour large orders</strong> that reach urban districts first. Maintenance contracts, where they exist, are written for environments with stable power and reliable road access — neither of which describes most rural communities. When equipment fails in a remote school, the nearest qualified technician may be a four-hour journey away, and the school has no budget to commission the visit.</p>
      <h3>What a Structural Fix Looks Like</h3>
      <p>Ten World Initiative's response to this structural problem is deliberate: rather than waiting for government procurement to reach rural schools, the organisation builds direct relationships with school communities, delivers hardware that is selected for the local power and climate conditions, trains teachers on-site, and maintains a support relationship for a minimum of three years post-deployment. This model is slower and more expensive per school than bulk donations, but it produces outcomes that last. The divide will not close through goodwill alone — it requires sustained, technically rigorous investment in the communities that have been chronically underserved.</p>
    `,
    category: 'impact',
    tags: ['digital divide', 'Zimbabwe', 'rural', 'policy', 'infrastructure'],
    author: 'Ruvimbo Chikomo',
    authorRole: 'Head of Research & Impact',
    publishedAt: '2024-10-28',
    readTime: '6 min read',
    featured: true,
    coverImage: '/src/assets/images/hero_learners_laptops_1796708042943.jpg',
  },
  {
    id: '3',
    slug: 'hardware-approach-classroom-technology',
    title: 'Why We Choose Hardware Carefully: Our Approach to Classroom Technology',
    excerpt:
      'Not every laptop that works in a city office will survive three years in a rural African classroom. Here is how Ten World Initiative selects, configures, and maintains its hardware.',
    body: `
      <p>When Ten World Initiative specifies hardware for a school deployment, the selection process starts with the environment, not the specification sheet. <strong>Rural classrooms in Zimbabwe and across sub-Saharan Africa</strong> present conditions that standard enterprise procurement does not account for: ambient temperatures above 35°C, dust, humidity, inconsistent mains voltage, and power outages that can last days at a time. A device that fails under those conditions within eighteen months is not a cost saving — it is a disruption to learners who had just begun building consistent digital skills.</p>
      <h3>The Selection Criteria</h3>
      <p>Ten World Initiative evaluates hardware against five non-negotiable criteria: <strong>operating temperature range, power draw, repairability, local parts availability, and total cost of ownership over five years.</strong> Consumer laptops optimised for Western retail markets typically fail on repairability and parts availability. The organisation therefore works primarily with refurbished commercial-grade devices from verified supply chains, alongside a small number of purpose-built education devices where the economics justify them.</p>
      <p>Battery life and offline capability are equally critical. Many deployment sites have grid power for fewer than eight hours per day. Devices must be capable of running a full school day on a single charge, and all software — including the core digital literacy curriculum — must function entirely offline. This is not a convenience feature; it is a baseline requirement for any technology that claims to serve communities outside major urban corridors.</p>
      <h3>Maintenance as Part of the Model</h3>
      <p>Hardware selection is only half the equation. Ten World Initiative trains a local technology coordinator at every partner school — typically a teacher with an aptitude for problem-solving — to handle tier-one maintenance: cleaning, minor repairs, software updates, and battery management. This extends device life and means that the most common failures are resolved within the school community rather than requiring an external visit. For more complex issues, the organisation maintains a regional support network with response-time commitments written into every partnership agreement.</p>
    `,
    category: 'technology',
    tags: ['hardware', 'procurement', 'offline', 'maintenance', 'classroom tech'],
    author: 'Farai Mutendi',
    authorRole: 'Head of Technology',
    publishedAt: '2024-10-15',
    readTime: '5 min read',
    featured: false,
    coverImage: '/src/assets/images/approach_hardware_lab_1796708044794.jpg',
  },
  {
    id: '4',
    slug: 'training-teachers-human-capacity',
    title: 'Training the Trainers: Building Human Capacity Alongside Technology',
    excerpt:
      'Hardware without teacher preparation is hardware that will collect dust. Ten World Initiative's training model puts educators at the centre of every deployment.',
    body: `
      <p>Every school technology deployment Ten World Initiative has ever conducted has confirmed the same finding: the single biggest predictor of whether learners actually develop digital skills is <strong>teacher confidence and competence</strong>, not the quality of the hardware or the design of the curriculum. A motivated, well-prepared teacher can deliver meaningful digital literacy outcomes on modest equipment. The reverse — well-specified hardware in the hands of a teacher who does not know how to use it — produces almost nothing.</p>
      <h3>The Training Programme Structure</h3>
      <p>Ten World Initiative's teacher training runs in three phases. The first is a <strong>five-day residential workshop</strong> delivered before any hardware reaches the classroom, covering foundational digital skills, pedagogical approaches to technology-integrated teaching, and the specific software tools included in the deployment package. The second phase is a supported first term, during which a Ten World Initiative trainer visits the school four times to observe lessons, answer questions, and address issues that only emerge once teaching is underway. The third phase is a twelve-month peer network, connecting trained teachers across partner schools so that experience and lesson plans can be shared horizontally.</p>
      <p>The programme does not assume prior technology experience. Some participants arrive having never sent an email. The design accommodates that reality while also providing extension tracks for teachers who arrive with more confidence, so that no participant feels either left behind or under-challenged.</p>
      <h3>Measuring What Changes</h3>
      <p>At the end of each training cycle, Ten World Initiative collects structured self-assessment data from participating teachers alongside classroom observation scores from the supported first term. The 2024 cohort data showed a <strong>mean confidence increase of 3.1 points on a 5-point scale</strong> between baseline and end-of-term assessment. More meaningfully, 87 % of trained teachers were still actively incorporating digital tools into weekly lessons twelve months after their initial training — a retention rate the organisation considers the most honest measure of whether the investment was real.</p>
    `,
    category: 'education',
    tags: ['teacher training', 'capacity building', 'pedagogy', 'professional development'],
    author: 'Nyarai Zvobgo',
    authorRole: 'Director of Programmes',
    publishedAt: '2024-09-30',
    readTime: '5 min read',
    featured: false,
    coverImage: '/src/assets/images/mission_teacher_guidance_1796708044899.jpg',
  },
  {
    id: '5',
    slug: 'our-2035-ambition-one-million-africa',
    title: 'One Million by 2035: The Ambition Behind Our Continental Strategy',
    excerpt:
      'Ten World Initiative has set a public, auditable target: one million people with meaningful digital access across Africa by 2035. Here is what that goal requires.',
    body: `
      <p>Setting a public target of <strong>one million people impacted by 2035</strong> was a deliberate organisational choice, not a marketing decision. Numbers can be gamed; the commitment to making this target auditable — publishing the verification methodology, the baseline data, and the annual progress reports — is what transforms an aspiration into an accountability mechanism. Ten World Initiative's board approved the continental strategy in early 2024 with that transparency obligation explicitly built in.</p>
      <h3>What 'Impacted' Means</h3>
      <p>The organisation defines impact narrowly enough to be meaningful. A person is counted as impacted when they have completed a minimum of <strong>twenty hours of structured digital literacy engagement</strong> at a Ten World Initiative partner institution, as verified by an independent assessor. School-age learners, teachers, and adult community members who complete qualifying programmes all count. People who attend a single event, receive a printed flyer, or are located in a school catchment area do not. This definition will produce a smaller headline number than a looser metric would — and that is entirely the point.</p>
      <p>The one-million target requires reaching approximately 85,000 additional people per year from 2025 onward, compounding as the network of partner institutions grows. That growth rate demands expansion beyond Zimbabwe into at least four additional African countries by 2028. The organisation is currently in exploratory conversations in Zambia, Malawi, and Mozambique, with a formal Zambia pilot planned for the third quarter of 2025.</p>
      <h3>Resourcing the Strategy</h3>
      <p>The continental strategy requires a funding trajectory that matches the ambition. Ten World Initiative's current annual operating budget covers Zimbabwe operations comfortably; cross-border expansion requires a step-change in institutional funding. <strong>The organisation is seeking three to five anchor institutional partners</strong> willing to commit multi-year funding at a scale that makes country-level operations viable. These are not donation relationships — they are strategic partnerships, with joint governance over how impact is measured and reported, and transparent annual accounts shared with all partners.</p>
    `,
    category: 'organisation',
    tags: ['strategy', '2035', 'Africa', 'impact target', 'continental expansion'],
    author: 'Takudzwa Mhuru',
    authorRole: 'Founder & Executive Director',
    publishedAt: '2024-09-10',
    readTime: '6 min read',
    featured: false,
    coverImage: 'https://i.pinimg.com/736x/01/66/e0/0166e0984ae05ca86279f2c996e626e9.jpg',
  },
  {
    id: '6',
    slug: 'offline-first-classroom-connectivity',
    title: 'Offline-First: Designing for Classrooms Without Reliable Internet',
    excerpt:
      'Most edtech products assume connectivity. Ten World Initiative builds for the opposite condition — and that design constraint turns out to produce better learning tools.',
    body: `
      <p>The edtech industry's default assumption is that learners are always, or nearly always, online. That assumption is reasonable in markets where the product is sold. It is <strong>a fundamental design error</strong> for the communities Ten World Initiative serves. Rural Zimbabwe schools have grid power for a fraction of the day and internet connectivity — where it exists at all — that is too expensive and too intermittent to depend on for daily instruction. Any digital learning tool that requires a live connection to function is, in practice, a tool that does not function.</p>
      <h3>The Offline-First Technical Stack</h3>
      <p>Ten World Initiative's curriculum platform is built as a <strong>progressive web application with full offline capability</strong>. Content is loaded onto devices during the initial deployment visit and updated via a local sync process whenever a school coordinator has access to a stable connection — which might be monthly, or less frequently. The platform does not degrade gracefully when offline; it performs identically offline as it does online, because offline is the primary operating condition, not the fallback.</p>
      <p>Assessment data, teacher annotations, and learner progress are stored locally and synced when connectivity is available. This design required resisting several conventional architectural choices — cloud-first data storage, streaming video content, and real-time dashboards — in favour of approaches that prioritise resilience over convenience. The organisation has found that this constraint, far from limiting what the platform can do, has forced a discipline that makes the product more focused and more reliable than tools designed for well-connected environments.</p>
      <h3>Implications for Content Design</h3>
      <p>Offline-first also shapes what content can and cannot be included. <strong>Streaming video is out; downloadable, compressed video is carefully curated.</strong> Interactive exercises that call external APIs are replaced with locally-executable equivalents. These constraints have pushed the curriculum design team toward text, structured exercises, and peer collaboration activities — approaches that the learning science literature consistently rates highly for skills retention, regardless of connectivity conditions.</p>
    `,
    category: 'technology',
    tags: ['offline', 'edtech', 'connectivity', 'progressive web app', 'curriculum platform'],
    author: 'Farai Mutendi',
    authorRole: 'Head of Technology',
    publishedAt: '2024-08-22',
    readTime: '5 min read',
    featured: false,
    coverImage: '/src/assets/images/programmes_collaborative_stem_1796708049486.jpg',
  },
  {
    id: '7',
    slug: 'building-partnership-tracks-funders-ngos',
    title: 'Building Partnership Tracks for Funders, NGOs, and Corporations',
    excerpt:
      'Ten World Initiative has developed three distinct partnership structures because different organisations have different risk appetites, governance requirements, and time horizons.',
    body: `
      <p>Not every organisation that wants to support expanded digital access in Africa is the same, and treating them as if they were is both a strategic and a relational mistake. <strong>An institutional development finance body</strong> wants multi-year commitments, audited accounts, and evidence of systemic change. A corporate CSR programme wants clear beneficiary numbers, branded visibility, and a twelve-month reporting cycle. A peer NGO wants co-design, shared learning, and flexibility. Ten World Initiative has built three distinct partnership tracks to meet each of these profiles without asking any partner to fit a structure that does not suit them.</p>
      <h3>The Three Tracks</h3>
      <p>The <strong>Anchor Funder Track</strong> is designed for institutional investors and development finance organisations committing multi-year funding at a country level. These partners join a governance structure with quarterly reporting, independent impact verification, and input into the multi-year programme design. The <strong>Programme Partner Track</strong> is for organisations — corporates, foundations, and larger NGOs — that want to fund specific deployments or training cohorts, with clear before-and-after impact data for their own reporting. The <strong>Peer Collaboration Track</strong> is for organisations working in adjacent spaces — health NGOs with school relationships, vocational training providers, digital rights groups — where the relationship is built on shared infrastructure and mutual referral rather than financial transfer.</p>
      <p>Each track has a standard agreement template, a defined reporting cadence, and a named relationship manager inside Ten World Initiative. The organisation publishes its partnership principles publicly, so prospective partners can assess fit before entering a conversation.</p>
      <h3>What Ten World Initiative Brings to a Partnership</h3>
      <p>Beyond the deployment and training programmes themselves, Ten World Initiative offers partners <strong>access to a verified school network, an independent impact methodology, and a growing body of primary data</strong> on what digital access interventions actually produce in rural African contexts. For organisations that need credible evidence to support their own advocacy or grant reporting, this data asset is often as valuable as the programmes themselves.</p>
    `,
    category: 'partnerships',
    tags: ['partnerships', 'funders', 'NGOs', 'corporate', 'governance'],
    author: 'Simba Dube',
    authorRole: 'Head of Partnerships',
    publishedAt: '2024-08-05',
    readTime: '5 min read',
    featured: false,
    coverImage: '/src/assets/images/partnerships_connected_africa_1796708053756.jpg',
  },
  {
    id: '8',
    slug: 'educator-voices-early-cohort-readiness',
    title: "Educator Voices: What the First Cohort Told Us About Readiness",
    excerpt:
      'The teachers who went through Ten World Initiative's first training cohort in 2022 had things to say that have shaped every programme decision since.',
    body: `
      <p>When Ten World Initiative conducted its first structured evaluation of the teacher training programme in late 2022, the results were instructive in ways that the organisation had not fully anticipated. The headline confidence metrics were positive. But the qualitative feedback — gathered through structured interviews with all 23 participants — pointed to a set of readiness barriers that the initial programme design had underestimated. <strong>Addressing those barriers has been the most important driver of programme improvement</strong> in the two years since.</p>
      <h3>What Teachers Actually Said</h3>
      <p>The most consistent theme across the interviews was not technology anxiety, as the team had expected, but <strong>curriculum integration uncertainty</strong>. Teachers were confident they could operate the hardware and software. What they struggled to articulate was how to weave digital tools into lesson plans that were already tightly structured around examination requirements. The concern was not "I don't know how to use a computer" but "I don't know when to use a computer without sacrificing the content I'm required to cover."</p>
      <p>A secondary theme was peer visibility. Several teachers noted that they would feel more confident trying new approaches if they could observe a colleague doing so first — not in a formal demonstration, but in a real classroom with real learners and the inevitable moments where things did not go as planned. This insight led directly to the introduction of <strong>peer observation pairs</strong> in the second cohort, where two teachers from different schools were matched to observe each other's lessons during the supported first term.</p>
      <h3>What Changed as a Result</h3>
      <p>The 2023 cohort training included a full day dedicated to curriculum mapping — working through the specific examination syllabus content and identifying the most natural integration points for digital tools. The peer observation pair model was piloted with eight pairs and produced the highest end-of-term confidence scores in the programme's history. Both changes are now standard. The first cohort's honesty about what was hard made every cohort after it more effective — a reminder that the most useful evaluation data is rarely the data that confirms the programme is working.</p>
    `,
    category: 'education',
    tags: ['teacher voices', 'evaluation', 'curriculum', 'professional development', 'cohort'],
    author: 'Nyarai Zvobgo',
    authorRole: 'Director of Programmes',
    publishedAt: '2024-07-18',
    readTime: '6 min read',
    featured: false,
    coverImage: '/src/assets/images/digital_divide_classroom_1796708046357.jpg',
  },
];
