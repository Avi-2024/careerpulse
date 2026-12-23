import Link from 'next/link';
import { getAllJobs } from '@/lib/jobs';

export function Sidebar() {
  const recent = getAllJobs().slice(0, 5);

  return (
    <aside>
      <div className="side-box">
        <div className="side-title-pill">Follow Us</div>
        <div className="social-stack">
          <a className="social-btn bg-wa" href="#" rel="nofollow noopener">
            Join WhatsApp
          </a>
          <a className="social-btn bg-tg" href="https://t.me/jobsnexilo" target="_blank" rel="nofollow noopener noreferrer">
            Join Telegram
          </a>
          <a className="social-btn bg-ig" href="#" rel="nofollow noopener">
            Instagram
          </a>
          <a className="social-btn bg-li" href="#" rel="nofollow noopener">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="side-box">
        <div className="side-title-pill">Career Guides</div>
        <div className="guide-links">
          <Link className="guide-link" href="/category/guides/">
            <span>DSA &amp; Interview Prep</span>
            <span>›</span>
          </Link>
          <Link className="guide-link" href="/category/freshers/">
            <span>2026 Freshers Drives</span>
            <span>›</span>
          </Link>
          <Link className="guide-link" href="/category/internships/">
            <span>Paid Tech Internships</span>
            <span>›</span>
          </Link>
        </div>
      </div>

      <div className="side-box">
        <div className="side-title-pill">Recent Posts</div>
        <div className="recent-list">
          {recent.map((j) => (
            <Link key={j.id} className="recent-item" href={`/jobs/${j.slug}/`}>
              {j.title}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
