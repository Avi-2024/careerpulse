import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `Privacy Policy for ${SITE_NAME}, including analytics, cookies, and Google AdSense disclosures.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="legal-page">
      <h1>Privacy Policy</h1>
      <p>
        {SITE_NAME} respects your privacy. We do not sell personal data or require account creation to
        browse job listings.
      </p>
      <h2>Cookies &amp; Google AdSense</h2>
      <p>
        {SITE_NAME} may display advertisements served by Google AdSense. Third-party vendors, including
        Google, use cookies to serve ads based on prior visits to this website or other sites. You
        may opt out of personalized advertising via{' '}
        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        .
      </p>
      <h2>External Links</h2>
      <p>
        Job application buttons link to official third-party company career portals. Please review
        their respective privacy policies when submitting applications. Questions? See our{' '}
        <Link href="/contact/">Contact page</Link>.
      </p>
    </article>
  );
}
