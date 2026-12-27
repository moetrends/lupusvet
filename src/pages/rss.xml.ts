// Blog akışı: yeni yazıları arama motorları ve okuyucular buradan izler.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { clinic } from '../data/clinic';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts.map((p) => {
    const url = `${clinic.url}/blog/${p.id}`;
    return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description)}</description></item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${esc(clinic.name)} blog</title><link>${clinic.url}/blog</link><description>Kedi ve köpek sağlığı üzerine yazılar</description><language>tr</language>
${items.join('\n')}
</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
