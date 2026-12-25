import type { Metadata } from 'next';
import { getAllJobs, SITE_NAME, SITE_URL } from '@/lib/jobs';
import { JobCard } from '@/components/JobCard';
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Freshers, Off-Campus Drives, Internships & Tech Jobs`,
    description:
      'Verified off-campus drives, fresher tech jobs, paid internships, and remote engineering roles across India.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${SITE_NAME} — 2026 Off-Campus Drives & Fresher Tech Jobs` }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function HomePage() {
  const jobs = getAllJobs();
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        sameAs: ['https://t.me/jobsnexilo'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <div className="main-grid">
      <section aria-label="Latest job drives">
        <div className="home-intro">
          <h1>Latest 2026 Off-Campus Drives, Fresher Tech Jobs &amp; Internships</h1>
          <p>Verified engineering openings across India with direct official company apply links.</p>
        </div>
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </section>
      <Sidebar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
