---
title: How this site is built
description: Astro, Markdown content collections, zero client-side framework, and a deploy that costs nothing.
pubDate: 2026-12-17
tags:
  - meta
  - astro
---

This portfolio is a static site. Every page — projects, experience, and the post you are reading — is a Markdown file in the repo, validated by a schema at build time.

## The stack

- **Astro** renders everything to plain HTML. There is no client-side framework; the only JavaScript is small: a search palette, a theme toggle, project filters, copy buttons and a reading-progress bar.
- **Content collections** give each kind of content a typed schema. A project without a `tagline` fails the build instead of shipping a blank row.
- **Cloudflare Pages** serves the `dist/` folder from the edge.

## Adding a post

Drop a file in `src/content/blog/` and push:

```md
---
title: My post
description: One sentence for the list page and social cards.
pubDate: 2026-12-17
tags: [flutter]
---

Write Markdown here.
```

Frontmatter is checked by this schema:

```ts title="src/content.config.ts" {2,8}
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
```

> [!TIP]
> Set `draft: true` to keep a post out of the build while you write it.

## Writing features

Posts support GitHub-style callouts like the tip above, and code blocks take a title, highlighted lines and diffs:

```ts title="example.ts"
const greeting = 'hello'; // [!code --]
const greeting = 'hello, world'; // [!code ++]
```

Code is highlighted at build time, so it costs no JavaScript in the browser. Search is built at deploy time with Pagefind and lives in the command palette (press `/`).

## Why a build-time site

A portfolio is read far more than it is edited. Doing the work once at build time means fast loads, nothing to patch, and a site that keeps working long after I stop touching it.
