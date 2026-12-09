# About and Contact

## Overview

Replace the About panel and contact placeholders with Michael's real bio, email and LinkedIn. No résumé on the site for now (the Résumé buttons were removed; a résumé download is on the Roadmap).

## Requirements

- Ask Michael for: a 2–3 sentence bio (or draft one from his answers about school, interests and the role he wants), email address and LinkedIn URL.
- Put the bio, email and LinkedIn in `src/config/site.ts`; remove the TODO placeholders.
- Email button uses `mailto:`. Show the address as text too, so people can copy it.
- Optional (ask first): a photo in the About panel (`public/me.jpg`, `next/image`, round or rounded-square).
- Confirm the hero intro and "Open to full-stack and front-end roles" line still match what Michael is looking for.

## Files to Create / Modify

1. `src/config/site.ts`
2. `public/me.jpg` (only if a photo is chosen)
3. `src/components/home/AboutPanel.tsx`, `Hero.tsx` (only if layout changes for the photo)

## Key Gotchas

- Don't invent bio facts. Use only what Michael provides.

## Testing

1. All contact links work.
2. No `#` placeholder links remain (`grep` for `href="#"`).

## References

- `context/mockup/index.html` (`.cta`)
