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
  const rawDesc = job.excerpt || '';
  const description = rawDesc.length > 155 ? rawDesc.slice(0, 152).replace(/\s+\S*$/, '') + '...' : rawDesc;
  return {
    title: job.title.length > 52 ? { absolute: job.title } : job.title,
    description,
    alternates: { canonical: `${SITE_URL}/jobs/${job.slug}/` },
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const related = getAllJobs()
    .filter((j) => j.slug !== job.slug)
    .slice(0, 4);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `${job.excerpt} ${job.highlights.join(' ')}`,
    datePosted: job.postedAt,
    employmentType: job.category === 'internships' ? 'INTERN' : 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: job.company },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'IN' },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: job.categoryLabel, item: `${SITE_URL}/category/${job.category}/` },
      { '@type': 'ListItem', position: 3, name: job.title, item: `${SITE_URL}/jobs/${job.slug}/` },
    ],
  };

  return (
    <div className="main-grid">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
        />
        <Link href={`/category/${job.category}/`} className="cat-badge">
          {job.categoryLabel}
        </Link>
        <h1 style={{ fontSize: 30, lineHeight: 1.25, margin: '12px 0 8px' }}>{job.title}</h1>
        <p style={{ color: 'var(--muted)', fontSize: 13.5, margin: '0 0 18px', paddingBottom: 14, borderBottom: '1px solid var(--line)' }}>
          By <strong>{SITE_NAME} Editorial Desk</strong> · Published on {job.postedAt}
        </p>

        <p style={{ fontSize: 15.5, lineHeight: 1.68 }}>{job.excerpt}</p>

        <nav
          aria-label="Table of contents"
          style={{
            background: 'var(--subtle)',
            border: '1px solid var(--line)',
            borderRadius: 8,
            padding: '14px 18px',
            margin: '20px 0',
          }}
        >
          <strong style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>Quick Navigation</strong>
          <ol style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, fontSize: 14 }}>
            <li><a href="#overview" style={{ color: 'var(--brand)', fontWeight: 600 }}>{job.company} Recruitment Overview</a></li>
            <li><a href="#role" style={{ color: 'var(--brand)', fontWeight: 600 }}>About the {job.shortRole} Role</a></li>
            <li><a href="#eligibility" style={{ color: 'var(--brand)', fontWeight: 600 }}>Eligibility &amp; Key Highlights</a></li>
            <li><a href="#apply" style={{ color: 'var(--brand)', fontWeight: 600 }}>How to Apply</a></li>
          </ol>
        </nav>

        <h2 id="overview">{job.company} Recruitment 2026 – Overview</h2>
        <table className="detail-table">
          <tbody>
            <tr><th>Company Name</th><td>{job.company}</td></tr>
            <tr><th>Job Role</th><td>{job.shortRole}</td></tr>
            <tr><th>Category</th><td>{job.categoryLabel}</td></tr>
            <tr><th>Job Location</th><td>{job.location}</td></tr>
            <tr><th>Eligibility / Batch</th><td>{job.batch}</td></tr>
            <tr><th>Technical Skills</th><td>{job.skills.join(', ')}</td></tr>
            <tr><th>Estimated Salary / Stipend</th><td>{job.salary}</td></tr>
            <tr><th>Application Mode</th><td>Online (Official Career Portal)</td></tr>
          </tbody>
        </table>

        <h2 id="role">About {job.company} &amp; the {job.shortRole} Role</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7 }}>
          {job.aboutCompany || `${job.company} is hiring for the ${job.shortRole} role.`}
        </p>
        <p style={{ fontSize: 15, lineHeight: 1.7 }}>
          {job.roleDetails || `Candidates should review the official job description carefully to confirm degree, graduation year, and technical stack requirements before submitting their resume.`}
        </p>

        <h2 id="eligibility">Eligibility &amp; Key Highlights</h2>
        <ul style={{ lineHeight: 1.8, fontSize: 15 }}>
          {(job.eligibilityDetails || job.highlights).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <h2 id="apply">How to Apply</h2>
        <ol style={{ lineHeight: 1.8, fontSize: 15 }}>
          {(job.applicationSteps || [
            `Click the official Apply button below to open ${job.company}'s career portal.`,
            'Review the full eligibility criteria and upload your updated ATS-friendly resume.',
            'Submit your application and save the confirmation email for interview updates.',
          ]).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {job.finalWords && (
          <p style={{ fontSize: 15, lineHeight: 1.7 }}>{job.finalWords}</p>
        )}

        <div style={{ margin: '22px 0 28px' }}>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            style={{
              display: 'inline-block',
              background: '#059669',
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

        <div
          style={{
            border: '1px solid var(--line)',
            borderRadius: 8,
            padding: 18,
            background: 'var(--subtle)',
            marginBottom: 28,
          }}
        >
          <strong style={{ display: 'block', marginBottom: 4 }}>{SITE_NAME} Editorial Desk</strong>
          <span style={{ fontSize: 13.5, color: 'var(--muted)' }}>
            Curating verified off-campus drives, fresher engineering roles, and paid internships across India.
          </span>
        </div>

        <h2>More Off-Campus Drives</h2>
        <ul style={{ lineHeight: 1.8 }}>
          {related.map((r) => (
            <li key={r.id}>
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
