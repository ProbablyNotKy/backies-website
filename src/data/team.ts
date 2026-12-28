export type Job = 'laptop' | 'design' | 'media' | 'printing' | 'delivery';
export const jobNames: Record<Job, string> = { laptop: 'Laptop cleaning', design: 'Slides and posters', media: 'Photo and video', printing: 'Printing', delivery: 'Delivery' };

export type Member = {
  slug: string;
  name: string;
  full: string;
  letter: 'B' | 'A' | 'C' | 'K' | 'i' | 'E' | 'S';
  role: string;
  duties: string[];
  /** Their own service sales by type (RM), from the group's financial report. */
  jobs: Partial<Record<Job, number>>;
  /** Their share of the RM509 expo sales. */
  expo: number;
  sales: number;
  /** Their seventh of the monthly running costs. The rest of `expenses` is their seventh of the expo costs. */
  monthly: number;
  expenses: number;
  profit: number;
  problem: string;
  solution: string;
  /** What changed after the fix, from the group's own notes. */
  worked: string;
  sections: { label: string; href: string }[];
  portfolio?: string;
};

/** In the order their initials spell BACKiES. */
export const team: Member[] = [
  {
    slug: 'bradley', name: 'Bradley', full: 'Bradley Benedict Touni', letter: 'B',
    role: 'Executive Secretary',
    duties: ['Keeps meeting minutes and action items', 'Files order logs in one shared folder'],
    jobs: { laptop: 40, printing: 50, design: 40 }, expo: 72.72,
    sales: 202.72, monthly: 23.43, expenses: 43.76, profit: 158.96,
    problem: 'Meeting minutes, order logs and action items went missing.',
    solution: 'Use standard templates and write a short note after every meeting, all kept in one shared folder.',
    worked: 'Quick notes after each meeting and order logs in a shared folder meant nobody had to scroll through old messages to remember what we agreed on.',
    sections: [
      { label: 'Services', href: '/services' },
      { label: 'Conclusion', href: '/journey#conclusion' },
    ],
    portfolio: 'https://ibex-q24wrv.my.canva.site/',
  },
  {
    slug: 'ashton', name: 'Ashton', full: 'Ashton Au Jin Wei', letter: 'A',
    role: 'Assistant Manager',
    duties: ['Tracks tasks and steps in when the Manager is tied up', 'Answers customers on WhatsApp'],
    jobs: { laptop: 90, media: 45 }, expo: 72.72,
    sales: 207.72, monthly: 23.43, expenses: 43.76, profit: 163.96,
    problem: 'Nobody was overseeing the work when the Manager was tied up with coursework.',
    solution: 'Track every task, and step in through meetings to keep the work moving.',
    worked: 'Tracking tasks and setting short check-ins kept the work moving, even when other responsibilities piled up on the Manager.',
    sections: [{ label: 'Achievements', href: '/achievements' }],
    portfolio: 'https://sea-turtle-8rzd1w.my.canva.site/',
  },
  {
    slug: 'caleb', name: 'Caleb', full: 'Caleb Christinillus', letter: 'C',
    role: 'Finance and Accounting',
    duties: ['Records every sale, receipt and expense', 'Prepares the financial statements'],
    jobs: { laptop: 90, design: 15, printing: 40 }, expo: 72.71,
    sales: 217.71, monthly: 23.43, expenses: 43.76, profit: 173.95,
    problem: 'Jobs were at risk of being underpriced because consumables and petrol were not tracked.',
    solution: 'Log every transaction and receipt straight away, then reconcile the records every week.',
    worked: 'Logging receipts straight away, including ink, thermal paste and petrol, and checking them weekly kept our real costs visible.',
    sections: [{ label: 'Finance', href: '/finance' }],
    portfolio: 'https://kinabalu-ums.my.canva.site/portfolio-caleb',
  },
  {
    slug: 'kezia', name: 'Kezia', full: 'Kezia Amenda Kelly Bajarai', letter: 'K',
    role: 'Manager',
    duties: ['Leads the group and assigns work', 'Follows each order from request to delivery'],
    jobs: { laptop: 100, design: 40 }, expo: 72.72,
    sales: 212.72, monthly: 23.43, expenses: 43.76, profit: 168.96,
    problem: 'Communication was scattered across chats, so handoffs between members were missed.',
    solution: 'Keep orders, deadlines and progress together in one shared workspace.',
    worked: 'One shared workspace for orders, deadlines and progress cut down on missed handoffs and on chasing updates across chats.',
    sections: [
      { label: 'About', href: '/about' },
      { label: 'Promotions', href: '/marketing#promotions' },
    ],
    portfolio: '/files/kezia-portfolio.pdf',
  },
  {
    slug: 'ian', name: 'Ian', full: 'Ian Kyle Clarence Gusti', letter: 'i',
    role: 'Logistics and Operations',
    duties: ['Prepares equipment and stock', 'Arranges pickup and delivery'],
    jobs: { laptop: 120, delivery: 12 }, expo: 72.71,
    sales: 204.71, monthly: 23.42, expenses: 43.75, profit: 160.96,
    problem: 'A camera could fail at the expo, or ink, paper and cleaning stock could run low.',
    solution: 'Check equipment before each event, carry spares and a power bank, keep an offline fallback, and set reorder levels.',
    worked: 'Checking equipment beforehand and packing spares, a power bank and restocks made expo day run smoothly.',
    sections: [{ label: "What's next", href: '/journey#next' }],
    portfolio: 'https://giraffe-ltpnmg.my.canva.site/',
  },
  {
    slug: 'elbner', name: 'Elbner', full: 'Elbner Mark Maluda', letter: 'E',
    role: 'Customer Service and Relations',
    duties: ['Answers customers and collects their briefs', 'Follows up after a job is done'],
    jobs: { media: 48, design: 90 }, expo: 72.71,
    sales: 210.71, monthly: 23.42, expenses: 43.75, profit: 166.96,
    problem: 'Customers sent incomplete briefs or added details at the last minute, which meant doing work twice.',
    solution: 'Use a set of common questions and reply templates to collect the full brief before starting.',
    worked: 'Asking the same questions upfront got us full briefs before we started, with less back-and-forth and less last-minute rework.',
    sections: [
      { label: 'Problems and fixes', href: '/journey' },
    ],
    portfolio: 'https://canva.link/mh5kj5zhfiwq5k4',
  },
  {
    slug: 'shanice', name: 'Shanice', full: 'Shanice Christianus', letter: 'S',
    role: 'Media and Publicity',
    duties: ['Designs posters and videos', 'Runs our Instagram and TikTok'],
    jobs: { design: 120, media: 28 }, expo: 72.71,
    sales: 220.71, monthly: 23.42, expenses: 43.74, profit: 176.97,
    problem: 'Instructions for posters were unclear, so designs had to be redone.',
    solution: 'Agree on one fixed set of instructions before starting a design.',
    worked: 'Locking in one fixed poster brief before designing stopped unnecessary redos and got promos out faster.',
    sections: [{ label: 'Social media', href: '/marketing#social' }],
    portfolio: 'https://canva.link/vsghtccximvyncu',
  },
];

/** The team by role, from the Manager down, as in the organisation chart. */
export const byRole = ['kezia', 'ashton', 'bradley', 'caleb', 'ian', 'elbner', 'shanice'].map((s) => team.find((m) => m.slug === s)!);

export const salesTarget = 200;

const posters = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.webp', { eager: true });
export const posterOf = (slug: string) => posters[`../assets/team/${slug}.webp`].default;

/** Service sales by type, added up from every member. Biggest first. */
export const salesByJob = (Object.keys(jobNames) as Job[])
  .map((job) => ({ job, name: jobNames[job], total: team.reduce((t, m) => t + (m.jobs[job] ?? 0), 0) }))
  .sort((a, b) => b.total - a.total);
