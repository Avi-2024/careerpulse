import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllJobs, getJobBySlug, SITE_NAME, SITE_URL } from '@/lib/jobs';
import { Sidebar } from '@/components/Sidebar';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllJobs().map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: 'Job Not Found' };
  return {
    title: job.title,
    description: job.excerpt,
    alternates: { canonical: `${SITE_URL}/jobs/${job.slug}/` },
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const related = getAllJobs()
    .filter((j) => j.slug !== job.slug)
    .slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `${job.excerpt} ${job.highlights.join(' ')}`,
    datePosted: job.postedAt,
    employmentType: job.category === 'internships' ? 'INTERN' : 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
        addressCountry: 'IN',
      },
    },
  };

  return (
    <div className="main-grid">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
        <Link href={`/category/${job.category}/`} className="cat-badge">
          {job.categoryLabel}
        </Link>
        <h1 style={{ fontSize: 30, lineHeight: 1.25, margin: '12px 0 8px' }}>{job.title}</h1>
        <p style={{ color: 'var(--muted)', fontSize: 13.5, margin: '0 0 18px' }}>
          Published by {SITE_NAME} Desk · {job.postedAt}
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.65 }}>{job.excerpt}</p>

        <table className="detail-table">
          <tbody>
            <tr>
              <th>Company</th>
              <td>{job.company}</td>
            </tr>
            <tr>
              <th>Role</th>
              <td>{job.shortRole}</td>
            </tr>
            <tr>
              <th>Eligibility / Batch</th>
              <td>{job.batch}</td>
            </tr>
            <tr>
              <th>Location</th>
              <td>{job.location}</td>
            </tr>
            <tr>
              <th>Estimated CTC / Stipend</th>
              <td>{job.salary}</td>
            </tr>
          </tbody>
        </table>

        <h2>Key Role Highlights</h2>
        <ul style={{ lineHeight: 1.7 }}>
          {job.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <h2>Recommended Skills</h2>
        <p style={{ color: 'var(--muted)' }}>{job.skills.join(' · ')}</p>

        <div style={{ margin: '26px 0' }}>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            style={{
              display: 'inline-block',
              background: '#0f172a',
              color: '#fff',
              padding: '12px 24px',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            Apply on Official {job.company} Portal →
          </a>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--line)', margin: '28px 0' }} />
        <h2>More Off-Campus Drives</h2>
        <ul>
          {related.map((r) => (
            <li key={r.id} style={{ marginBottom: 8 }}>
              <Link href={`/jobs/${r.slug}/`} style={{ color: 'var(--brand)', fontWeight: 600 }}>
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      </article>
      <Sidebar />
    </div>
  );
}
