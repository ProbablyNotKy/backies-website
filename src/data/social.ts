export const platforms = [
  { name: 'Instagram', handle: '@do.it_backies', followers: 493, posts: '40', engagement: '590 interactions', rate: '2.99%', note: '590 interactions over 90 days, 493 followers, 40 posts' },
  { name: 'TikTok', handle: '@do.it.by.backies', followers: 242, posts: '27', engagement: '192 interactions', rate: '2.94%', note: '174 likes, 4 comments, 12 shares and 2 saves, 242 followers, 27 posts' },
];

export const instagramViews = [
  { label: 'Posts', value: 14000, show: '14K' },
  { label: 'Reels', value: 2700, show: '2.7K' },
  { label: 'Stories', value: 1700, show: '1.7K' },
];

export const instagramInteractions = [
  { label: 'Posts', value: 480, show: '480' },
  { label: 'Reels', value: 77, show: '77' },
  { label: 'Stories', value: 33, show: '33' },
];

/** From the Instagram dashboard, 22 September to 20 December 2026. */
export const instagramStats = [['18,506', 'views'], ['2,071', 'viewers'], ['590', 'interactions'], ['785', 'profile visits'], ['+491', 'net followers'], ['7', 'taps on the link in our bio']];
/** From TikTok analytics. The week before is worked out from the changes TikTok shows. */
export const tiktokWeeks = [['Post views', 'about 3,100', '286'], ['Likes', '73', '6'], ['Profile views', '82', '27'], ['New followers', '69', '17']];

/** Posts on the media wall. `views` are TikTok plays, read from the profile on 28 December 2026. */
export type Post = { title: string; src?: string; film?: string; size: 'big' | 'wide' | 'std'; ig?: string; tt?: string; views?: number };
const ig = (id: string) => `https://www.instagram.com/do.it_backies/p/${id}/`;
const tt = (id: string) => `https://www.tiktok.com/@do.it.by.backies/video/${id}`;
export const posts: Post[] = [
  { title: 'APK Day, the recap', film: 'trailer', size: 'big', ig: ig('Dg1RiY0zm6r'), tt: tt('7718251603370773812'), views: 251 },
  { title: 'Thank you, round one', src: 'feed/customer1', size: 'std', ig: ig('Dg1SKS6E0FA'), tt: tt('7718252225578945813'), views: 393 },
  { title: 'The drinks menu, moving', film: 'drinks', size: 'std', ig: ig('Dgm17QXSArW'), tt: tt('7716164266373532949'), views: 127 },
  { title: 'D-Day, one picture across three posts', src: 'feed/mural', size: 'wide', ig: ig('DgqjzyVkxz1'), tt: tt('7717305622005402881'), views: 159 },
  { title: 'Thank you, round two', src: 'feed/customer2', size: 'std', ig: ig('Dg1RXP_E-Md'), tt: tt('7718251055955447041'), views: 380 },
  { title: 'I have two moods', src: 'feed/moods', size: 'std', ig: ig('Dgo_nbNySAC'), tt: tt('7717304940825382165'), views: 169 },
  { title: 'Self photoshoot booth', film: 'strip', size: 'std', ig: ig('DgmeFHZSDkt') },
  { title: 'Two days to go', src: 'feed/two', size: 'std', ig: ig('DgmegqXSkmj') },
  { title: 'One day to go', src: 'feed/one', size: 'std', ig: ig('DgpAJ7Wyl_d'), tt: tt('7717305033519402260'), views: 151 },
  { title: 'Find your way to the booth', src: 'feed/lines', size: 'std', ig: ig('DgpAdv7E9JC'), tt: tt('7717305138050010389'), views: 145 },
];

/** Campaign by course week. Week 5 began on 26 October 2026. */
export const weeks: { n: number; dates: string; did: string; pics: string[] }[] = [
  { n: 5, dates: '26 Oct to 1 Nov', did: 'We introduced the team with seven shoebox posters.', pics: ['team/kezia', 'team/ian'] },
  { n: 6, dates: '2 to 8 Nov', did: 'A quiet week. No new posts.', pics: [] },
  { n: 7, dates: '9 to 15 Nov', did: 'The full price list went up, so people could see every service and its cost.', pics: ['posters/price-list'] },
  { n: 8, dates: '16 to 22 Nov', did: 'The first service posters, each with a QR code to order.', pics: ['posters/printing', 'posters/slides-poster'] },
  { n: 9, dates: '23 to 29 Nov', did: 'More posters and reels, plus a game-themed post about laptop cleaning.', pics: ['posters/laptop-cleaning', 'posters/photo-video'] },
  { n: 10, dates: '30 Nov to 6 Dec', did: 'Expo teasers, the booth map, the drinks menu, the photo booth reel and the countdown.', pics: ['posters/save-the-date', 'posters/booth-map', 'posters/three-days'] },
  { n: 11, dates: '7 to 13 Dec', did: 'One day to go, expo day on 8 December, then the recap video and thank-you posts.', pics: ['posters/d-day', 'posters/thank-you-1'] },
  { n: 12, dates: '14 to 20 Dec', did: 'One last thank-you post to everyone who supported us.', pics: ['posters/thank-you-week12'] },
];
