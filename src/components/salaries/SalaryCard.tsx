import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DegreeBadge, StatusBadge, VerifiedBadge } from '@/components/salaries/SalaryBadges';
import { formatCurrency } from '@/lib/utils';
import type { SalaryEntry } from '@/types/salary';

interface SalaryCardProps {
  entry: SalaryEntry;
}

export function SalaryCard({ entry }: SalaryCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/schools/${entry.schoolSlug}`} className="font-semibold hover:underline">
            {entry.schoolName}
          </Link>
          <DegreeBadge degreeType={entry.degreeType} />
        </div>
        <p className="text-sm text-muted-foreground">
          {entry.programName ?? entry.fieldOfStudy} &middot; Class of {entry.graduationYear}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="font-medium">{entry.jobTitle}</p>
          <p className="text-sm text-muted-foreground">
            {entry.companyName} &middot; {entry.locationCity}
            {entry.locationState ? `, ${entry.locationState}` : ''}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Base salary</p>
            <p className="text-lg font-semibold">{formatCurrency(entry.baseSalary)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total comp</p>
            <p className="text-lg font-semibold">{formatCurrency(entry.totalComp)}</p>
          </div>
        </div>

        {(entry.isEduVerified || entry.status === 'PENDING') && (
          <div className="flex flex-wrap gap-1.5">
            <VerifiedBadge isEduVerified={entry.isEduVerified} />
            <StatusBadge status={entry.status} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
