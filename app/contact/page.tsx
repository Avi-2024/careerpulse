import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Contact ${SITE_NAME}`,
  description: `Contact ${SITE_NAME} for job listing updates, takedown requests, or partnership inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <article className="legal-page">
      <h1>Contact {SITE_NAME}</h1>
      <p>
        We welcome corrections for expired off-campus drives, official hiring submissions from
        employers, and general feedback from candidates.
      </p>

      <h2>Editorial &amp; Support Channels</h2>
      <ul>
        <li>
          <strong>Email:</strong> <strong>contact@careerpulse.in</strong>
        </li>
        <li>
          <strong>Telegram Community:</strong>{' '}
          <a href="https://t.me/jobsnexilo" target="_blank" rel="nofollow noopener noreferrer">
            @jobsnexilo
          </a>
        </li>
      </ul>

      <h2>Takedown &amp; Correction Requests</h2>
      <p>
        If you represent a hiring organization and would like a listing updated or removed, please
        email us with the exact job URL. We process verified requests within 24–48 business hours.
        See also our <Link href="/privacy-policy/">Privacy Policy</Link> and{' '}
        <Link href="/disclaimer/">Disclaimer</Link>.
      </p>
    </article>
  );
}
