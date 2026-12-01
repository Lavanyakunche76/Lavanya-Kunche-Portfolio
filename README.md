# Lavanya Kunche — Portfolio (Next.js 14 · GSAP · Lenis)

Dark cinematic portfolio with a lime accent: preloader, character-reveal hero, hover-reveal portrait, scroll-lit
statement text, stacking cards, a **pinned horizontal project showcase**, animated interface covers for every
project (click → opens the live project), timeline, marquees, magnetic buttons and a custom cursor.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
```
Production: `npm run build && npm run start`.

> **Windows tip:** unzip to a short path such as `C:\lavanya-portfolio` (not `Downloads` / OneDrive) before running
> `npm install` — it avoids the `EPERM` / `ECONNRESET` errors from synced folders.

## Edit your content — one file
`components/portfolio/data.ts` holds your name, email, links, availability badge, projects, capabilities,
experience and tech lists. No animation code to touch.

Things to check before you send the link:
- **Projects 04–06** (Agency AI, Food Delivery, E-Commerce) have *placeholder* one-line descriptions, roles and stacks
  written from the project names — please correct them so they match what you actually built.
- **`AVAILABILITY`** says "Open to opportunities · India · UK". Edit it so it matches your work-authorisation.
- **`RESUME_URL`** is empty. Paste a link to your CV (e.g. Google Drive "anyone with the link") and a
  "Download CV" button appears in the contact section.

## About the project covers
The covers (`components/portfolio/covers.tsx`) are **animated concept interfaces drawn in code** — they are *not*
screenshots of your live sites. To use a real screenshot instead, drop the image in `public/images/projects/` and set
`screenshot: '/images/projects/name.png'` on that project in `data.ts` (16:10 works best). `PROMPTS.md` also has image
prompts if you prefer AI-generated cover art.

## Photos
`public/images/hero-calm.jpg` (monochrome base) and `hero-work.jpg` (revealed under the pointer) share the same crop;
`about-room.jpg` is the About-section photo. Swap them with your own 4:5 portraits (900×1125) any time.

## Deploy
Push to GitHub and import into Vercel (free) — no config needed — then send recruiters the Vercel URL.
