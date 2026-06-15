import { Badge } from '@/components/ui/badge';
import { DEGREE_TYPE_LABELS, type SalaryEntry } from '@/types/salary';

export function DegreeBadge({ degreeType }: { degreeType: SalaryEntry['degreeType'] }) {
  return <Badge variant="secondary">{DEGREE_TYPE_LABELS[degreeType]}</Badge>;
}

export function StatusBadge({ status }: { status: SalaryEntry['status'] }) {
  if (status !== 'PENDING') return null;
  return <Badge variant="outline">Pending review</Badge>;
}

export function VerifiedBadge({ isEduVerified }: { isEduVerified: boolean }) {
  if (!isEduVerified) return null;
  return <Badge variant="success">.edu verified</Badge>;
}
