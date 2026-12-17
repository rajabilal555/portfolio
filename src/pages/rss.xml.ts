import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, getSite } from '../lib/site';

export async function GET(context: APIContext) {
  const site = await getSite();
  const posts = await getPosts();
  return rss({
    title: `${site.name} — Blog`,
    description: site.lede,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
    })),
  });
}
