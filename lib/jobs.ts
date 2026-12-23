import fs from 'node:fs';
import path from 'node:path';

export interface JobListing {
  id: string;
  slug: string;
  company: string;
  color: string;
  category: string;
  categoryLabel: string;
  shortRole: string;
  title: string;
  excerpt: string;
  location: string;
  batch: string;
  salary: string;
  experience?: string;
  qualification?: string;
  postedAt: string;
  applyUrl: string;
  skills: string[];
  highlights: string[];
  aboutCompany?: string;
  roleDetails?: string;
  eligibilityDetails?: string[];
  applicationSteps?: string[];
  finalWords?: string;
}

export const SITE_NAME = 'CareerPulse';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://careerpulse.in';

export const CATEGORIES = [
  { slug: 'freshers', label: 'Freshers' },
  { slug: 'internships', label: 'Internships' },
  { slug: 'remote', label: 'Remote' },
  { slug: 'experienced', label: 'Experienced' },
  { slug: 'hackathons', label: 'Hackathons' },
  { slug: 'trainee', label: 'Trainee' },
  { slug: 'guides', label: 'Guides' },
];

export function getAllJobs(): JobListing[] {
  const filePath = path.join(process.cwd(), 'data', 'jobs.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const list = JSON.parse(raw) as JobListing[];
  return list.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
}

export function getJobBySlug(slug: string): JobListing | undefined {
  return getAllJobs().find((j) => j.slug === slug);
}

export function getJobsByCategory(categorySlug: string): JobListing[] {
  return getAllJobs().filter((j) => j.category.toLowerCase() === categorySlug.toLowerCase());
}
