import { getAllJobs } from '@/lib/jobs';
import { JobCard } from '@/components/JobCard';
import { Sidebar } from '@/components/Sidebar';

export default function HomePage() {
  const jobs = getAllJobs();

  return (
    <div className="main-grid">
      <section aria-label="Latest job drives">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </section>
      <Sidebar />
    </div>
  );
}
