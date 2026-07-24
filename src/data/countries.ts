export interface Country {
  slug: string;
  name: string;
  flag: string;
  region: string;
  students: string;
  avgTuition: string;
  livingCost: string;
  topUniversities: string[];
  image: string;
  imageSource: string;
  imageLicense: string;
}

export const countries: Country[] = [
  {
    slug: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    students: '1.1M+',
    avgTuition: '$25,000–$55,000/year',
    livingCost: '$12,000–$20,000/year',
    topUniversities: ['Harvard University', 'Stanford University', 'MIT'],
    image: '/images/stock/city-campus.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    students: '800K+',
    avgTuition: 'CAD $15,000–$35,000/year',
    livingCost: 'CAD $10,000–$15,000/year',
    topUniversities: ['University of Toronto', 'UBC', 'McGill University'],
    image: '/images/stock/toronto.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    students: '600K+',
    avgTuition: '£15,000–£35,000/year',
    livingCost: '£12,000–£16,000/year',
    topUniversities: ['University of Oxford', 'University of Cambridge', 'Imperial College London'],
    image: '/images/stock/london.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    students: '700K+',
    avgTuition: 'AUD $20,000–$45,000/year',
    livingCost: 'AUD $18,000–$25,000/year',
    topUniversities: ['University of Melbourne', 'ANU', 'University of Sydney'],
    image: '/images/stock/sydney.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    region: 'Europe',
    students: '400K+',
    avgTuition: '€0–€3,000/semester',
    livingCost: '€10,000–€12,000/year',
    topUniversities: ['TU Munich', 'LMU Munich', 'Heidelberg University'],
    image: '/images/stock/university-building.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    flag: '🇳🇱',
    region: 'Europe',
    students: '120K+',
    avgTuition: '€8,000–€20,000/year',
    livingCost: '€10,000–€14,000/year',
    topUniversities: ['TU Delft', 'University of Amsterdam', 'Leiden University'],
    image: '/images/stock/netherlands.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'ireland',
    name: 'Ireland',
    flag: '🇮🇪',
    region: 'Europe',
    students: '35K+',
    avgTuition: '€10,000–€25,000/year',
    livingCost: '€10,000–€15,000/year',
    topUniversities: ['Trinity College Dublin', 'UCD', 'University of Galway'],
    image: '/images/stock/graduation-group.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    region: 'Asia',
    students: '65K+',
    avgTuition: 'SGD $20,000–$40,000/year',
    livingCost: 'SGD $12,000–$18,000/year',
    topUniversities: ['NUS', 'NTU', 'SMU'],
    image: '/images/stock/city-campus.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    students: '300K+',
    avgTuition: '¥535,800–¥1,000,000/year',
    livingCost: '¥1,000,000–¥1,500,000/year',
    topUniversities: ['University of Tokyo', 'Kyoto University', 'Osaka University'],
    image: '/images/stock/japan.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    flag: '🇳🇿',
    region: 'Oceania',
    students: '120K+',
    avgTuition: 'NZD $22,000–$35,000/year',
    livingCost: 'NZD $15,000–$20,000/year',
    topUniversities: ['University of Auckland', 'University of Otago', 'Victoria University'],
    image: '/images/stock/sydney.jpg',
    imageSource: 'Unsplash',
    imageLicense: 'Unsplash License',
  },
];

export function getCountry(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}
