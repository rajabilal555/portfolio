# rbpx.dev

Personal site for [Bilal Pervez](https://rbpx.dev). Static Astro, Markdown content, deployed with Cloudflare Workers Builds.

## Edit content

| What | Where |
| --- | --- |
| Name, email, socials, about | `src/content/site/profile.md` |
| Experience | `src/content/experience/*.md` |
| Projects | `src/content/projects/*.md` |
| Skills (grouped) | `src/content/skills.json` |
| Blog posts | `src/content/blog/*.md` — frontmatter: `title`, `description`, `pubDate`, `tags`, `draft` |
| Highlights / achievements | `src/content/achievements.json` |
| Resume PDF | drop at `public/resume.pdf` and set `resume: /resume.pdf` in the profile |
| Hiring status pill | `availability` in the profile (remove the line to hide it) |

## Writing posts

Add `src/content/blog/<slug>.md`. Beyond standard markdown:

- `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!IMPORTANT]`, `[!CAUTION]` callouts
- Code titles and highlights: ` ```ts title="file.ts" {2,5} `
- Diffs: end a line with `// [!code ++]` or `// [!code --]`
- Heading anchors, a table of contents and a copy button are automatic
- Each post gets a generated social card at `/og/<slug>.png`
- Search (`/` or ⌘K) is built by Pagefind during `pnpm build`; it does not work on `pnpm dev`

## Commands

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Production build to `./dist/` |
| `pnpm preview` | Preview the production build |

## Deploy

### Cloudflare Workers Builds (Git)

The site is a static `dist/` served as Worker assets; no adapter is needed. The Worker is named `portfolio` (must match `name` in `wrangler.jsonc`).

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `pnpm run build` |
| Deploy command (production only) | `npx wrangler deploy` |
| Version / Preview command (other branches) | `npx wrangler versions upload`, or `npx wrangler preview` (needs `"previews": {}` in `wrangler.jsonc`) |

Never set the version or preview command to `wrangler deploy`: that publishes every PR branch to the production domain.

Pin the pnpm version through `packageManager` in `package.json` (Cloudflare defaults to pnpm 9).

### Manual deploy (optional)

```sh
pnpm build && npx wrangler deploy
```

The live Laravel site on CapRover (`tekki.dev`, `production` branch) is unchanged until you retire it.
