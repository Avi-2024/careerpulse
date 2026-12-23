import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `Privacy Policy for ${SITE_NAME}, including analytics, Google AdSense advertising cookies, and user privacy rights.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="legal-page">
      <h1>Privacy Policy</h1>
      <p>
        <strong>Effective Date:</strong> December 23, 2026
      </p>
      <p>
        {SITE_NAME} (<code>{SITE_URL}</code>) respects your privacy. We do not require account
        registration to browse job listings, and we do not sell personal information to third parties.
      </p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>
          <strong>Voluntary Communications:</strong> If you email us at{' '}
          <strong>contact@careerpulse.in</strong>, we use your email address solely to respond to
          your inquiry.
        </li>
        <li>
          <strong>Log &amp; Usage Data:</strong> Standard server and analytics metadata (such as
          browser type, device category, and pages visited) may be processed in aggregate to monitor
          site performance and fix broken links.
        </li>
      </ul>

      <h2>2. Cookies &amp; Google AdSense</h2>
      <p>
        {SITE_NAME} may display advertisements served by <strong>Google AdSense</strong> and
        third-party ad partners.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to
          serve ads based on a user&apos;s prior visits to this website or other websites.
        </li>
        <li>
          You may opt out of personalized advertising by visiting{' '}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>{' '}
          or review{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Advertising Privacy &amp; Terms
          </a>
          .
        </li>
      </ul>

      <h2>3. External Career Portals &amp; Children&apos;s Privacy</h2>
      <p>
        Job application buttons link directly to third-party employer career portals. We are not
        responsible for the privacy practices of external websites. {SITE_NAME} is not directed at
        children under 13.
      </p>

      <h2>4. Contact</h2>
      <p>
        For privacy inquiries or data-deletion requests, please visit our{' '}
        <Link href="/contact/">Contact page</Link>.
      </p>
    </article>
  );
}
