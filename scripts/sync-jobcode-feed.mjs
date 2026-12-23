import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';

const FEED_URL = 'https://jobcode.in/feed/';
const JOBS_PATH = path.join(process.cwd(), 'data', 'jobs.json');

function fetchText(urlStr) {
  return new Promise((resolve) => {
    const u = new URL(urlStr);
    const req = https.request(
      { hostname: u.hostname, path: u.pathname + u.search, method: 'GET', family: 4, headers: { 'User-Agent': 'Mozilla/5.0' } },
      (res) => {
        let d = '';
        res.on('data', (c) => (d += c));
        res.on('end', () => resolve({ status: res.statusCode, raw: d }));
      }
    );
    req.on('error', () => resolve({ status: 0, raw: '' }));
    req.end();
  });
}

function cleanText(s) {
  return (s || '')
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
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72);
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

function extractApplyUrl(html, company, rawTitle) {
  const socialSkip = /jobcode\.in|whatsapp\.com|t\.me|instagram\.com|linkedin\.com\/company\/jobcode|facebook\.com|twitter\.com|x\.com|youtube\.com|google\.com\/search/i;
  for (const m of html.matchAll(/<a[^>]+href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1];
    const txt = cleanText(m[2]);
    if (!socialSkip.test(href) && /apply|career|portal|register|job/i.test(txt + ' ' + href)) {
      return href;
    }
  }
  return `https://www.google.com/search?q=${encodeURIComponent(`${company} careers ${rawTitle}`)}`;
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
    const itemLink = cleanText((block.match(/<link>([\s\S]*?)<\/link>/) || [, ''])[1]);
    const pubDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [, ''])[1];
    const rawCat = cleanText((block.match(/<category>([\s\S]*?)<\/category>/) || [, 'Freshers'])[1]);
    if (!rawTitle) continue;

    const slug = toSlug(rawTitle);
    if (existingSlugs.has(slug)) continue;

    const company = rawTitle.split(/\s+/)[0].replace(/[^a-zA-Z0-9&.-]/g, '') || 'TechCorp';
    let shortRole = rawTitle.replace(new RegExp(`^${company}\\s+`, 'i'), '').split('|')[0].trim();
    if (shortRole.length > 36) shortRole = shortRole.slice(0, 36).replace(/\s+\S*$/, '').trim();

    const pageRes = itemLink ? await fetchText(itemLink) : { status: 0, raw: '' };
    const applyUrl = pageRes.status === 200 ? extractApplyUrl(pageRes.raw, company, rawTitle) : `https://www.google.com/search?q=${encodeURIComponent(`${company} careers ${rawTitle}`)}`;

    const cat = mapCategory(rawCat);
    const postedAt = pubDate ? new Date(pubDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);

    existing.unshift({
      id: slug,
      slug,
      company,
      color: '#0f172a',
      category: cat.slug,
      categoryLabel: cat.label,
      shortRole,
      title: rawTitle,
      excerpt: `${company} has announced the ${rawTitle} hiring drive. Review role responsibilities, eligibility criteria, required skills, and apply directly via the official ${company} portal.`,
      location: 'India (Check Official Portal)',
      batch: '2025 / 2026 Graduates',
      salary: 'As per Company Standards',
      experience: '0–2 Years / Freshers',
      qualification: 'B.E. / B.Tech / MCA / Graduate',
      postedAt,
      applyUrl,
      skills: ['Problem Solving', 'CS Fundamentals', 'Communication', 'Git & Agile'],
      aboutCompany: `${company} is a technology-driven organization hiring engineering and technical talent across India. Candidates selected through this drive gain hands-on exposure to production systems, structured mentorship, and cross-functional product teams.`,
      roleDetails: `In the ${shortRole} position at ${company}, selected candidates collaborate with engineering, QA, and operations teams to deliver reliable software and technical solutions. Strong fundamentals in data structures, debugging, and clean documentation are highly valued during technical interviews.`,
      eligibilityDetails: [
        'Recent graduates (2025 / 2026 batch) or early-career professionals with strong technical fundamentals.',
        'Relevant degree in Computer Science, IT, Electronics, or equivalent technical stream.',
        'Good analytical, debugging, and written/verbal communication skills.',
        'Verify exact degree, percentage, and location criteria on the official career portal before submitting.'
      ],
      applicationSteps: [
        `Click the official "Apply on ${company} Portal" button below.`,
        'Create or sign in to your candidate profile on the official recruitment portal.',
        'Upload an updated, ATS-friendly 1-page resume highlighting relevant projects and internships.',
        'Double-check your contact email, phone number, and graduation year before final submission.'
      ],
      highlights: [
        `Official ${cat.label.toLowerCase()} hiring drive by ${company}.`,
        'Direct application link to the employer career portal (zero third-party fees).',
        'Prepare core CS fundamentals and project walkthroughs ahead of online assessments.'
      ],
      finalWords: `If your profile aligns with the ${shortRole} opening at ${company}, submit your application early before the portal closes. Keep your resume concise, quantify your project impact, and review core fundamentals before the assessment.`
    });
    existingSlugs.add(slug);
    added++;
    if (added >= 6) break;
  }

  fs.writeFileSync(JOBS_PATH, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`Synced ${added} enriched job listing(s). Total: ${existing.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
