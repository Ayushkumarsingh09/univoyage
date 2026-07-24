export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  image: string;
}

export const authors: Author[] = [
  {
    slug: 'sarah-chen',
    name: 'Dr. Sarah Chen',
    role: 'Senior Admissions Advisor',
    bio: 'Former admissions officer at a top US university with 12 years of experience guiding international students through competitive application processes.',
    expertise: ['US Admissions', 'Scholarships', 'Essay Strategy'],
    image: '/images/stock/advisor-woman.jpg',
  },
  {
    slug: 'james-okonkwo',
    name: 'James Okonkwo',
    role: 'International Education Consultant',
    bio: 'Certified education consultant specializing in UK, Canada, and Australia study pathways for students from Africa and South Asia.',
    expertise: ['UK Admissions', 'Visa Guidance', 'Country Comparison'],
    image: '/images/stock/advisor-man.jpg',
  },
  {
    slug: 'elena-volkov',
    name: 'Elena Volkov',
    role: 'European Education Specialist',
    bio: 'Expert in German, Dutch, and Nordic higher education systems with deep knowledge of tuition-free and low-cost study options in Europe.',
    expertise: ['European Education', 'German Admissions', 'Cost Planning'],
    image: '/images/stock/student-woman-2.jpg',
  },
  {
    slug: 'priya-sharma',
    name: 'Priya Sharma',
    role: 'Scholarship & Financial Aid Advisor',
    bio: 'Helps students identify and secure merit-based and need-based funding opportunities across 40+ countries.',
    expertise: ['Scholarships', 'Financial Aid', 'Budget Planning'],
    image: '/images/stock/advisor-woman-2.jpg',
  },
  {
    slug: 'marcus-williams',
    name: 'Marcus Williams',
    role: 'Graduate Programs Specialist',
    bio: 'MBA and graduate admissions expert with experience at Fortune 500 recruiting and top business school admissions committees.',
    expertise: ['MBA', 'Graduate Admissions', 'Career Outcomes'],
    image: '/images/stock/student-man.jpg',
  },
];

export function getAuthor(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}
