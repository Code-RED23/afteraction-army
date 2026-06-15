import { seedSalaryEntries, seedSchools } from './seed-data';
import type {
  SalaryEntry,
  SalaryEntrySubmission,
  SalaryQueryParams,
  SalaryQueryResult,
} from '@/types/salary';

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function toSalaryEntry(entry: (typeof seedSalaryEntries)[number]): SalaryEntry {
  const school = seedSchools.find((s) => s.name === entry.schoolName);
  return {
    ...entry,
    schoolSlug: school?.slug ?? slugify(entry.schoolName),
    programName: entry.programName ?? null,
    locationState: entry.locationState ?? null,
    signingBonus: entry.signingBonus ?? null,
    relocationBonus: entry.relocationBonus ?? null,
    annualBonus: entry.annualBonus ?? null,
    equityValue: entry.equityValue ?? null,
    emailDomain: entry.emailDomain ?? null,
  };
}

// Module-level mutable mock store. Swap this whole module out for a
// Prisma-backed implementation (see prisma/schema.prisma) once DATABASE_URL
// is configured — getSalaryEntries/createSalaryEntry keep the same shapes.
// Stashed on globalThis so the store survives Next.js's separate module
// instances for route handlers vs. server components in dev.
const globalForSalaries = globalThis as unknown as { mockSalaries?: SalaryEntry[] };

const mockSalaries: SalaryEntry[] =
  globalForSalaries.mockSalaries ?? seedSalaryEntries.map(toSalaryEntry);

if (process.env.NODE_ENV !== 'production') {
  globalForSalaries.mockSalaries = mockSalaries;
}

// Entries that are still under review remain visible (with a "Pending
// review" badge) so the submit -> browse loop is demoable; only flagged or
// rejected entries are hidden.
function isVisible(entry: SalaryEntry): boolean {
  return entry.status === 'APPROVED' || entry.status === 'PENDING';
}

function matchesFilters(entry: SalaryEntry, params: SalaryQueryParams): boolean {
  if (params.school && entry.schoolSlug !== params.school) return false;
  if (params.degreeType && entry.degreeType !== params.degreeType) return false;
  if (params.fieldOfStudy && entry.fieldOfStudy !== params.fieldOfStudy) return false;
  if (params.graduationYear && entry.graduationYear !== params.graduationYear) return false;
  if (params.industry && entry.industry !== params.industry) return false;
  if (params.company && !entry.companyName.toLowerCase().includes(params.company.toLowerCase())) {
    return false;
  }
  if (params.location) {
    const loc = params.location.toLowerCase();
    const matches =
      entry.locationCity.toLowerCase().includes(loc) ||
      (entry.locationState ?? '').toLowerCase().includes(loc);
    if (!matches) return false;
  }
  return true;
}

function sortEntries(entries: SalaryEntry[], sort?: SalaryQueryParams['sort']): SalaryEntry[] {
  const sorted = [...entries];
  switch (sort) {
    case 'totalComp_asc':
      return sorted.sort((a, b) => a.totalComp - b.totalComp);
    case 'baseSalary_desc':
      return sorted.sort((a, b) => b.baseSalary - a.baseSalary);
    case 'baseSalary_asc':
      return sorted.sort((a, b) => a.baseSalary - b.baseSalary);
    case 'recent':
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case 'totalComp_desc':
    default:
      return sorted.sort((a, b) => b.totalComp - a.totalComp);
  }
}

export async function getSalaryEntries(params: SalaryQueryParams = {}): Promise<SalaryQueryResult> {
  const page = params.page && params.page > 0 ? params.page : 1;
  const pageSize = params.pageSize && params.pageSize > 0 ? params.pageSize : 20;

  const filtered = mockSalaries.filter(isVisible).filter((entry) => matchesFilters(entry, params));
  const sorted = sortEntries(filtered, params.sort);

  const start = (page - 1) * pageSize;
  const data = sorted.slice(start, start + pageSize);

  return { data, total: sorted.length, page, pageSize };
}

export async function getSalaryEntryById(id: string): Promise<SalaryEntry | null> {
  return mockSalaries.find((entry) => entry.id === id) ?? null;
}

export async function getSalaryEntriesBySchoolSlug(slug: string): Promise<SalaryEntry[]> {
  return mockSalaries.filter((entry) => isVisible(entry) && entry.schoolSlug === slug);
}

export interface SalaryFilterOptions {
  fieldsOfStudy: string[];
  graduationYears: number[];
}

export async function getFilterOptions(): Promise<SalaryFilterOptions> {
  const visible = mockSalaries.filter(isVisible);
  const fieldsOfStudy = Array.from(new Set(visible.map((entry) => entry.fieldOfStudy))).sort();
  const graduationYears = Array.from(new Set(visible.map((entry) => entry.graduationYear))).sort(
    (a, b) => b - a
  );

  return { fieldsOfStudy, graduationYears };
}

export async function createSalaryEntry(input: SalaryEntrySubmission): Promise<SalaryEntry> {
  const school = seedSchools.find((s) => s.name.toLowerCase() === input.schoolName.toLowerCase());
  const emailDomain = input.verifiedEmail ? input.verifiedEmail.split('@')[1]?.toLowerCase() : undefined;
  const isEduVerified = Boolean(emailDomain?.endsWith('.edu'));

  const entry: SalaryEntry = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    schoolName: input.schoolName,
    schoolSlug: school?.slug ?? slugify(input.schoolName),
    degreeType: input.degreeType,
    fieldOfStudy: input.fieldOfStudy,
    programName: input.programName ?? null,
    graduationYear: input.graduationYear,
    jobTitle: input.jobTitle,
    companyName: input.companyName,
    industry: input.industry,
    yearsExperience: input.yearsExperience,
    locationCity: input.locationCity,
    locationState: input.locationState ?? null,
    locationCountry: input.locationCountry || 'USA',
    baseSalary: input.baseSalary,
    totalComp: input.totalComp,
    signingBonus: input.signingBonus ?? null,
    relocationBonus: input.relocationBonus ?? null,
    annualBonus: input.annualBonus ?? null,
    equityValue: input.equityValue ?? null,
    isAnonymous: input.isAnonymous,
    emailDomain: emailDomain ?? null,
    isEduVerified,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };

  // TODO: rate limit by ipHash (e.g. Upstash Redis or in-memory token bucket)
  // — cap submissions per IP per hour before pushing to the store.
  mockSalaries.unshift(entry);
  return entry;
}
