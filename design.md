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

## Direction (unslop pass)

Audited and restyled with the [unslop](https://github.com/heydamir/unslop) method by Damir Sokolovsky (CC BY 4.0).

- **Product:** personal site of a full-stack engineer, for hiring managers.
- **Character:** precise, practical, a little warm.
- **World:** the build-and-deploy workflow at night: terminal, registry, pipeline. Ink neutral ramp, one cyan accent.
- **Moments:** the spotlight project and the experience timeline carry the detail. Everything else is quiet.
- **Signature:** `~/` prefix on the logo and section titles.
- **Rules kept:** no italics, fake window chrome, glow, gradients, section numbers, pill chips or looping motion; one icon set (lucide, 16px, 1.5 stroke); Geist for text, Geist Mono for meta.

## Brand mark

A flat `~/` drawn as strokes (cyan on the ink tile), so it needs no font and reads at 16px. Source: `public/brand/mark.svg`; the favicon, `apple-touch-icon.png` (full-bleed, since iOS rounds it) and `favicon.ico` are renders of it. `public/brand/logo-dark.png` and `logo-light.png` are the mark plus the `rbpx` wordmark in Geist Mono, on transparent backgrounds.
