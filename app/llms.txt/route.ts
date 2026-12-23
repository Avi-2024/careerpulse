import { getAllJobs, SITE_NAME, SITE_URL } from '@/lib/jobs';

export function GET() {
  const jobs = getAllJobs().slice(0, 30);
  const lines = [
    `# ${SITE_NAME}`,
    '',
    '> Curated off-campus drives, fresher engineering roles, internships, and remote tech jobs in India.',
    '',
    '## Latest Verified Drives',
    ...jobs.map((j) => `- [${j.title}](${SITE_URL}/jobs/${j.slug}/): ${j.company} · ${j.location} · ${j.salary}`),
  ];
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
