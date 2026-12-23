import { getAllJobs, SITE_NAME, SITE_URL } from '@/lib/jobs';

const esc = (s: string) =>
  s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]!));

export function GET() {
  const jobs = getAllJobs().slice(0, 20);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${esc(SITE_NAME)}</title>
  <link>${SITE_URL}/</link>
  <description>Latest verified off-campus drives and tech jobs</description>
  ${jobs
    .map(
      (j) => `<item>
    <title>${esc(j.title)}</title>
    <link>${SITE_URL}/jobs/${j.slug}/</link>
    <guid isPermaLink="false">${esc(j.id)}</guid>
    <description>${esc(j.excerpt)}</description>
    <pubDate>${new Date(j.postedAt).toUTCString()}</pubDate>
  </item>`
    )
    .join('\n  ')}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
