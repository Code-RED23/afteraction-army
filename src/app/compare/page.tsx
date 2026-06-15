import Link from 'next/link';
import type { Metadata } from 'next';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllSchools } from '@/lib/data/schools';

export const metadata: Metadata = {
  title: 'Compare schools | GradComp',
  description: 'Compare compensation outcomes across graduate programs side by side.',
};

export default function ComparePage() {
  const schools = getAllSchools();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Compare schools</h1>
        <p className="max-w-2xl text-muted-foreground">
          Put two or three programs side by side and see how median pay, top employers, and
          industries stack up.
        </p>
      </div>

      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>Comparison charts are coming soon</CardTitle>
          <CardDescription>
            We&apos;re building side-by-side comparisons across schools and programs. In the
            meantime, explore individual school pages below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {schools.map((school) => (
              <Link
                key={school.slug}
                href={`/schools/${school.slug}`}
                className="rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {school.name}
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
