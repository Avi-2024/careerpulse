import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Terms & Conditions — ${SITE_NAME}`,
  description: `Terms and conditions governing the use of ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms-conditions/` },
};

export default function TermsPage() {
  return (
    <article className="legal-page">
      <h1>Terms &amp; Conditions</h1>
      <p>
        By accessing {SITE_NAME}, you agree to use job listings for personal career search purposes
        only. {SITE_NAME} is an informational aggregator and does not act as a recruiting agency.
      </p>
      <h2>Accuracy &amp; Availability</h2>
      <p>
        Hiring companies may close or modify job openings at any time without prior notice. Always
        verify final eligibility and deadlines on the official employer portal.
      </p>
    </article>
  );
}
