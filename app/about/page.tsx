import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/jobs';

export const metadata: Metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME}'s mission to curate verified off-campus drives, fresher tech jobs, and internships.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="legal-page">
      <h1>About {SITE_NAME}</h1>
      <p>
        {SITE_NAME} is an independent technology career portal focused on curated off-campus drives,
        fresher engineering roles, paid internships, and remote software openings across India.
      </p>
      <h2>How We Verify Listings</h2>
      <p>
        Every job summary on {SITE_NAME} links directly to the hiring company&apos;s official career
        portal or verified application page. We never charge candidates for job applications.
      </p>
    </article>
  );
}
