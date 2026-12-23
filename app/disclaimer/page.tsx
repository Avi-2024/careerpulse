import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `Disclaimer — ${SITE_NAME}`,
  description: `Editorial and third-party recruitment disclaimer for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/disclaimer/` },
};

export default function DisclaimerPage() {
  return (
    <article className="legal-page">
      <h1>Disclaimer</h1>
      <p>
        {SITE_NAME} shares job openings for informational purposes. We are not affiliated with the
        hiring companies listed unless explicitly stated, and all trademarks belong to their
        respective owners.
      </p>
      <h2>No Recruitment Fees</h2>
      <p>
        {SITE_NAME} never charges applicants for interviews, referrals, or job placements. Always
        apply directly through the official company career link provided on each listing.
      </p>
    </article>
  );
}
