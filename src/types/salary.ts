export const DEGREE_TYPES = [
  'MBA',
  'MS',
  'MENG',
  'PHD',
  'MD',
  'JD',
  'MPA',
  'MPH',
  'MFA',
  'LLM',
  'OTHER',
] as const;

export type DegreeType = (typeof DEGREE_TYPES)[number];

export const DEGREE_TYPE_LABELS: Record<DegreeType, string> = {
  MBA: 'MBA',
  MS: 'MS',
  MENG: 'MEng',
  PHD: 'PhD',
  MD: 'MD',
  JD: 'JD',
  MPA: 'MPA',
  MPH: 'MPH',
  MFA: 'MFA',
  LLM: 'LLM',
  OTHER: 'Other',
};

export const SUBMISSION_STATUSES = ['PENDING', 'APPROVED', 'FLAGGED', 'REJECTED'] as const;

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

export interface SalaryEntry {
  id: string;
  schoolName: string;
  schoolSlug: string;
  degreeType: DegreeType;
  fieldOfStudy: string;
  programName?: string | null;
  graduationYear: number;
  jobTitle: string;
  companyName: string;
  industry: string;
  yearsExperience: number;
  locationCity: string;
  locationState?: string | null;
  locationCountry: string;

  // Compensation, whole USD
  baseSalary: number;
  totalComp: number;
  signingBonus?: number | null;
  relocationBonus?: number | null;
  annualBonus?: number | null;
  equityValue?: number | null;

  // Verification / anonymity
  isAnonymous: boolean;
  emailDomain?: string | null;
  isEduVerified: boolean;

  status: SubmissionStatus;
  createdAt: string;
}

export type SalaryEntrySubmission = Omit<
  SalaryEntry,
  'id' | 'schoolSlug' | 'emailDomain' | 'isEduVerified' | 'status' | 'createdAt'
> & {
  verifiedEmail?: string;
};

export type SalarySortOption =
  | 'totalComp_desc'
  | 'totalComp_asc'
  | 'baseSalary_desc'
  | 'baseSalary_asc'
  | 'recent';

export const SORT_OPTIONS: { value: SalarySortOption; label: string }[] = [
  { value: 'totalComp_desc', label: 'Total comp: high to low' },
  { value: 'totalComp_asc', label: 'Total comp: low to high' },
  { value: 'baseSalary_desc', label: 'Base salary: high to low' },
  { value: 'baseSalary_asc', label: 'Base salary: low to high' },
  { value: 'recent', label: 'Most recent' },
];

export interface SalaryQueryParams {
  school?: string;
  degreeType?: DegreeType;
  fieldOfStudy?: string;
  graduationYear?: number;
  industry?: string;
  company?: string;
  location?: string;
  sort?: SalarySortOption;
  page?: number;
  pageSize?: number;
}

export interface SalaryQueryResult {
  data: SalaryEntry[];
  total: number;
  page: number;
  pageSize: number;
}
