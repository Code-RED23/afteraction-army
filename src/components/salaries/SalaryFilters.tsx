'use client';

import * as React from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { degreeTypeOptions } from '@/lib/constants/degree-types';
import { INDUSTRIES } from '@/lib/constants/industries';

interface SalaryFiltersProps {
  schools: { slug: string; name: string }[];
  fieldsOfStudy: string[];
  graduationYears: number[];
}

const ALL = 'all';

export function SalaryFilters({ schools, fieldsOfStudy, graduationYears }: SalaryFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [company, setCompany] = React.useState(searchParams.get('company') ?? '');
  const [location, setLocation] = React.useState(searchParams.get('location') ?? '');
  const [prevSearchParams, setPrevSearchParams] = React.useState(searchParams);

  if (searchParams !== prevSearchParams) {
    setPrevSearchParams(searchParams);
    setCompany(searchParams.get('company') ?? '');
    setLocation(searchParams.get('location') ?? '');
  }

  function updateParams(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value && value !== ALL) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
    params.delete('page');
    router.push(params.size > 0 ? `${pathname}?${params.toString()}` : pathname);
  }

  // Debounce free-text inputs so we don't navigate on every keystroke.
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      if (company !== (searchParams.get('company') ?? '')) {
        updateParams({ company });
      }
    }, 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [company]);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      if (location !== (searchParams.get('location') ?? '')) {
        updateParams({ location });
      }
    }, 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const hasActiveFilters = Array.from(searchParams.keys()).some(
    (key) => !['sort', 'view', 'page'].includes(key)
  );

  function clearFilters() {
    setCompany('');
    setLocation('');
    const params = new URLSearchParams(searchParams.toString());
    for (const key of Array.from(params.keys())) {
      if (!['sort', 'view'].includes(key)) params.delete(key);
    }
    router.push(params.size > 0 ? `${pathname}?${params.toString()}` : pathname);
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">School</span>
        <Select
          value={searchParams.get('school') ?? ALL}
          onValueChange={(value) => updateParams({ school: value })}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All schools" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All schools</SelectItem>
            {schools.map((school) => (
              <SelectItem key={school.slug} value={school.slug}>
                {school.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Degree</span>
        <Select
          value={searchParams.get('degreeType') ?? ALL}
          onValueChange={(value) => updateParams({ degreeType: value })}
        >
          <SelectTrigger className="w-32">
            <SelectValue placeholder="All degrees" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All degrees</SelectItem>
            {degreeTypeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Field of study</span>
        <Select
          value={searchParams.get('fieldOfStudy') ?? ALL}
          onValueChange={(value) => updateParams({ fieldOfStudy: value })}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All fields" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All fields</SelectItem>
            {fieldsOfStudy.map((field) => (
              <SelectItem key={field} value={field}>
                {field}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Industry</span>
        <Select
          value={searchParams.get('industry') ?? ALL}
          onValueChange={(value) => updateParams({ industry: value })}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All industries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All industries</SelectItem>
            {INDUSTRIES.map((industry) => (
              <SelectItem key={industry} value={industry}>
                {industry}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Grad year</span>
        <Select
          value={searchParams.get('graduationYear') ?? ALL}
          onValueChange={(value) => updateParams({ graduationYear: value })}
        >
          <SelectTrigger className="w-28">
            <SelectValue placeholder="All years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All years</SelectItem>
            {graduationYears.map((year) => (
              <SelectItem key={year} value={String(year)}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Company</span>
        <Input
          className="w-40"
          placeholder="e.g. Google"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Location</span>
        <Input
          className="w-40"
          placeholder="e.g. New York"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
          <X />
          Clear filters
        </Button>
      )}
    </div>
  );
}
