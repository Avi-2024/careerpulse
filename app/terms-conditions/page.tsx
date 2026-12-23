import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Terms & Conditions — ${SITE_NAME}`,
  description: `Terms and conditions governing the use of ${SITE_NAME} job listings and career guides.`,
  alternates: { canonical: `${SITE_URL}/terms-conditions/` },
};

export default function TermsPage() {
  return (
    <article className="legal-page">
      <h1>Terms &amp; Conditions</h1>
      <p>
        <strong>Effective Date:</strong> December 23, 2026
      </p>
      <p>
        By accessing {SITE_NAME} (<code>{SITE_URL}</code>), you agree to be bound by these Terms &amp;
        Conditions. If you do not agree, please discontinue use of the website.
      </p>

      <h2>1. Informational Purpose Only</h2>
      <p>
        {SITE_NAME} is an independent job-information aggregator and career resource. We do not act
        as a recruiting agency or guarantee interviews, shortlisting, or job placement.
      </p>

      <h2>2. Accuracy &amp; Employer Changes</h2>
      <p>
        Hiring organizations may close, pause, or modify job openings, eligibility rules, and salary
        bands at any time without prior notice. Always verify final requirements on the official
        employer career portal before applying.
      </p>

      <h2>3. Acceptable Use &amp; Intellectual Property</h2>
      <ul>
        <li>Do not scrape, overload, or disrupt the availability of this website.</li>
        <li>Company names and logos belong to their respective trademark owners.</li>
      </ul>

      <h2>4. Limitation of Liability</h2>
      <p>
        {SITE_NAME} is provided on an &ldquo;as-is&rdquo; basis. For questions, see our{' '}
        <Link href="/contact/">Contact page</Link>,{' '}
        <Link href="/privacy-policy/">Privacy Policy</Link>, and{' '}
        <Link href="/disclaimer/">Disclaimer</Link>.
      </p>
    </article>
  );
}
