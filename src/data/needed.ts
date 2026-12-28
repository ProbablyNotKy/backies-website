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
  { id: 'portfolios', page: '/team', who: 'Ashton, Caleb, Elbner, Ian and Shanice', title: 'The other five portfolios', send: 'The final version, ready to share on a public page.', cover: true },
];
