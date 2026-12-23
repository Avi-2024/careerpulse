import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';

const FEED_URL = 'https://jobcode.in/feed/';
const JOBS_PATH = path.join(process.cwd(), 'data', 'jobs.json');

function fetchText(url) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = https.request(
      { hostname: u.hostname, path: u.pathname + u.search, method: 'GET', family: 4, headers: { 'User-Agent': 'CareerPulseSync/1.0' } },
      (res) => {
        let d = '';
        res.on('data', (c) => (d += c));
        res.on('end', () => resolve({ status: res.statusCode, raw: d }));
      }
    );
    req.on('error', reject);
    req.end();
  });
}

function cleanText(s) {
  return s
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#8211;|&#8212;/g, '–')
    .replace(/&#038;|&amp;/g, '&')
    .replace(/&#124;/g, '|')
    .replace(/&#8217;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function toSlug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function mapCategory(rawCat) {
  const c = (rawCat || '').toLowerCase();
  if (c.includes('intern')) return { slug: 'internships', label: 'Internships' };
  if (c.includes('remote')) return { slug: 'remote', label: 'Remote' };
  if (c.includes('experienced')) return { slug: 'experienced', label: 'Experienced' };
  if (c.includes('hackathon')) return { slug: 'hackathons', label: 'Hackathons' };
  if (c.includes('trainee')) return { slug: 'trainee', label: 'Trainee' };
  return { slug: 'freshers', label: 'Freshers' };
}

async function main() {
  const res = await fetchText(FEED_URL);
  if (res.status !== 200) {
    console.error(`Failed to fetch ${FEED_URL}: HTTP ${res.status}`);
    process.exit(1);
  }

  const existing = JSON.parse(fs.readFileSync(JOBS_PATH, 'utf8'));
  const existingSlugs = new Set(existing.map((j) => j.slug));
  let added = 0;

  for (const match of res.raw.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const block = match[1];
    const rawTitle = cleanText((block.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]);
    const pubDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [, ''])[1];
    const rawCat = cleanText((block.match(/<category>([\s\S]*?)<\/category>/) || [, 'Freshers'])[1]);
    if (!rawTitle) continue;

    const company = rawTitle.split(/\s+/)[0].replace(/[^a-zA-Z0-9&.-]/g, '') || 'TechCorp';
    const slug = toSlug(rawTitle);
    if (existingSlugs.has(slug)) continue;

    const cat = mapCategory(rawCat);
    const postedAt = pubDate ? new Date(pubDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);

    // Original, non-copyrighted summary & highlights generated from factual role/company metadata
    existing.unshift({
      id: slug,
      slug,
      company,
      color: '#0f172a',
      category: cat.slug,
      categoryLabel: cat.label,
      shortRole: rawTitle.replace(new RegExp(`^${company}\\s+`, 'i'), '').slice(0, 42),
      title: rawTitle,
      excerpt: `${company} has opened applications for ${rawTitle}. Review eligibility, key technical skills, and apply directly through the official company career portal.`,
      location: 'India (Check Official Portal)',
      batch: '2025 / 2026 Graduates',
      salary: 'As per Company Standards',
      postedAt,
      applyUrl: `https://www.google.com/search?q=${encodeURIComponent(`${company} careers ${rawTitle}`)}`,
      skills: ['Problem Solving', 'CS Fundamentals', 'Communication'],
      highlights: [
        `Official ${cat.label.toLowerCase()} opening announced by ${company}.`,
        'Verify branch, graduation year, and location details before submitting your application.',
        'Prepare core fundamentals and an updated ATS-friendly resume.',
      ],
    });
    existingSlugs.add(slug);
    added++;
    if (added >= 5) break;
  }

  fs.writeFileSync(JOBS_PATH, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`Synced ${added} new original job listing(s) from ${FEED_URL}. Total: ${existing.length}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
