# BACKiES website

Business report website for BACKiES (Do.IT), Section 13, Group 9, UW00302, Universiti Malaysia Sabah. Built with [Astro](https://astro.build) as plain static pages. Vercel builds it from the `main` branch.

## Change something

| What | Where |
|---|---|
| Menu, footer and social links | `src/data/site.ts` |
| Members, roles, sales, e-portfolio links | `src/data/team.ts` |
| Inside of each shoebox | `src/assets/boxes` (the box cut straight out of the member's poster in `src/assets/team`) |
| Prices | `src/data/services.ts` (and `src/components/Calculator.astro` for the order page) |
| Costs, capital, income (totals work themselves out) | `src/data/finance.ts` |
| Social media numbers and the posts on the media wall | `src/data/social.ts` |
| Videos | `public/video` (an `.mp4` and a `.webp` still with the same name), shown with `src/components/Film.astro` |
| Who gets orders on WhatsApp | `chats` in `src/data/site.ts` |
| Pictures in the sideways strips | put a `.webp` in `src/assets`, then list it in `src/data/gallery.ts` |
| Text of a page | the matching file in `src/pages` |

## Where the course outline lives

| Outline | Page |
|---|---|
| Business management | `/about` (business model included), `/team` |
| Product and service uniqueness | `/services` |
| Marketing | `/marketing` |
| Achievements | `/achievements`, `/team` |
| Finance | `/finance` |
| Problems, future plans, conclusion | `/journey` |
| References | `/journey#sources` |
| Appendix | posters on `/marketing`, analytics on `/achievements`, photos on `/services`, records on `/finance` |

## Not on the site yet

Nobody has sent these, so the site leaves them out.

- **Kezia:** duty roster, business track name, other objectives, campus visit photos, voucher and lucky draw details, permit, e-portfolio link
- **Bradley:** job photos, feedback on services, view-only e-portfolio link
- **Shanice:** total likes, comments, shares and saves for every TikTok post, the exact number of TikTok posts, TikTok analytics for 60 days, Instagram likes, comments and shares split out, schedule for Weeks 5 to 12
- **Ashton:** any social media or feedback targets set at the start, customer testimonials, ratings, analysis and one improvement
- **Caleb:** profit split, proof of payment, view-only e-portfolio link
- **Elbner:** outcomes of the solutions, section 8.1, own portal screenshot, operating hours, booking form link
- **Ian:** confirm the future plans, e-portfolio link
- **Everyone:** check the wording of your own page and your step in "Seven people, one order" on `/team`
- **To fix:** starting capital (RM350 or RM400) and total sales (RM1,477.00 or RM1,483.49)

Never add pictures that show matric numbers, phone numbers, IC numbers or account numbers.

## Run it on a computer

Needs Node 22.12 or newer.

```
npm install
npm run dev
```
