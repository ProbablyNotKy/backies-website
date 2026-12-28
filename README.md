# BACKiES website

Business report website for BACKiES (Do.IT), Section 13, Group 9, UW00302, Universiti Malaysia Sabah. Built with [Astro](https://astro.build) as plain static pages. Vercel builds it from the `main` branch.

## Change something

| What | Where |
|---|---|
| Menu, footer and social links | `src/data/site.ts` |
| Members, roles, sales by type, e-portfolio links | `src/data/team.ts` (Kezia's, Ashton's, Caleb's, Elbner's and Shanice's are PDF copies in `public/files` without the personal information page) |
| Inside of each shoebox | `src/assets/boxes` (the box cut straight out of the member's poster in `src/assets/team`) |
| Prices | `src/data/services.ts` (and `src/components/Calculator.astro` for the order page) |
| Costs, capital, income (totals work themselves out) | `src/data/finance.ts` |
| Social media numbers and the posts on the media wall | `src/data/social.ts` |
| Videos | `public/video` (an `.mp4` and a `.webp` still with the same name), shown with `src/components/Film.astro` |
| Who gets orders on WhatsApp | `chats` in `src/data/site.ts` |
| Pictures in the carousels | put a `.webp` in `src/assets`, then list it in `src/data/gallery.ts` |
| Customer comments | `src/data/quotes.ts` |
| Prizes on the wheel | `src/components/PrizeWheel.astro` |
| What is still missing | `src/data/needed.ts` |
| Weekly promotion schedule | `weeks` in `src/data/social.ts` |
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

## What is not finished

Everything the group still has to send is listed in `src/data/needed.ts`. Each entry shows a yellow "Not finished" box on its page and a line in the list behind the button in the bottom corner.

- **Finished one?** Put the real content on the page, then delete its entry. The box and the list line disappear.
- **Presenting?** Set `showUnfinished` to `false` in the same file to hide every box and the button.

Please also check the wording Claude drafted: member duties, "Seven people, one order", the vision, future plans, lessons, risk backups, "What we do differently" and "The honest version".

Never add pictures that show matric numbers, phone numbers, IC numbers or account numbers.

## Run it on a computer

Needs Node 22.12 or newer.

```
npm install
npm run dev
```
