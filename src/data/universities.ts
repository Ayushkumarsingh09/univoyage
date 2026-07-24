export interface University {
  slug: string;
  name: string;
  country: string;
  countrySlug: string;
  ranking: number;
  acceptanceRate: string;
  tuition: string;
  students: string;
  founded: string;
  type: string;
  programs: string[];
  image: string;
  imageSource: string;
  imageLicense: string;
}

export const universities: University[] = [
  {
    slug: 'harvard-university',
    name: 'Harvard University',
    country: 'United States',
    countrySlug: 'usa',
    ranking: 1,
    acceptanceRate: '3.4%',
    tuition: '$54,269/year',
    students: '23,000+',
    founded: '1636',
    type: 'Private Research',
    programs: ['Business', 'Law', 'Medicine', 'Engineering', 'Computer Science'],
    image: '/images/stock/university-building.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'stanford-university',
    name: 'Stanford University',
    country: 'United States',
    countrySlug: 'usa',
    ranking: 2,
    acceptanceRate: '3.7%',
    tuition: '$58,416/year',
    students: '17,000+',
    founded: '1885',
    type: 'Private Research',
    programs: ['Computer Science', 'Engineering', 'Business', 'Medicine', 'Law'],
    image: '/images/stock/university-building.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'university-of-toronto',
    name: 'University of Toronto',
    country: 'Canada',
    countrySlug: 'canada',
    ranking: 18,
    acceptanceRate: '43%',
    tuition: 'CAD $45,000–$58,000/year',
    students: '97,000+',
    founded: '1827',
    type: 'Public Research',
    programs: ['Medicine', 'Engineering', 'Business', 'Computer Science', 'Arts'],
    image: '/images/stock/toronto.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'university-of-oxford',
    name: 'University of Oxford',
    country: 'United Kingdom',
    countrySlug: 'uk',
    ranking: 3,
    acceptanceRate: '17%',
    tuition: '£28,950–£44,240/year',
    students: '26,000+',
    founded: '1096',
    type: 'Public Research',
    programs: ['PPE', 'Medicine', 'Law', 'Engineering', 'Computer Science'],
    image: '/images/stock/london.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'university-of-melbourne',
    name: 'University of Melbourne',
    country: 'Australia',
    countrySlug: 'australia',
    ranking: 14,
    acceptanceRate: '70%',
    tuition: 'AUD $44,000–$50,000/year',
    students: '52,000+',
    founded: '1853',
    type: 'Public Research',
    programs: ['Medicine', 'Law', 'Engineering', 'Business', 'Arts'],
    image: '/images/stock/sydney.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'tu-munich',
    name: 'Technical University of Munich',
    country: 'Germany',
    countrySlug: 'germany',
    ranking: 28,
    acceptanceRate: '8%',
    tuition: '€0–€3,000/semester',
    students: '50,000+',
    founded: '1868',
    type: 'Public Research',
    programs: ['Engineering', 'Computer Science', 'Physics', 'Medicine', 'Architecture'],
    image: '/images/stock/university-building.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'nus',
    name: 'National University of Singapore',
    country: 'Singapore',
    countrySlug: 'singapore',
    ranking: 8,
    acceptanceRate: '5%',
    tuition: 'SGD $29,000–$38,000/year',
    students: '40,000+',
    founded: '1905',
    type: 'Public Research',
    programs: ['Engineering', 'Business', 'Medicine', 'Computer Science', 'Law'],
    image: '/images/stock/city-campus.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'university-of-tokyo',
    name: 'University of Tokyo',
    country: 'Japan',
    countrySlug: 'japan',
    ranking: 23,
    acceptanceRate: '34%',
    tuition: '¥535,800/year',
    students: '28,000+',
    founded: '1877',
    type: 'Public Research',
    programs: ['Engineering', 'Medicine', 'Law', 'Economics', 'Science'],
    image: '/images/stock/japan.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
];

export function getUniversity(slug: string): University | undefined {
  return universities.find((u) => u.slug === slug);
}
