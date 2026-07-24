export interface Tool {
  slug: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

export const tools: Tool[] = [
  { slug: 'gpa-calculator', name: 'GPA Calculator', description: 'Calculate your GPA on a 4.0 scale from course grades and credits.', icon: '📊', category: 'Academic' },
  { slug: 'cgpa-converter', name: 'CGPA Converter', description: 'Convert CGPA between different grading systems worldwide.', icon: '🔄', category: 'Academic' },
  { slug: 'tuition-calculator', name: 'Tuition Cost Calculator', description: 'Estimate total tuition costs across countries and programs.', icon: '💰', category: 'Financial' },
  { slug: 'living-cost-calculator', name: 'Living Cost Calculator', description: 'Plan monthly living expenses for your study destination.', icon: '🏠', category: 'Financial' },
  { slug: 'scholarship-finder', name: 'Scholarship Finder', description: 'Match with scholarships based on your profile and goals.', icon: '🎓', category: 'Financial' },
  { slug: 'admission-timeline', name: 'Admission Timeline Planner', description: 'Build a personalized application timeline with key deadlines.', icon: '📅', category: 'Planning' },
  { slug: 'application-checklist', name: 'Application Checklist Generator', description: 'Generate a complete checklist for your target universities.', icon: '✅', category: 'Planning' },
  { slug: 'study-budget-planner', name: 'Study Budget Planner', description: 'Create a comprehensive study abroad budget plan.', icon: '📋', category: 'Financial' },
  { slug: 'ielts-converter', name: 'IELTS Score Converter', description: 'Convert IELTS scores to TOEFL, CEFR, and other standards.', icon: '🌐', category: 'Academic' },
  { slug: 'sat-converter', name: 'SAT Score Converter', description: 'Convert SAT scores to ACT and other test equivalents.', icon: '📝', category: 'Academic' },
  { slug: 'university-comparison', name: 'University Comparison Tool', description: 'Compare universities side by side on key metrics.', icon: '🏛️', category: 'Research' },
  { slug: 'country-comparison', name: 'Country Comparison Tool', description: 'Compare study destinations across costs, visas, and outcomes.', icon: '🌍', category: 'Research' },
  { slug: 'deadline-tracker', name: 'Deadline Tracker', description: 'Track and manage application deadlines across universities.', icon: '⏰', category: 'Planning' },
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
