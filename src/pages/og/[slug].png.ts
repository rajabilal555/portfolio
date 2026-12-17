import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import type { APIContext, InferGetStaticPropsType } from 'astro';
import { formatDate, getPosts, getSite, readingTime } from '../../lib/site';

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));

const fonts = [
  { name: 'Geist', data: font('@fontsource/geist', 'geist-latin-600-normal.woff'), weight: 600 as const },
  { name: 'Geist', data: font('@fontsource/geist', 'geist-latin-500-normal.woff'), weight: 500 as const },
  { name: 'Serif', data: font('@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff'), weight: 400 as const, style: 'italic' as const },
];

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style: { display: 'flex', ...style }, children },
});

export async function GET({ props }: APIContext<InferGetStaticPropsType<typeof getStaticPaths>>) {
  const { post } = props;
  const site = await getSite();
  const accent = '#b6f23c';

  const tree = el('div', {
    width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between',
    padding: 72, background: '#0d0e13', color: '#f3f4f7', fontFamily: 'Geist',
  }, [
    el('div', { fontSize: 28, color: accent, fontWeight: 500 }, `~/${site.nick}`),
    el('div', { flexDirection: 'column', width: '100%' }, [
      el('div', { fontSize: post.data.title.length > 44 ? 64 : 80, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }, post.data.title),
      el('div', { fontSize: 30, color: '#a3a7b3', marginTop: 24, lineHeight: 1.35 }, post.data.description),
    ]),
    el('div', { justifyContent: 'space-between', alignItems: 'flex-end', width: '100%', fontSize: 26, color: '#7d8190' }, [
      el('div', {}, `${site.name} · ${formatDate(post.data.pubDate)} · ${readingTime(post.body)} min read`),
      el('div', { color: accent, fontFamily: 'Serif', fontStyle: 'italic', fontSize: 34 }, 'rbpx.dev'),
    ]),
  ]);

  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
