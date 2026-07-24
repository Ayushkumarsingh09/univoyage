import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles', ({ data }) => !data.draft);

  const searchIndex = articles.map((a) => ({
    title: a.data.title,
    description: a.data.description,
    slug: a.slug,
    category: a.data.category,
    tags: a.data.tags,
    url: `/guides/${a.slug}`,
  }));

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
