/**
 * Everything the group still has to send. Each entry shows a yellow "Not finished" box on its page
 * and a line in the list behind the button in the bottom corner.
 *
 * Finished one? Put the real content on the page, then delete its entry here. The box disappears by itself.
 * Want to hide every box at once, for example before presenting? Set `showUnfinished` to false.
 */
export const showUnfinished = true;

export type Needed = {
  id: string;
  page: string;
  who: string;
  title: string;
  send: string;
  /** Empty frames that show what goes here. */
  frames?: string[];
  shape?: 'photo' | 'chat' | 'receipt' | 'quote';
  /** Adds the reminder to cover names, phone numbers and account numbers. */
  cover?: boolean;
};

export const needed: Needed[] = [
  { id: 'hours', page: '/order', who: 'Elbner', title: 'Opening hours', send: 'The days and times we answer orders, and the booking form link if we still use one.' },

  { id: 'job-photos', page: '/services', who: 'Bradley', title: 'Photos of jobs we finished', send: 'One clear photo for each frame. Ask the customer first if their work or laptop can be seen.', shape: 'photo', frames: ['Laptop before cleaning', 'Laptop after cleaning', 'A finished print job', 'Slides or a poster we made', 'A photo before editing', 'The same photo after'] },
  { id: 'service-demo', page: '/services', who: 'Bradley', title: 'A clip of us at work', send: 'A 10 to 20 second video of one service being done. Send it as a file from Google Drive, because WhatsApp makes videos blurry.' },
  { id: 'service-reviews', page: '/services', who: 'Bradley', title: 'Feedback on each service', send: 'One real comment per service, with the date.', shape: 'quote', frames: ['Laptop cleaning', 'Printing', 'Slides and posters', 'Photo and video'], cover: true },

  { id: 'permit', page: '/about', who: 'Kezia', title: 'Business licence or permit', send: 'A photo of the permit or the expo booth approval. If we never needed one, say so and why.' },

  { id: 'portfolio-kezia', page: '/team', who: 'Kezia', title: 'Kezia\'s portfolio', send: 'A view-only link.' },
  { id: 'portfolio-bradley', page: '/team', who: 'Bradley', title: 'Bradley\'s portfolio', send: 'A view-only link. The old one lets anyone edit it.' },
  { id: 'portfolio-caleb', page: '/team', who: 'Caleb', title: 'Caleb\'s portfolio', send: 'A view-only link. The old one lets anyone edit it.' },
  { id: 'portfolio-ian', page: '/team', who: 'Ian', title: 'Ian\'s portfolio', send: 'A view-only link.' },
  { id: 'roster', page: '/team', who: 'Kezia', title: 'Working schedule and duty roster', send: 'Who worked on which days, and who covered which hours at the booth on 8 December.' },

  { id: 'schedule', page: '/marketing', who: 'Shanice', title: 'The missing weeks', send: 'What we posted or did in Week 6 and Week 12, and a check that Week 5 really started on 26 October.' },
  { id: 'chats', page: '/marketing', who: 'Elbner and Ashton', title: 'Screenshots of customers messaging us', send: 'Real WhatsApp or Instagram chats, one per frame.', shape: 'chat', frames: ['Asking about a price', 'Placing an order', 'Sending a file or brief', 'Saying thank you'], cover: true },
  { id: 'promos', page: '/marketing', who: 'Kezia', title: 'Vouchers, discounts and the lucky draw', send: 'How the loyalty coupon worked, the expo discount and its minimum spend, the prizes on the wheel, and how many people used each one.' },
  { id: 'campus', page: '/marketing', who: 'Kezia', title: 'Campus visits', send: 'Photos, dates and places from when we promoted in person.', shape: 'photo', frames: ['Campus visit 1', 'Campus visit 2', 'Campus visit 3'] },

  { id: 'tiktok', page: '/achievements', who: 'Shanice', title: 'Full TikTok numbers', send: 'The exact number of posts, and total likes, comments, shares and saves. The 4.2% above is only an estimate until then.' },
  { id: 'targets', page: '/achievements', who: 'Ashton', title: 'The other targets we set at the start', send: 'Any goal we wrote down for followers, orders, deliveries or feedback, so we can put the result beside it.' },
  { id: 'testimonials', page: '/achievements', who: 'Ashton', title: 'What customers said', send: 'Real comments, word for word. Ask if we may use their first name.', shape: 'quote', frames: ['Customer 1', 'Customer 2', 'Customer 3'], cover: true },
  { id: 'ratings', page: '/achievements', who: 'Ashton', title: 'Ratings and what they tell us', send: 'How many people answered, the average score for price, speed and quality, and one thing we changed because of it.' },

  { id: 'capital', page: '/finance', who: 'Caleb', title: 'Two numbers to settle', send: 'Was the starting capital RM350 or RM400? Were total sales RM1,477.00 or RM1,483.49? This page uses the first of each.' },
  { id: 'split', page: '/finance', who: 'Caleb', title: 'How the profit was shared', send: 'The amount each of the seven members received, or the plan if it has not been shared yet.' },
  { id: 'payments', page: '/finance', who: 'Caleb', title: 'Proof of payment and bank transactions', send: 'One clear picture for each frame.', shape: 'receipt', frames: ['DuitNow QR payment', 'Bank transfer', 'Bank statement', 'Receipts for supplies'], cover: true },
  { id: 'elbner-portal', page: '/finance', who: 'Elbner', title: 'Elbner\'s portal dashboard', send: 'A screenshot of the sales page, like the other six members sent.', cover: true },

  { id: 'outcomes', page: '/journey', who: 'Elbner', title: 'Did the fixes work?', send: 'One line for each fix on what changed after we tried it.' },
  { id: 'experience', page: '/journey', who: 'Elbner', title: 'What the practicum was like', send: 'A short paragraph on the whole experience, in your own words.' },
];
