# Prompts you can reuse

## 1. Master prompt — rebuild or extend this portfolio with any AI coding tool

> You are a senior creative developer and UI/UX designer. Build a single-page personal portfolio for a
> Software / AI / Solution Engineer using Next.js 14 (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger
> and Lenis smooth scroll.
>
> **Look & feel:** near-black background (#07070b), warm off-white text (#f2f1ec), ONE sharp accent colour
> (acid lime #cfff4a), soft violet / coral / cyan aurora glows, film-grain overlay. Display font: Bricolage
> Grotesque (very large, tight tracking). Body: Plus Jakarta Sans. Labels: JetBrains Mono, uppercase, wide tracking.
> It must NOT look like a template: no generic card grids, no stock icons, no gradients-on-white.
>
> **Motion:** cinematic preloader with a counter and a curtain wipe; hero name revealed character-by-character
> from a mask; arch-shaped portrait that reveals a second photo through a soft circular mask following the
> pointer; rotating circular text badge; scroll-progress bar; word-by-word text that lights up as you scroll;
> stacking sticky cards; a pinned horizontal-scroll project showcase (desktop) that falls back to a normal
> vertical layout on mobile; magnetic buttons; a custom cursor that turns into a labelled bubble ("Open") over
> project covers; subtle 3D tilt on covers; infinite marquees. Respect `prefers-reduced-motion`.
>
> **Projects:** every project shows an animated interface "cover" (a small designed UI, not a screenshot) inside a
> browser frame; clicking the cover opens the live project in a new tab. Also show roles, stack chips and
> "Open live project" + "Code" buttons.
>
> **Sections:** Hero → marquee → About (bento grid with a photo, stats, focus chips) → What I build (4 stacking
> cards) → Selected work (pinned horizontal) → More builds → Experience (timeline that draws as you scroll) →
> Toolbox marquees → Contact (huge headline, mailto button, copy-email button, GitHub / LinkedIn icon buttons).
>
> **Quality bar:** responsive from 360px to 4K, no horizontal overflow, keyboard focus styles, alt text,
> semantic headings, Lighthouse performance > 90. Keep all content in one `data.ts` file.

## 2. Image prompts — cover art for each project
Use these in Midjourney / Gemini / ChatGPT image tools if you want *generated* cover images. Real screenshots of
your live apps are always better for recruiters — use these only as a stylised alternative.
Save the result as `public/images/projects/<name>.png`, then set `screenshot: '/images/projects/<name>.png'`
on that project in `components/portfolio/data.ts`.

Shared style line (add to every prompt):
> Premium dark UI presentation shot, 16:10, floating browser window with soft depth and subtle reflection,
> deep near-black background with one coloured glow, crisp readable micro-typography, Dribbble / Awwwards quality,
> no people, no watermark, no stock-photo look.

**RAGForge** — "Chat interface for an enterprise document-intelligence tool. Left sidebar listing PDF/DOCX files with
green 'indexed' dots, main panel with a user question and a grounded AI answer containing numbered citations [1] [2],
source chips with similarity-score bars. Electric blue and cyan glow."

**Health Insights Agent** — "Medical report analysis dashboard. Circular health-score gauge (82), biomarker rows with
range bars and marker dots (Hemoglobin, Glucose, Cholesterol, Vitamin D) coloured green/amber/red, an 'AI insights' card
with short plain-language findings. Emerald green glow. Clean, calm, trustworthy."

**AgentPilot Studio** — "Multi-agent workflow canvas. A central 'Orchestrator' node connected by dashed animated lines to
four agent nodes (Planner, Researcher, Coder, Reviewer) with small glowing data packets travelling along the lines, a task
chip at the top and a status ticker at the bottom. Violet and magenta glow."

**Agency AI Website** — "Landing page of a modern AI marketing agency. Big bold headline 'We build brands that scale',
a glowing sunset-orange sphere, two floating stat cards (+248% organic reach), gradient CTA button. Coral and amber glow."

**Food Delivery Menu** — "Food ordering web app. Search bar, category chips, three dish cards with plated food, price tags,
add buttons, a cart badge and a checkout bar. Warm red and golden glow, appetising."

**E-Commerce Dashboard** — "Store analytics dashboard. Slim icon sidebar, three KPI cards (revenue, orders, customers),
smooth area chart and a bar chart. Sky-blue and indigo glow."

## 3. A short note to send with your link (recruiters)
> Hi <Name>, I'm Lavanya — a Software / AI Engineer who builds RAG applications and multi-agent systems.
> My portfolio, with live demos of each project, is here: <your-link>. I'd love to be considered for <role>.
> CV attached. Thank you!
