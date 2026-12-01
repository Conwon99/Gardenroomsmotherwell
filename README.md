# Motherwell Garden Rooms

Astro static site for gardenroomsmotherwell.co.uk. Layout is based on the licensed Ariosa Webflow template. Deployed on Cloudflare Pages: build `npm run build`, output `dist`.

- Business details: `src/data/site.ts` (phone and email are blank until supplied; phone links stay hidden until then)
- Service pages: `src/data/services.ts`, rendered by `src/pages/[service].astro`
- Coverage: North Lanarkshire only, as one list in `src/data/site.ts`. There are no per-town pages.
