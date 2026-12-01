import { WORK, formatDate } from '../../lib/work';
import { NAME, TAGLINE } from '../../lib/site';

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// The feed used to carry the seven articles in Firestore and describe her with
// a strapline she has outgrown. It now publishes the real catalogue, newest
// first, and borrows its description from the same constant as every other
// page.
export async function GET() {
  const articles = [...WORK].sort((a, b) => b.date.localeCompare(a.date));

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>${escapeXml(NAME)}</title>
      <link>https://nazeefaahmed.com</link>
      <description>${escapeXml(TAGLINE)}</description>
      ${articles
        .map(
          (a) => `
      <item>
        <title>${escapeXml(a.title)}</title>
        <link>${escapeXml(a.href)}</link>
        <source>${escapeXml(a.outlet)}</source>
        <category>${escapeXml(a.kind)}</category>
        <pubDate>${escapeXml(formatDate(a.date))}</pubDate>
      </item>`
        )
        .join('')}
    </channel>
  </rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
