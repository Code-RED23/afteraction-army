import { SalaryCard } from '@/components/salaries/SalaryCard';
import type { SalaryEntry } from '@/types/salary';

interface SalaryCardGridProps {
  data: SalaryEntry[];
}

export function SalaryCardGrid({ data }: SalaryCardGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((entry) => (
        <SalaryCard key={entry.id} entry={entry} />
      ))}
    </div>
  );
}
