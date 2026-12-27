# BACKiES website

Static Astro site, no backend. See README.md for where each kind of content lives.

- Never invent customer feedback, numbers, dates or the profit split. Use `<Note who="...">` for missing content and `<Draft>` for suggested wording.
- Never add matric numbers, phone numbers or account numbers, in text or in pictures.
- Section numbers (`<Sec n="1.1.1">`) follow the course outline. Other pages link to their ids, such as `/reflections#s-7`.
- Look: the four blue theme textures, maroon and cyan from the logo, gold for actions. Londrina Solid for headings, Schibsted Grotesk for text.
- Run `npm run check` and `npm run build` before pushing. Pushing to `main` deploys the site.
