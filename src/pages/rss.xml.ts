import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { blogPage } from '@/data/home';
import { SITE } from '@/data/site';
import { getPosts } from '@/lib/blog';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  return rss({
    title: `${SITE.name} ${blogPage.title.toLowerCase()}`,
    description: blogPage.text,
    site: site!,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      link: `/blog/${id}/`,
    })),
  });
};
