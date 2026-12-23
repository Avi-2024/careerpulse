import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME}'s mission to curate verified off-campus drives, fresher tech jobs, and paid internships across India.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="legal-page">
      <h1>About {SITE_NAME}</h1>
      <p>
        <strong>{SITE_NAME}</strong> (<code>{SITE_URL}</code>) is an independent technology career
        portal dedicated to curating verified off-campus drives, fresher engineering roles, paid
        internships, and remote software opportunities across India.
      </p>

      <h2>Our Editorial &amp; Verification Process</h2>
      <ul>
        <li>
          <strong>Official Source Links:</strong> Every listing on {SITE_NAME} links directly to the
          hiring company&apos;s official career portal (Workday, Greenhouse, Lever, or corporate jobs
          page).
        </li>
        <li>
          <strong>Zero Candidate Fees:</strong> We never charge job seekers for applications,
          referrals, or interview preparation.
        </li>
        <li>
          <strong>Structured Clarity:</strong> Each job summary highlights eligibility, batch year,
          location, and recommended skills so candidates can evaluate fit quickly.
        </li>
      </ul>

      <h2>Get in Touch</h2>
      <p>
        Have a hiring drive to share or spotted an expired listing? Reach us via our{' '}
        <Link href="/contact/">Contact page</Link>.
      </p>
    </article>
  );
}
