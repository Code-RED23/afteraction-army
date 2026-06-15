export const INDUSTRIES = [
  'Technology',
  'Finance',
  'Consulting',
  'Consumer Goods',
  'Healthcare',
  'Legal',
  'Government & Nonprofit',
  'Education',
  'Automotive',
  'Manufacturing',
  'Media & Entertainment',
  'Energy',
  'Real Estate',
  'Aerospace & Defense',
  'Retail',
] as const;

export type Industry = (typeof INDUSTRIES)[number];
