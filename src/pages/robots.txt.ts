import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const configured = site?.hostname !== 'inocuar.example';
  const content = configured
    ? `User-agent: *\nAllow: /\nSitemap: ${site}sitemap-index.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
