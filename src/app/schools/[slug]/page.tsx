import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SalaryTable } from '@/components/salaries/SalaryTable';
import { getSalaryEntriesBySchoolSlug } from '@/lib/data/salaries';
import { getSchoolBySlug } from '@/lib/data/schools';
import { formatCurrency } from '@/lib/utils';

interface SchoolPageProps {
  params: Promise<{ slug: string }>;
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const index = (sorted.length - 1) * p;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (index - lower);
}

function topEntries(counts: Map<string, number>, limit: number): [string, number][] {
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

export async function generateMetadata({ params }: SchoolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);

  return {
    title: school ? `${school.name} salaries | GradComp` : 'School not found | GradComp',
  };
}

export default async function SchoolPage({ params }: SchoolPageProps) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);

  if (!school) {
    notFound();
  }

  const entries = await getSalaryEntriesBySchoolSlug(slug);
  const totalComps = entries.map((entry) => entry.totalComp).sort((a, b) => a - b);

  const companyCounts = new Map<string, number>();
  const industryCounts = new Map<string, number>();
  for (const entry of entries) {
    companyCounts.set(entry.companyName, (companyCounts.get(entry.companyName) ?? 0) + 1);
    industryCounts.set(entry.industry, (industryCounts.get(entry.industry) ?? 0) + 1);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{school.name}</h1>
        <p className="text-muted-foreground">
          {school.city}, {school.state} &middot; {entries.length} data point
          {entries.length === 1 ? '' : 's'}
        </p>
      </div>

      {entries.length === 0 ? (
        <p className="text-muted-foreground">
          No salary data yet for this school.{' '}
          <Link href="/submit" className="font-medium text-primary hover:underline">
            Be the first to share yours.
          </Link>
        </p>
      ) : (
        <>
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  25th percentile
                </CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-bold">
                {formatCurrency(percentile(totalComps, 0.25))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Median total comp
                </CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-bold">
                {formatCurrency(percentile(totalComps, 0.5))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  75th percentile
                </CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-bold">
                {formatCurrency(percentile(totalComps, 0.75))}
              </CardContent>
            </Card>
          </div>

          <div className="mb-8 grid gap-6 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Top employers</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {topEntries(companyCounts, 5).map(([name, count]) => (
                    <li key={name} className="flex items-center justify-between">
                      <span>{name}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Top industries</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {topEntries(industryCounts, 5).map(([name, count]) => (
                    <li key={name} className="flex items-center justify-between">
                      <span>{name}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <SalaryTable data={entries} />
        </>
      )}

      <Card className="mt-8 border-dashed">
        <CardContent className="py-8 text-center text-sm text-muted-foreground">
          Per-program breakdowns and salary trend charts are coming soon.
        </CardContent>
      </Card>
    </div>
  );
}
