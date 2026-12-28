export type Shot = { src: string; group: string; caption: string };
/** Pictures for the carousels. `src` is a path inside src/assets without the extension. */
const p = (group: string, dir: string, rows: [string, string][]): Shot[] =>
  rows.map(([f, caption]) => ({ src: `${dir}/${f}`, group, caption }));

export const shots: Shot[] = [
  ...p('posters', 'posters', [
    ['price-list', 'Full price list'], ['laptop-cleaning', 'Laptop cleaning packages'], ['printing', 'Printing services'],
    ['slides-poster', 'Slides and poster editing'], ['photo-video', 'Photo and video editing'], ['teaser-wrench', 'Teaser: We.Do.IT'],
    ['teaser-zoom-in', 'Teaser: Zoom in a little'], ['save-the-date', 'Expo teaser: Save the date'], ['two-moods', 'Meme post before the expo'],
    ['three-days', 'Expo countdown, three days to go'], ['d-day', 'Expo day'], ['booth-map', 'Where to find booth D20'],
    ['drinks-menu', 'Expo drinks menu'], ['photobooth', 'Self photoshoot booth'], ['photobooth-prices', 'Photo booth price list'],
    ['expo-gadget-cleaning', 'Expo gadget cleaning'], ['thank-you-week12', 'Our last thank-you post'],
  ]),
  ...p('social', 'screens', [
    ['ig-profile', 'Instagram profile'], ['ig-dashboard', 'Instagram summary, 90 days'], ['ig-performance', 'Instagram views by content type'],
    ['ig-audience', 'Instagram audience'], ['ig-interactions', 'Instagram interactions'], ['tiktok-profile', 'TikTok profile'],
    ['tiktok-grid', 'TikTok posts'], ['tiktok-overview', 'TikTok overview, 13 to 19 December'], ['tiktok-top-posts', 'TikTok top posts'],
    ['tiktok-followers', 'TikTok followers'],
  ]),
  ...p('photos', 'photos', [
    ['expo-team-wave', 'The whole team, end of expo day'], ['expo-menu', 'Our menu at the front of the booth'], ['expo-frother', 'Frothing the coffee'],
    ['expo-dalgona', 'Dalgona, layer by layer'], ['expo-cup', 'Fresh from the counter'], ['expo-photobooth', 'Inside the newspaper photo booth'],
    ['expo-studio', 'Lights and camera for the photo booth'], ['customer-coffee', 'A happy customer'],
    ['team-booth', 'The team at booth D20'], ['team-booth-wheel', 'The booth with the prize wheel'], ['team-booth-sign', 'The booth with the BACKiES sign'],
    ['photobooth-shot', 'A test shot against the newspaper backdrop'], ['prep-newspaper', 'Making the newspaper backdrop'], ['supplies-shopping', 'Buying supplies for the expo'],
  ]),
  ...p('customers', 'customers', Array.from({ length: 18 }, (_, i): [string, string] => [`c${String(i + 1).padStart(2, '0')}`, 'Customers at our expo booth'])),
  ...p('prep', 'prep', [
    ['floor', 'Newspaper for the backdrop'], ['test-1', 'Test shot'], ['cups', 'Cups, sorted'], ['test-3', 'Test shot'], ['light', 'Trying out the light'], ['test-2', 'Test shot'], ['test-4', 'Test shot'],
  ]),
  { src: 'photos/customer-coffee', group: 'customers', caption: 'Customers at our expo booth' },
  ...p('strips', 'strips', Array.from({ length: 8 }, (_, i): [string, string] => [`s${i + 1}`, 'A photo strip from our expo booth'])),
  ...p('finance', 'screens', [
    ['portal-records-1', 'Every transaction in the portal, page 1'], ['portal-records-2', 'Every transaction in the portal, page 2'],
    ['portal-ashton', 'Ashton, portal dashboard'], ['portal-bradley', 'Bradley, portal dashboard'], ['portal-caleb', 'Caleb, portal dashboard'],
    ['portal-elbner', 'Elbner, portal dashboard'],
    ['portal-ian', 'Ian, portal dashboard'], ['portal-kezia', 'Kezia, portal dashboard'], ['portal-shanice', 'Shanice, portal dashboard'],
    ['price-table', 'Product and service price table'], ['sheet-2', 'Expense records'], ['sheet-3', 'Balance sheet'],
    ['sheet-4', 'Income statement'], ['sheet-cash-flow', 'Cash flow statement'],
  ]),
];

export const of = (group: string) => shots.filter((s) => s.group === group);

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.webp', { eager: true });
export const img = (path: string) => {
  const f = files[`../assets/${path}.webp`];
  if (!f) throw new Error(`No picture at src/assets/${path}.webp`);
  return f.default;
};
