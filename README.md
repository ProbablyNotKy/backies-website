# BACKiES website

Business report website for BACKiES (Do.IT), Section 13, Group 9, UW00302, Universiti Malaysia Sabah. Built with [Astro](https://astro.build) as plain static pages. Vercel builds it from the `main` branch.

## Change something

| What | Where |
|---|---|
| Hide all yellow notes and "draft wording" labels before submitting | `showNotes` in `src/data/site.ts` |
| Links and page tabs | `src/data/site.ts` |
| Members, roles, sales, e-portfolio links | `src/data/team.ts` |
| Prices | `src/data/services.ts` (and `src/components/Estimator.astro` for the calculator) |
| Costs, capital, income (totals work themselves out) | `src/data/finance.ts` |
| Social media numbers and promotion dates | `src/data/social.ts` |
| Appendix pictures | put a `.webp` in `src/assets`, then list it in `src/data/gallery.ts` |
| Text of a report section | the matching file in `src/pages` |

A section marked `pending` in a page file is hidden when `showNotes` is off. Remove `pending` once it has real content.

## Still needed

- **Kezia:** duty roster, business track name, other objectives, campus visit photos, voucher and lucky draw details, permit, e-portfolio link
- **Bradley:** job photos, feedback on services, view-only e-portfolio link
- **Shanice:** post counts for TikTok and Facebook, schedule for Weeks 5 to 12
- **Ashton:** customer testimonials, ratings, analysis and one improvement
- **Caleb:** profit split, proof of payment, view-only e-portfolio link
- **Elbner:** outcomes of the solutions, section 8.1, own portal screenshot, operating hours, booking form link
- **Ian:** confirm the future plans, e-portfolio link
- **Everyone:** two or three sentences on what you learned
- **To fix:** starting capital (RM350 or RM400) and total sales (RM1,477.00 or RM1,483.49)

Never add pictures that show matric numbers, phone numbers, IC numbers or account numbers.

## Run it on a computer

Needs Node 22.12 or newer.

```
npm install
npm run dev
```
