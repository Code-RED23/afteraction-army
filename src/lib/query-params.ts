import { DEGREE_TYPES, SORT_OPTIONS, type SalaryQueryParams } from '@/types/salary';

export function parseSalaryQueryParams(searchParams: URLSearchParams): SalaryQueryParams {
  const params: SalaryQueryParams = {};

  const school = searchParams.get('school');
  if (school) params.school = school;

  const degreeType = searchParams.get('degreeType');
  if (degreeType && (DEGREE_TYPES as readonly string[]).includes(degreeType)) {
    params.degreeType = degreeType as SalaryQueryParams['degreeType'];
  }

  const fieldOfStudy = searchParams.get('fieldOfStudy');
  if (fieldOfStudy) params.fieldOfStudy = fieldOfStudy;

  const graduationYear = searchParams.get('graduationYear');
  if (graduationYear) {
    const year = Number(graduationYear);
    if (Number.isInteger(year)) params.graduationYear = year;
  }

  const industry = searchParams.get('industry');
  if (industry) params.industry = industry;

  const company = searchParams.get('company');
  if (company) params.company = company;

  const location = searchParams.get('location');
  if (location) params.location = location;

  const sort = searchParams.get('sort');
  if (sort && SORT_OPTIONS.some((option) => option.value === sort)) {
    params.sort = sort as SalaryQueryParams['sort'];
  }

  const page = searchParams.get('page');
  if (page) {
    const pageNum = Number(page);
    if (Number.isInteger(pageNum) && pageNum > 0) params.page = pageNum;
  }

  const pageSize = searchParams.get('pageSize');
  if (pageSize) {
    const size = Number(pageSize);
    if (Number.isInteger(size) && size > 0) params.pageSize = size;
  }

  return params;
}

export function toURLSearchParams(
  searchParams: Record<string, string | string[] | undefined>
): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (typeof value === 'string') {
      params.set(key, value);
    } else if (Array.isArray(value) && value.length > 0) {
      params.set(key, value[0]);
    }
  }
  return params;
}
