export type Member = {
  slug: string;
  name: string;
  full: string;
  letter: 'B' | 'A' | 'C' | 'K' | 'i' | 'E' | 'S';
  role: string;
  duties: string[];
  sales: number;
  expenses: number;
  profit: number;
  problem: string;
  solution: string;
  sections: { label: string; href: string }[];
  portfolio?: string;
};

/** In the order their initials spell BACKiES. */
export const team: Member[] = [
  {
    slug: 'bradley', name: 'Bradley', full: 'Bradley Benedict Touni', letter: 'B',
    role: 'Executive Secretary',
    duties: ['Keeps meeting minutes and action items', 'Files order logs in one shared folder'],
    sales: 202.72, expenses: 43.76, profit: 158.96,
    problem: 'Meeting minutes, order logs and action items went missing.',
    solution: 'Use standard templates and write a short note after every meeting, all kept in one shared folder.',
    sections: [
      { label: '2.0 Product and service uniqueness', href: '/services' },
      { label: '8.2 Summary of performance', href: '/reflections#s-8-2' },
      { label: '8.3 Knowledge and skills gained', href: '/reflections#s-8-3' },
    ],
  },
  {
    slug: 'ashton', name: 'Ashton', full: 'Ashton Au Jin Wei', letter: 'A',
    role: 'Assistant Manager',
    duties: ['Tracks tasks and steps in when the Manager is tied up', 'Answers customers on WhatsApp'],
    sales: 207.72, expenses: 43.76, profit: 163.96,
    problem: 'Nobody was overseeing the work when the Manager was tied up with coursework.',
    solution: 'Track every task, and step in through meetings to keep the work moving.',
    sections: [{ label: '4.0 Entrepreneurial achievements', href: '/achievements' }],
    portfolio: 'https://canva.link/1r69hs5zrbmnnjo',
  },
  {
    slug: 'caleb', name: 'Caleb', full: 'Caleb Christinillus', letter: 'C',
    role: 'Finance and Accounting',
    duties: ['Records every sale, receipt and expense', 'Prepares the financial statements'],
    sales: 217.71, expenses: 43.76, profit: 173.95,
    problem: 'Jobs were at risk of being underpriced because consumables and petrol were not tracked.',
    solution: 'Log every transaction and receipt straight away, then reconcile the records every week.',
    sections: [{ label: '5.0 Financial management', href: '/finance' }],
  },
  {
    slug: 'kezia', name: 'Kezia', full: 'Kezia Amenda Kelly Bajarai', letter: 'K',
    role: 'Manager',
    duties: ['Leads the group and assigns work', 'Follows each order from request to delivery'],
    sales: 212.21, expenses: 43.76, profit: 168.45,
    problem: 'Communication was scattered across chats, so handoffs between members were missed.',
    solution: 'Keep orders, deadlines and progress together in one shared workspace.',
    sections: [
      { label: '1.0 Business management', href: '/about' },
      { label: '3.1 Promotional tools and strategies', href: '/marketing#s-3-1' },
    ],
  },
  {
    slug: 'ian', name: 'Ian', full: 'Ian Kyle Clarence Gusti', letter: 'i',
    role: 'Logistics and Operations',
    duties: ['Prepares equipment and stock', 'Arranges pickup and delivery'],
    sales: 204.71, expenses: 43.75, profit: 160.96,
    problem: 'A camera could fail at the expo, or ink, paper and cleaning stock could run low.',
    solution: 'Check equipment before each event, carry spares and a power bank, keep an offline fallback, and set reorder levels.',
    sections: [{ label: '7.0 Future business plans', href: '/reflections#s-7' }],
  },
  {
    slug: 'elbner', name: 'Elbner', full: 'Elbner Mark Maluda', letter: 'E',
    role: 'Customer Service and Relations',
    duties: ['Answers customers and collects their briefs', 'Follows up after a job is done'],
    sales: 217.71, expenses: 43.76, profit: 173.95,
    problem: 'Customers sent incomplete briefs or added details at the last minute, which meant doing work twice.',
    solution: 'Use a set of common questions and reply templates to collect the full brief before starting.',
    sections: [
      { label: '6.0 Problems and solutions', href: '/reflections#s-6' },
      { label: '8.1 Overall practicum experience', href: '/reflections#s-8-1' },
    ],
    portfolio: 'https://canva.link/mh5kj5zhfiwq5k4',
  },
  {
    slug: 'shanice', name: 'Shanice', full: 'Shanice Christianus', letter: 'S',
    role: 'Media and Publicity',
    duties: ['Designs posters and videos', 'Runs Instagram, TikTok and Facebook'],
    sales: 220.71, expenses: 43.74, profit: 176.97,
    problem: 'Instructions for posters were unclear, so designs had to be redone.',
    solution: 'Agree on one fixed set of instructions before starting a design.',
    sections: [{ label: '3.2 to 3.5 Social media marketing', href: '/marketing#s-3-2' }],
    portfolio: 'https://canva.link/vsghtccximvyncu',
  },
];

export const salesTarget = 200;

const posters = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.webp', { eager: true });
export const posterOf = (slug: string) => posters[`../assets/team/${slug}.webp`].default;
