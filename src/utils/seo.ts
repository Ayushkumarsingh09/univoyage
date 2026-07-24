import { SITE } from '../data/site';

export interface SEOProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  publishedAt?: Date;
  updatedAt?: Date;
  author?: string;
  noindex?: boolean;
  canonical?: string;
}

export function getCanonicalUrl(path: string): string {
  const base = SITE.url.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function calculateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).replace(/\s+\S*$/, '') + '…';
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'country-guides': 'Country Guides',
    'university-profiles': 'University Profiles',
    scholarships: 'Scholarships',
    'student-visas': 'Student Visas',
    'degree-guides': 'Degree Guides',
    'student-life': 'Student Life',
    'admissions-guides': 'Admissions Guides',
    'application-resources': 'Application Resources',
    rankings: 'Rankings',
    'study-costs': 'Study Costs',
    accommodation: 'Accommodation',
    programs: 'Programs & Degrees',
  };
  return labels[category] || category;
}

export function getCategoryPath(category: string): string {
  const paths: Record<string, string> = {
    'country-guides': '/countries',
    'university-profiles': '/universities',
    scholarships: '/scholarships',
    'student-visas': '/student-visas',
    'degree-guides': '/programs',
    'student-life': '/student-life',
    'admissions-guides': '/admissions-guides',
    'application-resources': '/application-resources',
    rankings: '/rankings',
    'study-costs': '/study-costs',
    accommodation: '/accommodation',
    programs: '/programs',
  };
  return paths[category] || '/guides';
}
