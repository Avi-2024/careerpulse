import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Disclaimer — ${SITE_NAME}`,
  description: `Editorial, third-party recruitment, and advertising disclaimer for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/disclaimer/` },
};

export default function DisclaimerPage() {
  return (
    <article className="legal-page">
      <h1>Disclaimer</h1>
      <p>
        <strong>Effective Date:</strong> December 23, 2026
      </p>

      <h2>1. No Affiliation &amp; Trademark Notice</h2>
      <p>
        {SITE_NAME} publishes summaries of publicly announced off-campus drives, internships, and
        tech job openings for informational purposes. Unless explicitly stated, {SITE_NAME} is not
        affiliated with or endorsed by the hiring companies listed; all company names and logos
        remain the property of their respective owners.
      </p>

      <h2>2. Zero Recruitment Fees</h2>
      <p>
        {SITE_NAME} never charges candidates any fee for job applications, assessments, or
        placements. Beware of fraudulent recruiters asking for payment; always apply through the
        official employer portal linked on each listing.
      </p>

      <h2>3. Advertising Disclosure</h2>
      <p>
        {SITE_NAME} may display advertisements (including Google AdSense) to support free daily job
        curation. Advertising never influences which job drives we feature. For corrections, visit
        our <Link href="/contact/">Contact page</Link>.
      </p>
    </article>
  );
}
