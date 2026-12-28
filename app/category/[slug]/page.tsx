import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES, getJobsByCategory, SITE_URL } from '@/lib/jobs';
import { JobCard } from '@/components/JobCard';
import { Sidebar } from '@/components/Sidebar';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return { title: 'Category Not Found' };
  const jobs = getJobsByCategory(slug);
  return {
    title: `${cat.label} Jobs & Off-Campus Drives (2026)`,
    description: `Browse verified ${cat.label.toLowerCase()} tech jobs, off-campus drives, and eligibility details on CareerPulse.`,
    robots: jobs.length > 0 ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}/category/${cat.slug}/` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const jobs = getJobsByCategory(slug);

  return (
    <div className="main-grid">
      <section>
        <h1 style={{ marginTop: 0, fontSize: 26 }}>{cat.label} Drives &amp; Openings</h1>
        {jobs.length ? (
          jobs.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <p style={{ color: 'var(--muted)' }}>
            New {cat.label.toLowerCase()} listings are updated daily. Check back soon or browse all drives on the homepage.
          </p>
        )}
      </section>
      <Sidebar />
    </div>
  );
}
