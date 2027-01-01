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
        <li>
          <strong>Freshness &amp; Quality Control:</strong> Expired drives are retired promptly so
          candidates do not waste time on dead application links.
        </li>
      </ul>

      <h2>Who {SITE_NAME} Serves</h2>
      <p>
        Whether you are a final-year engineering student preparing for off-campus placements, a
        2025/2026 graduate looking for entry-level software, QA, data, or cloud roles, or a fresher
        seeking paid remote internships, {SITE_NAME} organizes openings by role category and
        highlights the exact technical stack employers test during interviews.
      </p>

      <h2>Trust &amp; Transparency</h2>
      <p>
        Read our <Link href="/editorial-policy/">Editorial Policy</Link>,{' '}
        <Link href="/disclaimer/">Disclaimer</Link>,{' '}
        <Link href="/privacy-policy/">Privacy Policy</Link>, and{' '}
        <Link href="/terms-conditions/">Terms &amp; Conditions</Link>, or reach us anytime via our{' '}
        <Link href="/contact/">Contact page</Link>.
      </p>
    </article>
  );
}
