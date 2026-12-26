import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';

const SITE_URL = 'https://jobs.nexilolabs.com';
const INDEXNOW_KEY = 'e6f2c8d1a4b3907f';
const JOBS_PATH = path.join(process.cwd(), 'data', 'jobs.json');

function postJson(urlStr, payload, headers = {}) {
  return new Promise((resolve) => {
    const u = new URL(urlStr);
    const body = JSON.stringify(payload);
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method: 'POST',
        family: 4,
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
          ...headers,
        },
      },
      (res) => {
        let d = '';
        res.on('data', (c) => (d += c));
        res.on('end', () => resolve({ status: res.statusCode, body: d }));
      }
    );
    req.on('error', (e) => resolve({ status: 0, body: e.message }));
    req.write(body);
    req.end();
  });
}

async function main() {
  const jobs = JSON.parse(fs.readFileSync(JOBS_PATH, 'utf8'));
  const latest = jobs.slice(0, 3);
  const urlList = [
    `${SITE_URL}/`,
    ...latest.map((j) => `${SITE_URL}/jobs/${j.slug}/`),
  ];

  // 1. IndexNow (Bing, Yandex, Seznam)
  const idxRes = await postJson('https://api.indexnow.org/indexnow', {
    host: 'jobs.nexilolabs.com',
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  });
  console.log(`[IndexNow] Submitted ${urlList.length} URL(s) -> HTTP ${idxRes.status}`);

  // 2. Telegram Channel (@jobnexilo)
  const tgToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const tgChat = process.env.TELEGRAM_CHANNEL_ID?.trim();
  if (tgToken && tgChat && latest[0]) {
    const j = latest[0];
    const utmUrl = `${SITE_URL}/jobs/${j.slug}/?utm_source=telegram&utm_medium=channel&utm_campaign=job_alert`;
    const text = `<b>${j.title}</b>\n\n🏢 ${j.company} · 📍 ${j.location}\n🎓 ${j.batch}\n\n👉 ${utmUrl}\n#Freshers #TechJobs #OffCampus`;
    const tgRes = await postJson(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      chat_id: tgChat,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: false,
    });
    console.log(`[Telegram ${tgChat}] HTTP ${tgRes.status}`, tgRes.status === 200 ? 'OK' : tgRes.body);
  } else {
    console.log('[Telegram] TELEGRAM_BOT_TOKEN / TELEGRAM_CHANNEL_ID unset; skipping.');
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
