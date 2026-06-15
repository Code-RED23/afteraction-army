import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DegreeBadge, StatusBadge, VerifiedBadge } from '@/components/salaries/SalaryBadges';
import { formatCurrency } from '@/lib/utils';
import type { SalaryEntry } from '@/types/salary';

interface SalaryTableProps {
  data: SalaryEntry[];
}

export function SalaryTable({ data }: SalaryTableProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>School</TableHead>
            <TableHead>Program</TableHead>
            <TableHead>Grad year</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Location</TableHead>
            <TableHead className="text-right">Base salary</TableHead>
            <TableHead className="text-right">Total comp</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell>
                <Link href={`/schools/${entry.schoolSlug}`} className="font-medium hover:underline">
                  {entry.schoolName}
                </Link>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap items-center gap-1.5">
                  <DegreeBadge degreeType={entry.degreeType} />
                  <span>{entry.programName ?? entry.fieldOfStudy}</span>
                  <VerifiedBadge isEduVerified={entry.isEduVerified} />
                  <StatusBadge status={entry.status} />
                </div>
              </TableCell>
              <TableCell>{entry.graduationYear}</TableCell>
              <TableCell>
                <div className="font-medium">{entry.jobTitle}</div>
                <div className="text-sm text-muted-foreground">{entry.companyName}</div>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {entry.locationCity}
                {entry.locationState ? `, ${entry.locationState}` : ''}
              </TableCell>
              <TableCell className="text-right">{formatCurrency(entry.baseSalary)}</TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency(entry.totalComp)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
