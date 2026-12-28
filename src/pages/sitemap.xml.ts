import type { APIRoute } from 'astro';
import { site } from '../data/site';

const routes = ['/', '/work', '/packages', '/about', '/start', '/privacy', '/terms', '/guides/coaching-institute-ad-video', '/guides/gym-ad-reel', '/guides/salon-promo-reel'];

export const GET: APIRoute = () => {
  const urls = routes
    .map((path) => {
      const loc = new URL(path, site.domain).toString();
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>2026-12-28</lastmod>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
