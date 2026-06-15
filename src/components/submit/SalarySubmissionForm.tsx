'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Combobox } from '@/components/shared/Combobox';
import { CurrencyInput } from '@/components/shared/CurrencyInput';
import { degreeTypeOptions } from '@/lib/constants/degree-types';
import { FIELDS_OF_STUDY } from '@/lib/constants/fields-of-study';
import { INDUSTRIES } from '@/lib/constants/industries';
import { salarySubmissionSchema, type SalarySubmissionInput } from '@/lib/validation/salary-schema';

const currentYear = new Date().getFullYear();

interface SalarySubmissionFormProps {
  schoolNames: string[];
}

const defaultValues: SalarySubmissionInput = {
  schoolName: '',
  degreeType: 'MBA',
  fieldOfStudy: '',
  programName: '',
  graduationYear: currentYear,
  jobTitle: '',
  companyName: '',
  industry: '',
  yearsExperience: 0,
  locationCity: '',
  locationState: '',
  locationCountry: 'USA',
  baseSalary: 0,
  totalComp: 0,
  signingBonus: undefined,
  relocationBonus: undefined,
  annualBonus: undefined,
  equityValue: undefined,
  isAnonymous: true,
  verifiedEmail: '',
};

export function SalarySubmissionForm({ schoolNames }: SalarySubmissionFormProps) {
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const form = useForm<SalarySubmissionInput>({
    resolver: zodResolver(salarySubmissionSchema),
    defaultValues,
  });

  async function onSubmit(values: SalarySubmissionInput) {
    setStatus('submitting');
    setErrorMessage(null);

    try {
      const response = await fetch('/api/salaries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setErrorMessage(body?.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }

      setStatus('success');
      form.reset(defaultValues);
    } catch {
      setErrorMessage('Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
          <CheckCircle2 className="size-10 text-success" />
          <h2 className="text-xl font-semibold">Thanks for sharing your data</h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Your submission is in for a quick review and will appear in Browse with a
            &quot;Pending review&quot; badge while we confirm it looks legitimate.
          </p>
          <Button onClick={() => setStatus('idle')} variant="outline" className="mt-2">
            Submit another entry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Education</CardTitle>
            <CardDescription>Where you went and what you studied.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="schoolName"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>School</FormLabel>
                  <FormControl>
                    <Combobox
                      value={field.value}
                      onChange={field.onChange}
                      options={schoolNames}
                      placeholder="Select or type a school"
                      searchPlaceholder="Search schools..."
                      emptyText="Type to add a school not listed."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="degreeType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Degree type</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a degree type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {degreeTypeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="graduationYear"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Graduation year</FormLabel>
                  <FormControl>
                    <Input type="number" inputMode="numeric" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fieldOfStudy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Field of study</FormLabel>
                  <FormControl>
                    <Combobox
                      value={field.value}
                      onChange={field.onChange}
                      options={FIELDS_OF_STUDY}
                      placeholder="Select or type a field"
                      searchPlaceholder="Search fields..."
                      emptyText="Type to add a field not listed."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="programName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Program name (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Full-Time MBA" {...field} />
                  </FormControl>
                  <FormDescription>Use this to be more specific than field of study.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job details</CardTitle>
            <CardDescription>The role this compensation is for.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="jobTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Senior Product Manager" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Google" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select an industry" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {INDUSTRIES.map((industry) => (
                        <SelectItem key={industry} value={industry}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="yearsExperience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years of experience</FormLabel>
                  <FormControl>
                    <Input type="number" inputMode="numeric" {...field} />
                  </FormControl>
                  <FormDescription>Prior to starting this role.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="locationCity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. New York" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="locationState"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. NY" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="locationCountry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Country</FormLabel>
                    <FormControl>
                      <Input placeholder="USA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compensation</CardTitle>
            <CardDescription>Annual amounts in whole US dollars.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="baseSalary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Base salary</FormLabel>
                  <FormControl>
                    <CurrencyInput value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="totalComp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total compensation</FormLabel>
                  <FormControl>
                    <CurrencyInput value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormDescription>Base + bonuses + equity (annualized).</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="signingBonus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Signing bonus (optional)</FormLabel>
                  <FormControl>
                    <CurrencyInput value={field.value ?? undefined} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="relocationBonus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Relocation bonus (optional)</FormLabel>
                  <FormControl>
                    <CurrencyInput value={field.value ?? undefined} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="annualBonus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Annual bonus (optional)</FormLabel>
                  <FormControl>
                    <CurrencyInput value={field.value ?? undefined} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="equityValue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Equity value (optional)</FormLabel>
                  <FormControl>
                    <CurrencyInput value={field.value ?? undefined} onChange={field.onChange} />
                  </FormControl>
                  <FormDescription>Annualized value of stock/RSU grants.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Verification &amp; privacy</CardTitle>
            <CardDescription>
              Submissions are anonymous by default. Verifying with a school email adds a
              &quot;.edu verified&quot; badge to your entry but is never shown publicly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="isAnonymous"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start gap-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Keep this submission anonymous</FormLabel>
                    <FormDescription>
                      We never collect your name. Company, title, and compensation are shown
                      either way — uncheck this if you&apos;d like to link this entry to your
                      account in a future update.
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <Separator />

            <FormField
              control={form.control}
              name="verifiedEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>School email (optional)</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@alumni.school.edu" {...field} />
                  </FormControl>
                  <FormDescription>
                    Used only to verify your degree and check for duplicate submissions. We never
                    store or display your email.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {status === 'error' && errorMessage && (
          <p className="text-sm text-destructive">{errorMessage}</p>
        )}

        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={status === 'submitting'}>
            {status === 'submitting' && <Loader2 className="size-4 animate-spin" />}
            Submit salary data
          </Button>
        </div>
      </form>
    </Form>
  );
}
