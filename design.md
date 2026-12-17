# Design — rbpx.dev

`src/styles/tokens.css` is the source of truth for tokens.

## Direction
Developer-editorial: dark-first, mono labels, one vivid accent, serif-italic emphasis words.
Replaces the earlier saffron-on-charcoal bento grid.

## System
- Theme · dark default, light via `data-theme` (system preference, toggle, persisted)
- Accent · electric lime `oklch(88% 0.21 130)`; light theme uses a darker `--accent-text` for contrast
- Type · Geist (UI) · Instrument Serif italic (emphasis only) · Geist Mono (labels, code)
- Layout · single-column sections with numbered headers; cards only for projects and highlights
- Nav · sticky top bar, ⌘K / `/` command palette

## Rules
- Accent used for CTAs, indexes, links and hover states, not large fills.
- Serif italic is limited to one word per headline.
- No client framework; JS is limited to theme, palette, reveal, filters and reading progress.
- Respect `prefers-reduced-motion`.
