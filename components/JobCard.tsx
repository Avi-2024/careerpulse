import Link from 'next/link';
import type { JobListing } from '@/lib/jobs';

export function JobCard({ job }: { job: JobListing }) {
  return (
    <article className="job-card">
      <Link href={`/jobs/${job.slug}/`} className="thumb-box">
        <div className="thumb-left">
          <div className="co-logo" style={{ background: job.color }}>
            {job.company.slice(0, 2).toUpperCase()}
          </div>
          <div className="co-name-small">{job.company}</div>
        </div>
        <div className="thumb-right">
          <div className="thumb-role">{job.shortRole}</div>
          <span className="apply-pill">Apply Now</span>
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
