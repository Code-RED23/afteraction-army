import Link from 'next/link';
import { ArrowRight, GraduationCap, LineChart, ShieldCheck, Users } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SalaryCardGrid } from '@/components/salaries/SalaryCardGrid';
import { getSalaryEntries } from '@/lib/data/salaries';

const features = [
  {
    icon: Users,
    title: 'Crowdsourced & anonymous',
    description:
      'Real outcomes shared by alumni, with no names or accounts required. Optional .edu verification adds a trust badge.',
  },
  {
    icon: LineChart,
    title: 'Filter by what matters',
    description:
      'Slice by school, degree type, field of study, graduation year, industry, company, and location.',
  },
  {
    icon: ShieldCheck,
    title: 'Lightly moderated',
    description:
      'New submissions are reviewed before they’re fully published, keeping the data trustworthy.',
  },
];

export default async function LandingPage() {
  const { data, total } = await getSalaryEntries({ sort: 'recent', pageSize: 3 });

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
          <GraduationCap className="size-3.5" />
          {total.toLocaleString()}+ data points and counting
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Know what grad school
          <br />
          actually pays off.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Real, anonymous compensation data from MBA, MS, PhD, JD, MD, and other graduate programs —
          broken down by school, program, employer, and location.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/browse">
              Browse salaries
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/submit">Share your data</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Recently shared</h2>
          <Link href="/browse" className="text-sm font-medium text-primary hover:underline">
            View all
          </Link>
        </div>
        <SalaryCardGrid data={data} />
      </section>

      <section className="border-t bg-secondary/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3 sm:px-6">
          {features.map((feature) => (
            <div key={feature.title} className="space-y-2">
              <feature.icon className="size-6 text-primary" />
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
