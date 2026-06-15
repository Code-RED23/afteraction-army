import type { Metadata } from 'next';
import { getFilterOptions, getSalaryEntries } from '@/lib/data/salaries';
import { getAllSchools } from '@/lib/data/schools';
import { parseSalaryQueryParams, toURLSearchParams } from '@/lib/query-params';
import { SalaryFilters } from '@/components/salaries/SalaryFilters';
import { SalarySortControl } from '@/components/salaries/SalarySortControl';
import { ViewToggle } from '@/components/salaries/ViewToggle';
import { SalaryTable } from '@/components/salaries/SalaryTable';
import { SalaryCardGrid } from '@/components/salaries/SalaryCardGrid';
import { SalaryPagination } from '@/components/salaries/SalaryPagination';

export const metadata: Metadata = {
  title: 'Browse salaries | GradComp',
  description: 'Filter and sort crowdsourced compensation data by school, program, and employer.',
};

interface BrowsePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function BrowsePage({ searchParams }: BrowsePageProps) {
  const resolvedSearchParams = await searchParams;
  const params = parseSalaryQueryParams(toURLSearchParams(resolvedSearchParams));

  const [result, filterOptions] = await Promise.all([getSalaryEntries(params), getFilterOptions()]);
  const schools = getAllSchools().map((school) => ({ slug: school.slug, name: school.name }));
  const view = resolvedSearchParams.view === 'grid' ? 'grid' : 'table';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Browse salaries</h1>
        <p className="text-muted-foreground">
          {result.total.toLocaleString()} reported {result.total === 1 ? 'salary' : 'salaries'} across{' '}
          {schools.length} schools.
        </p>
      </div>

      <div className="mb-6 space-y-4">
        <SalaryFilters
          schools={schools}
          fieldsOfStudy={filterOptions.fieldsOfStudy}
          graduationYears={filterOptions.graduationYears}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Showing {result.data.length} of {result.total.toLocaleString()}
          </p>
          <div className="flex items-center gap-2">
            <SalarySortControl />
            <ViewToggle />
          </div>
        </div>
      </div>

      {result.data.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No salaries match your filters yet. Try broadening your search.
        </p>
      ) : view === 'grid' ? (
        <SalaryCardGrid data={result.data} />
      ) : (
        <SalaryTable data={result.data} />
      )}

      <div className="mt-8">
        <SalaryPagination
          page={result.page}
          pageSize={result.pageSize}
          total={result.total}
          searchParams={resolvedSearchParams}
        />
      </div>
    </div>
  );
}
