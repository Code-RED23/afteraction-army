import { seedSchools, type SeedSchool } from './seed-data';

export function getAllSchools(): SeedSchool[] {
  return seedSchools;
}

export function getSchoolNames(): string[] {
  return seedSchools.map((school) => school.name);
}

export function getSchoolBySlug(slug: string): SeedSchool | null {
  return seedSchools.find((school) => school.slug === slug) ?? null;
}
