export const SITE = {
  name: 'UniVoyage',
  tagline: 'Your Dream University Awaits',
  description:
    'Discover universities worldwide, plan your admissions journey, find scholarships, and navigate student visas with trusted guides from UniVoyage.',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://univoyage.com',
  email: 'hello@univoyage.com',
  founded: '2024',
  social: {
    twitter: 'https://twitter.com/univoyage',
    linkedin: 'https://linkedin.com/company/univoyage',
    youtube: 'https://youtube.com/@univoyage',
  },
} as const;

export const BRAND = {
  colors: {
    navy: '#0A1628',
    teal: '#00C9A7',
    gold: '#F4B942',
    sky: '#4A90D9',
    coral: '#FF6B6B',
    mist: '#F0F4F8',
  },
  fonts: {
    display: 'Outfit',
    body: 'Plus Jakarta Sans',
  },
  emotions: ['Achievement', 'Discovery', 'Opportunity', 'Growth', 'Trust', 'Future'],
} as const;
