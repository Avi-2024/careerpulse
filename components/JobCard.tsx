import Link from 'next/link';
import type { JobListing } from '@/lib/jobs';
import { CompanyLogo } from './CompanyLogo';

export function JobCard({ job }: { job: JobListing }) {
  return (
    <article className="job-card">
      <Link href={`/jobs/${job.slug}/`} className="thumb-box">
        <div className="thumb-banner" style={{ background: job.color }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CompanyLogo company={job.company} color={job.color} />
            <span className="thumb-co">{job.company}</span>
          </div>
          <span className="thumb-cat">{job.categoryLabel}</span>
        </div>
        <div className="thumb-content">
          <div className="thumb-role">{job.shortRole}</div>
          <div className="thumb-bottom">
            <span className="thumb-loc">{job.batch}</span>
            <span className="apply-pill">Apply →</span>
          </div>
        </div>
      </Link>

      <div className="card-body">
        <Link href={`/category/${job.category}/`} className="cat-badge">
          {job.categoryLabel}
        </Link>
        <h2 className="card-title">
          <Link href={`/jobs/${job.slug}/`}>{job.title}</Link>
        </h2>
        <p className="card-excerpt">{job.excerpt}</p>
        <div className="card-meta">
          <span>
            <span className="dot" /> CareerPulse Desk
          </span>
          <span>|</span>
          <span>{job.postedAt}</span>
        </div>
      </div>
    </article>
  );
}
