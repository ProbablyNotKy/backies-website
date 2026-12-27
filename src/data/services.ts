/** A price line: name, what it covers, price. */
export type Price = [name: string, detail: string, price: string];

export const coreServices = [
  {
    id: 'laptop', head: 'A laptop that runs cool again.', name: 'Laptop cleaning', from: 'RM15',
    text: 'We clear dust from the fans, vents and keyboard, sanitise the screen and body, and check how hot it runs.',
    prices: [['Package A', 'Outside: keyboard deep clean, screen and body', 'RM15'], ['Package B', 'Inside: fan and heatsink fins', 'RM20'], ['Package C', 'Outside and inside', 'RM30']] as Price[],
  },
  {
    id: 'printing', head: 'Prints when you need them.', name: 'Printing', from: 'RM0.15 a page',
    text: 'Crisp black-and-white or colour prints, collected on campus or delivered to you.',
    prices: [['Black and white', 'Per page', 'RM0.15'], ['Colour', 'Per page', 'RM0.80']] as Price[],
  },
  {
    id: 'design', head: 'Slides and posters that look finished.', name: 'Slides and posters', from: 'RM5',
    text: 'We fix the layout, type, alignment and colours, so your work reads as one piece.',
    prices: [['1 to 5 slides', 'One flat price', 'RM5'], ['6 to 10 slides', 'Then RM1 for each extra slide', 'RM8'], ['Poster', 'Starting price, depends on complexity', 'RM5+']] as Price[],
  },
  {
    id: 'media', head: 'Photos and videos, cleaned up.', name: 'Photo and video', from: 'RM5',
    text: 'We correct light and colour, retouch photos, trim footage, sync audio and add transitions.',
    prices: [['Photo editing', 'Starting price, depends on complexity', 'RM5+'], ['Video editing', 'Starting price, depends on complexity', 'RM15+']] as Price[],
  },
];

export const drinks: Price[] = [['Dalgona Coffee', '', 'RM5.00'], ['Milo Ping K‑AU', '', 'RM4.50'], ['Cham Ping K‑AU', '', 'RM4.50'], ['Teh Ping K‑AU', '', 'RM4.00'], ['Kopi Ping K‑AU', '', 'RM4.00']];
/** `strips` is how many sets of photo strips come with the package. */
export const photobooth = [
  { name: 'Package A', who: '1 to 2 people', get: 'Soft copies', strips: 0, price: 'RM5' },
  { name: 'Package B', who: '1 to 2 people', get: '1 set of strips and soft copies', strips: 1, price: 'RM8' },
  { name: 'Package C', who: '1 to 5 people', get: '3 sets of strips and soft copies', strips: 3, price: 'RM15' },
];
export const addOns = [['1 more person', 'RM2'], ['7 more minutes', 'RM2'], ['1 set of strips', 'RM2'], ['4R print', 'RM3'], ['1 set of polaroids', 'RM6']];
export const gadget: Price[] = [['Laptop', 'External clean', 'RM15'], ['Phone or tablet', 'External clean', 'RM5']];
