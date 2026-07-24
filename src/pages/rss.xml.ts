import getRssResponse from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async (context) => {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const sorted = articles.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());

  return getRssResponse({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: sorted.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.publishedAt,
      link: `/guides/${article.slug}/`,
    })),
    customData: `<language>en-us</language>`,
  });
};
