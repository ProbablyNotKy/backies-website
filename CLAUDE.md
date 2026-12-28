# BACKiES website

Static Astro site, no backend. See README.md for where each kind of content lives.

- Never invent customer feedback, numbers, dates or the profit split. Missing content gets an entry in `src/data/needed.ts` and a `<Needed id="..." />` box on its page, so the group can see what is left.
- Never add matric numbers, phone numbers or account numbers, in text or in pictures.
- It should read like a business's own website, not a report: no section numbers, no "prepared by", short friendly copy.
- Look: brand blue, navy, pale blue, maroon and cyan from the logo, gold for actions. Archivo, wide and heavy for headings. The trailer plays at the top of the home page (muted, with a sound button) and the clickable BACKiES letters come right after it.
- Backgrounds use the group's own star paper and stripes (`--stars`, `--stripes`). Avoid flat blue blocks with small tables: set prices and numbers large, and use pictures.
- Groups of similar items (photos, posts, jobs, comments, receipts, weeks) go in `Stage.astro`, the 3D carousel. Use `read` for anything people have to read.
- Portfolio links go in `src/data/team.ts` only after a check that no page shows personal details. Rule from Ky (29 Dec 2026): a portfolio can go up if it shows no IC and no home address. Open the page's own picture files too: stickers on a Canva site do not hide what is under them.
- The Team page is a table of seven closed shoeboxes that spell BACKiES. Lifting a lid shows the member (`src/components/Shoebox.astro`).
- No hidden pages: everything lives on a page in the menu (plus `/order`, the menu's button). Add sections, not pages.
- Every "order" button goes to `/order`. Do not send people to an outside link page.
- No Facebook anywhere on the site (the group's choice).
- Run `npm run check` and `npm run build` before pushing. Pushing to `main` deploys the site.
