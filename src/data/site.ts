export const site = {
  name: 'BACKiES',
  service: 'Do.IT',
  course: 'UW00302 Fundamentals of Entrepreneurial Acculturation',
  group: 'Section 13, Group 9',
  campus: 'Universiti Malaysia Sabah',
};

export const links = {
  instagram: 'https://www.instagram.com/do.it_backies',
  tiktok: 'https://www.tiktok.com/@do.it.by.backies',
};

/** Who answers orders on WhatsApp. These are the links behind the QR code on the posters. */
export const chats = [
  { slug: 'elbner', href: 'https://wa.me/elb67?s=p' },
  { slug: 'ashton', href: 'https://wa.me/qr/EIFQCG2HD4SDL1' },
];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/marketing', label: 'Marketing' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/finance', label: 'Finance' },
  { href: '/journey', label: 'Journey' },
];

export const footer = [
  { title: 'Services', items: [['Laptop cleaning', '/services#laptop'], ['Printing', '/services#printing'], ['Slides and posters', '/services#design'], ['Photo and video', '/services#media'], ['Order and prices', '/order'], ['APK Expo menu', '/services#expo']] },
  { title: 'Company', items: [['About us', '/about'], ['The team', '/team'], ['Organisation chart', '/team#structure'], ['Business licence', '/about#licence'], ['Business model', '/about#model'], ['What we learned', '/journey'], ["What's next", '/journey#next']] },
  { title: 'Performance', items: [['Marketing', '/marketing'], ['Achievements', '/achievements'], ['Finance', '/finance'], ['Posters', '/marketing#posters'], ['Records', '/finance#records'], ['Sources and credits', '/journey#sources']] },
];
