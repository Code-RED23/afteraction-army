import { z } from 'zod';
import { DEGREE_TYPES } from '@/types/salary';

const currentYear = new Date().getFullYear();

export const salarySubmissionSchema = z
  .object({
    schoolName: z.string().min(2, 'School name is required'),
    degreeType: z.enum(DEGREE_TYPES),
    fieldOfStudy: z.string().min(2, 'Field of study is required'),
    programName: z.string().optional(),
    graduationYear: z.coerce
      .number()
      .int()
      .min(2000, 'Enter a valid graduation year')
      .max(currentYear + 2, 'Enter a valid graduation year'),
    jobTitle: z.string().min(2, 'Job title is required'),
    companyName: z.string().min(2, 'Company name is required'),
    industry: z.string().min(2, 'Industry is required'),
    yearsExperience: z.coerce.number().int().min(0).max(50),
    locationCity: z.string().min(2, 'City is required'),
    locationState: z.string().optional(),
    locationCountry: z.string().default('USA'),
    baseSalary: z.coerce.number().int().positive('Base salary must be greater than 0'),
    totalComp: z.coerce.number().int().positive('Total comp must be greater than 0'),
    signingBonus: z.coerce.number().int().nonnegative().optional(),
    relocationBonus: z.coerce.number().int().nonnegative().optional(),
    annualBonus: z.coerce.number().int().nonnegative().optional(),
    equityValue: z.coerce.number().int().nonnegative().optional(),
    isAnonymous: z.boolean().default(true),
    verifiedEmail: z
      .union([z.literal(''), z.string().email('Enter a valid email address')])
      .optional(),
  })
  .refine((data) => data.totalComp >= data.baseSalary, {
    message: 'Total compensation must be at least the base salary',
    path: ['totalComp'],
  });

export type SalarySubmissionInput = z.infer<typeof salarySubmissionSchema>;
