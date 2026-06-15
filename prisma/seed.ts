import { PrismaClient } from '@prisma/client';
import { seedSchools, seedSalaryEntries } from '@/lib/data/seed-data';
import { INDUSTRIES } from '@/lib/constants/industries';
import { FIELDS_OF_STUDY } from '@/lib/constants/fields-of-study';

const prisma = new PrismaClient();

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function main() {
  console.log('Seeding schools...');
  const schoolBySlug = new Map<string, string>();
  for (const school of seedSchools) {
    const record = await prisma.school.upsert({
      where: { slug: school.slug },
      update: {
        name: school.name,
        city: school.city,
        state: school.state,
        country: school.country,
      },
      create: {
        name: school.name,
        slug: school.slug,
        city: school.city,
        state: school.state,
        country: school.country,
      },
    });
    schoolBySlug.set(school.slug, record.id);
  }

  console.log('Seeding industries...');
  const industryBySlug = new Map<string, string>();
  for (const name of INDUSTRIES) {
    const slug = slugify(name);
    const record = await prisma.industry.upsert({
      where: { slug },
      update: { name },
      create: { name, slug },
    });
    industryBySlug.set(name, record.id);
  }

  console.log('Seeding fields of study...');
  const fieldBySlug = new Map<string, string>();
  for (const name of FIELDS_OF_STUDY) {
    const slug = slugify(name);
    const record = await prisma.fieldOfStudy.upsert({
      where: { slug },
      update: { name },
      create: { name, slug },
    });
    fieldBySlug.set(name, record.id);
  }

  console.log('Seeding salary entries...');
  for (const entry of seedSalaryEntries) {
    const school = seedSchools.find((s) => s.name === entry.schoolName);
    const schoolId = school ? schoolBySlug.get(school.slug) : undefined;
    if (!schoolId) {
      console.warn(`Skipping entry ${entry.id}: unknown school "${entry.schoolName}"`);
      continue;
    }

    await prisma.salaryEntry.upsert({
      where: { id: entry.id },
      update: {},
      create: {
        id: entry.id,
        schoolId,
        degreeType: entry.degreeType,
        fieldOfStudyId: fieldBySlug.get(entry.fieldOfStudy) ?? null,
        programName: entry.programName ?? null,
        graduationYear: entry.graduationYear,
        jobTitle: entry.jobTitle,
        companyName: entry.companyName,
        industryId: industryBySlug.get(entry.industry) ?? null,
        yearsExperience: entry.yearsExperience,
        locationCity: entry.locationCity,
        locationState: entry.locationState,
        locationCountry: entry.locationCountry,
        baseSalary: entry.baseSalary,
        totalComp: entry.totalComp,
        signingBonus: entry.signingBonus ?? null,
        relocationBonus: entry.relocationBonus ?? null,
        annualBonus: entry.annualBonus ?? null,
        equityValue: entry.equityValue ?? null,
        isAnonymous: entry.isAnonymous,
        emailDomain: entry.emailDomain ?? null,
        isEduVerified: entry.isEduVerified,
        status: entry.status,
        createdAt: new Date(entry.createdAt),
      },
    });
  }

  console.log('Seed complete.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
