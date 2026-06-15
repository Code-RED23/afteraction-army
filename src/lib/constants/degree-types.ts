import { DEGREE_TYPES, DEGREE_TYPE_LABELS, type DegreeType } from '@/types/salary';

export const degreeTypeOptions: { value: DegreeType; label: string }[] = DEGREE_TYPES.map((value) => ({
  value,
  label: DEGREE_TYPE_LABELS[value],
}));
