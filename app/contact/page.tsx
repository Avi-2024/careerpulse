import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Contact ${SITE_NAME}`,
  description: `Contact ${SITE_NAME} for job corrections, takedown requests, or partnership inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <article className="legal-page">
      <h1>Contact {SITE_NAME}</h1>
      <p>
        Have a correction for an expired off-campus drive, a hiring submission, or a general inquiry?
        Reach our editorial desk at <strong>contact@careerpulse.in</strong>.
      </p>
      <h2>Response Time</h2>
      <p>We review listing updates and removal requests within 24–48 business hours.</p>
    </article>
  );
}
