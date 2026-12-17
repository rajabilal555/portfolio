# Design — rbpx.dev

`src/styles/tokens.css` is the source of truth for tokens.

## Direction
Plain, text-led, document-like. A portfolio for a recruiter or engineer skimming for facts:
who, what, where, how to reach. Structure comes from typography and spacing, not containers.

## System
- Genre · modern-minimal
- Theme · dark default, light via `data-theme` (system preference, toggle, persisted)
- Type · Geist (headings and UI, 600 with tight tracking) · Newsreader (reading serif for post intros and bodies) · Geist Mono (code, dates, tech and fact labels)
- Emphasis · one word per headline in accent colour with a drawn squiggle underline (`.em`); never italic
- Accent · one lime, used for the primary button, link hover/underline, list markers and code highlights
- Layout · text-led hero with a facts list, ruled index lists for work / experience / writing, plain lists for highlights and toolbox

## Rules (what this design deliberately avoids)
- No italics in headings. Emphasis is colour plus the drawn underline, once per headline.
- No section numbers or mono eyebrow labels; section titles stand alone.
- No fake chrome (terminal windows, browser bars).
- No glows, gradients, blobs or glass.
- No card grids and no pill chips; tags are plain comma-separated text.
- No scroll-reveal, hover-lift or pulsing indicators. One hover signal per element (colour or underline).
- No side-stripe borders; callouts use a full border.
- Mono is for meta lines at 14px or larger with readable contrast, never decorative micro-labels.
- To try other faces, change `--font-display` / `--font-reading` in `tokens.css` and the font link in `BaseLayout.astro`.
- Do not invent numbers. Every figure shown comes from the content files.

## Motion
Colour and underline transitions only (150 ms). `prefers-reduced-motion` collapses them.

## JS
Theme toggle, search palette (`/` or ⌘K), work filters, code copy buttons, post reading progress.
