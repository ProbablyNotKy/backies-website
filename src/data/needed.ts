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
  { id: 'service-reviews', page: '/services', who: 'Bradley', title: 'Feedback on each service', send: 'A real comment about these two, like the ones we have for laptops and posters.', shape: 'quote', frames: ['Printing', 'Photo and video'], cover: true },
  { id: 'campus', page: '/marketing', who: 'Kezia', title: 'Campus visits', send: 'Photos, dates and places from when we promoted in person.', shape: 'photo', frames: ['Campus visit 1', 'Campus visit 2', 'Campus visit 3'] },
  { id: 'ratings', page: '/achievements', who: 'Ashton', title: 'Ratings', send: 'The form results behind the 4.8 out of 5 from 32 answers, so the score has proof beside it.' },
  { id: 'records', page: '/finance', who: 'Caleb', title: 'Updated portal record tables', send: 'New exports of the two portal record tables. Their sales are different from the final financial report.', cover: true },
  { id: 'elbner-portal', page: '/finance', who: 'Elbner', title: 'Elbner\'s portal dashboard', send: 'A screenshot of the sales page, like the other six members sent.', cover: true },
  { id: 'outcomes', page: '/journey', who: 'Elbner', title: 'Did the fixes work?', send: 'One line for each fix on what changed after we tried it.' },
];
