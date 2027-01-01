import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Editorial Policy — ${SITE_NAME}`,
  description: `Editorial and verification standards for ${SITE_NAME}: how we verify off-campus drives, fresher tech jobs, and official career portal links.`,
  alternates: { canonical: `${SITE_URL}/editorial-policy/` },
};

export default function EditorialPolicyPage() {
  return (
    <article className="legal-page">
      <h1>Editorial Policy</h1>
      <p>
        <strong>{SITE_NAME}</strong> (<code>{SITE_URL}</code>) follows a strict verification-first
        publishing standard for every off-campus hiring drive, fresher software role, and paid
        internship listed on our platform.
      </p>

      <h2>1. Source Verification</h2>
      <p>
        We only publish opportunities that can be traced back to an official employer career portal
        (such as Workday, Greenhouse, Lever, SmartRecruiters, or corporate hiring pages) or verified
        company announcements. Unverified WhatsApp forwards, paid-training scams, and fee-based
        registration links are rejected.
      </p>

      <h2>2. Original Candidate Guidance</h2>
      <p>
        Rather than copying raw job descriptions verbatim, our editorial team structures each page
        with clear eligibility criteria, batch years, compensation or stipend context where publicly
        disclosed, required technical skills, and preparation tips so candidates can evaluate fit
        and apply directly.
      </p>

      <h2>3. Expired Listings &amp; Corrections</h2>
      <p>
        Hiring windows close quickly. We regularly review active listings, mark closed drives, and
        keep empty category archives excluded from search indexing. If you spot an outdated link or
        inaccurate batch requirement, please report it via our <Link href="/contact/">Contact page</Link>.
      </p>

      <h2>4. Advertising &amp; Independence</h2>
      <p>
        {SITE_NAME} may display advertisements through Google AdSense to keep all career guides and
        job alerts free for students and freshers. Advertising never determines which companies or
        openings are featured.
      </p>
    </article>
  );
}
